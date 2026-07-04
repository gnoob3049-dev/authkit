'use client';

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useMemo,
  useRef,
  useState,
  type ReactNode,
} from 'react';
import { toast } from 'sonner';

// ---------------------------------------------------------------------------
// Types
// ---------------------------------------------------------------------------

interface User {
  id: string;
  name: string;
  email: string;
  role: 'user' | 'admin';
  isVerified?: boolean;
  createdAt?: string;
}

interface AuthContextValue {
  /** Currently authenticated user (null when logged out). */
  user: User | null;
  /** In-memory access token (never persisted to localStorage). */
  accessToken: string | null;
  /** True while the initial session check is in progress. */
  isLoading: boolean;
  /** Convenience flag. */
  isAuthenticated: boolean;
  /** Authenticate with email & password. */
  login: (email: string, password: string, rememberMe?: boolean) => Promise<User | null>;
  /** Create a new account. */
  register: (name: string, email: string, password: string) => Promise<{ message: string; verificationToken?: string } | null>;
  /** End the current session. */
  logout: () => Promise<void>;
  /** Request a password-reset email. */
  forgotPassword: (email: string) => Promise<{ message: string; resetToken?: string } | null>;
  /** Set a new password using a reset token. */
  resetPassword: (token: string, password: string) => Promise<{ message: string } | null>;
  /** Verify an email address with the token from the verification link. */
  verifyEmail: (token: string) => Promise<{ message: string; user?: User } | null>;
  /** Re-send the email verification link. */
  resendVerification: (email: string) => Promise<{ message: string; verificationToken?: string } | null>;
  /** Authenticated fetch wrapper with automatic token refresh. */
  fetcher: (input: RequestInfo | URL, init?: RequestInit) => Promise<Response>;
}

// ---------------------------------------------------------------------------
// Context
// ---------------------------------------------------------------------------

const AuthContext = createContext<AuthContextValue | undefined>(undefined);

// ---------------------------------------------------------------------------
// Fetch wrapper with automatic token refresh (interceptor pattern)
// ---------------------------------------------------------------------------

let isRefreshing = false;
let pendingRefreshSubscribers: Array<{
  resolve: (token: string) => void;
  reject: (error: Error) => void;
}> = [];

function subscribePendingRefresh(): Promise<string> {
  return new Promise((resolve, reject) => {
    pendingRefreshSubscribers.push({ resolve, reject });
  });
}

function resolvePendingRefresh(token: string) {
  pendingRefreshSubscribers.forEach(({ resolve }) => resolve(token));
  pendingRefreshSubscribers = [];
}

function rejectPendingRefresh(error: Error) {
  pendingRefreshSubscribers.forEach(({ reject }) => reject(error));
  pendingRefreshSubscribers = [];
}

/**
 * A fetch wrapper that mimics an axios interceptor:
 *  1. Attaches `Authorization: Bearer <token>` when available.
 *  2. On a 401 response, attempts to refresh the access token via /api/auth/refresh.
 *  3. Retries the original request with the new token.
 *  4. If the refresh also fails, the caller is responsible for logging out.
 */
async function authFetch(
  input: RequestInfo | URL,
  init: RequestInit = {},
  getToken: () => string | null,
  setToken: (token: string | null) => void,
): Promise<Response> {
  const token = getToken();

  const headers = new Headers(init.headers);
  if (token) {
    headers.set('Authorization', `Bearer ${token}`);
  }
  // Ensure Content-Type is set for JSON bodies
  if (init.body && typeof init.body === 'string' && !headers.has('Content-Type')) {
    headers.set('Content-Type', 'application/json');
  }

  let response = await fetch(input, { ...init, headers });

  // ----- 401 interceptor ---------------------------------------------------
  if (response.status === 401 && token) {
    // If a refresh is already in-flight, wait for it to complete
    if (isRefreshing) {
      const newToken = await subscribePendingRefresh();
      const retryHeaders = new Headers(init.headers);
      retryHeaders.set('Authorization', `Bearer ${newToken}`);
      return fetch(input, { ...init, headers: retryHeaders });
    }

    isRefreshing = true;

    try {
      const refreshRes = await fetch('/api/auth/refresh', {
        method: 'POST',
        credentials: 'include', // important: send httpOnly cookie
      });

      if (!refreshRes.ok) {
        // Refresh failed — clear token state so caller can log out
        setToken(null);
        rejectPendingRefresh(new Error('Refresh failed'));
        return response; // return the original 401
      }

      const { accessToken: newAccessToken } = await refreshRes.json();
      setToken(newAccessToken);
      resolvePendingRefresh(newAccessToken);

      // Retry the original request with the fresh token
      const retryHeaders = new Headers(init.headers);
      retryHeaders.set('Authorization', `Bearer ${newAccessToken}`);
      response = await fetch(input, { ...init, headers: retryHeaders });
    } catch (err) {
      rejectPendingRefresh(err instanceof Error ? err : new Error('Network error during refresh'));
      // Return original response on error
    } finally {
      isRefreshing = false;
    }
  }

  return response;
}

// ---------------------------------------------------------------------------
// Provider
// ---------------------------------------------------------------------------

export function AuthProvider({ children }: { children: ReactNode }) {
  const [user, setUser] = useState<User | null>(null);
  const [accessToken, setAccessToken] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(true);

  // We use a ref so the closure inside `authFetch` always sees the latest token.
  const tokenRef = useRef<string | null>(null);

  // Keep the ref in sync with state.
  useEffect(() => {
    tokenRef.current = accessToken;
  }, [accessToken]);

  // Stable getter / setter so we can pass them into `authFetch` without
  // recreating the function on every render.
  const getToken = useCallback(() => tokenRef.current, []);
  const setTokenAndState = useCallback((t: string | null) => {
    tokenRef.current = t;
    setAccessToken(t);
  }, []);

  // Convenience helper that builds `authFetch` with the current getter/setter.
  const fetcher = useCallback(
    (input: RequestInfo | URL, init?: RequestInit) =>
      authFetch(input, init, getToken, setTokenAndState),
    [getToken, setTokenAndState],
  );

  // ----- Initial session check --------------------------------------------
  useEffect(() => {
    async function bootstrap() {
      try {
        // Attempt to refresh the session using the httpOnly refresh-token cookie.
        const res = await fetch('/api/auth/refresh', {
          method: 'POST',
          credentials: 'include',
        });

        if (res.ok) {
          const data = await res.json();
          setTokenAndState(data.accessToken);
          setUser(data.user as User);
        }
      } catch {
        // Silently fail — user is simply not authenticated.
      } finally {
        setIsLoading(false);
      }
    }

    bootstrap();
    }, [setTokenAndState]);

  // ----- Auth actions -----------------------------------------------------

  const login = useCallback(
    async (email: string, password: string, rememberMe = false): Promise<User | null> => {
      try {
        const res = await fetch('/api/auth/login', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          credentials: 'include',
          body: JSON.stringify({ email, password, rememberMe }),
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || 'Login failed');
          return null;
        }

        setTokenAndState(data.accessToken);
        setUser(data.user as User);
        toast.success('Welcome back!');
        return data.user as User;
      } catch {
        toast.error('An unexpected error occurred');
        return null;
      }
    },
    [setTokenAndState],
  );

  const register = useCallback(
    async (
      name: string,
      email: string,
      password: string,
    ): Promise<{ message: string; verificationToken?: string } | null> => {
      try {
        const res = await fetch('/api/auth/register', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ name, email, password }),
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || 'Registration failed');
          return null;
        }

        toast.success(data.message || 'Account created successfully!');
        return data;
      } catch {
        toast.error('An unexpected error occurred');
        return null;
      }
    },
    [],
  );

  const logout = useCallback(async () => {
    try {
      await fetch('/api/auth/logout', {
        method: 'POST',
        credentials: 'include',
      });
    } catch {
      // Best-effort — clear local state regardless.
    } finally {
      setTokenAndState(null);
      setUser(null);
      toast.success('Logged out');
    }
  }, [setTokenAndState]);

  const forgotPassword = useCallback(
    async (email: string): Promise<{ message: string; resetToken?: string } | null> => {
      try {
        const res = await fetch('/api/auth/forgot-password', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || 'Request failed');
          return null;
        }

        toast.success(data.message || 'Password reset email sent!');
        return data;
      } catch {
        toast.error('An unexpected error occurred');
        return null;
      }
    },
    [],
  );

  const resetPassword = useCallback(
    async (token: string, password: string): Promise<{ message: string } | null> => {
      try {
        const res = await fetch(`/api/auth/reset-password/${token}`, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ password }),
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || 'Password reset failed');
          return null;
        }

        toast.success(data.message || 'Password updated successfully!');
        return data;
      } catch {
        toast.error('An unexpected error occurred');
        return null;
      }
    },
    [],
  );

  const verifyEmail = useCallback(
    async (token: string): Promise<{ message: string; user?: User } | null> => {
      try {
        const res = await fetch(`/api/auth/verify-email/${token}`, {
          method: 'GET',
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || 'Verification failed');
          return null;
        }

        toast.success(data.message || 'Email verified!');
        return data;
      } catch {
        toast.error('An unexpected error occurred');
        return null;
      }
    },
    [],
  );

  const resendVerification = useCallback(
    async (email: string): Promise<{ message: string; verificationToken?: string } | null> => {
      try {
        const res = await fetch('/api/auth/resend-verification', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ email }),
        });

        const data = await res.json();

        if (!res.ok) {
          toast.error(data.error || 'Request failed');
          return null;
        }

        toast.success(data.message || 'Verification email sent!');
        return data;
      } catch {
        toast.error('An unexpected error occurred');
        return null;
      }
    },
    [],
  );

  // ----- Context value (memoised) -----------------------------------------

  const value = useMemo<AuthContextValue>(
    () => ({
      user,
      accessToken,
      isLoading,
      isAuthenticated: !!user,
      login,
      register,
      logout,
      forgotPassword,
      resetPassword,
      verifyEmail,
      resendVerification,
      // Expose the authenticated fetcher so other parts of the app can make
      // authenticated requests without duplicating interceptor logic.
      fetcher,
    }),
    [user, accessToken, isLoading, login, register, logout, forgotPassword, resetPassword, verifyEmail, resendVerification, fetcher],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

// ---------------------------------------------------------------------------
// Hook
// ---------------------------------------------------------------------------

export function useAuth(): AuthContextValue {
  const ctx = useContext(AuthContext);
  if (ctx === undefined) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return ctx;
}
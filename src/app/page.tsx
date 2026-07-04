'use client';

import { useState, useCallback, useSyncExternalStore, useTransition } from 'react';
import { AuthProvider, useAuth } from '@/components/auth/auth-context';
import { LandingPage } from '@/components/auth/landing-page';
import { RegisterPage } from '@/components/auth/register-page';
import { LoginPage } from '@/components/auth/login-page';
import { EmailVerificationPage } from '@/components/auth/email-verification-page';
import { VerifyEmailPage } from '@/components/auth/verify-email-page';
import { ForgotPasswordPage } from '@/components/auth/forgot-password-page';
import { ResetPasswordPage } from '@/components/auth/reset-password-page';
import { DashboardPage } from '@/components/auth/dashboard-page';
import { UnauthorizedPage } from '@/components/auth/unauthorized-page';
import { Loader2, ShieldCheck } from 'lucide-react';

type PageName =
  | 'landing'
  | 'login'
  | 'register'
  | 'email-verification'
  | 'verify-email'
  | 'forgot-password'
  | 'reset-password'
  | 'dashboard'
  | 'unauthorized';

// External store for hash-based routing (avoids setState in effects)
let currentRoute: { page: PageName; params: Record<string, string> } = { page: 'landing', params: {} };
const listeners = new Set<() => void>();

function emitRouteChange() {
  for (const listener of listeners) listener();
}

function parseHash(): { page: PageName; params: Record<string, string> } | null {
  if (typeof window === 'undefined') return null;
  const hash = window.location.hash.slice(1);
  if (hash.startsWith('verify-email/')) {
    return { page: 'verify-email', params: { token: hash.replace('verify-email/', '') } };
  }
  if (hash.startsWith('reset-password/')) {
    return { page: 'reset-password', params: { token: hash.replace('reset-password/', '') } };
  }
  return null;
}

function initHashRoute() {
  const parsed = parseHash();
  if (parsed) {
    currentRoute = parsed;
  }
  window.addEventListener('hashchange', () => {
    const p = parseHash();
    if (p) {
      currentRoute = p;
    } else {
      currentRoute = { ...currentRoute, page: 'landing', params: {} };
    }
    emitRouteChange();
  });
}

function subscribeToRoute(callback: () => void) {
  listeners.add(callback);
  return () => { listeners.delete(callback); };
}

function getRouteSnapshot() {
  return currentRoute;
}

const SERVER_SNAPSHOT: { page: PageName; params: Record<string, string> } = { page: 'landing', params: {} };

function getServerSnapshot() {
  return SERVER_SNAPSHOT;
}

function useHashRoute() {
  const route = useSyncExternalStore(subscribeToRoute, getRouteSnapshot, getServerSnapshot);

  const navigate = useCallback((p: string, newParams?: Record<string, string>) => {
    if (newParams?.token) {
      window.location.hash = `${p}/${newParams.token}`;
    } else {
      window.location.hash = '';
    }
    currentRoute = { page: p as PageName, params: newParams || {} };
    emitRouteChange();
  }, []);

  return { page: route.page, params: route.params, navigate };
}

// Initialize hash listener once
if (typeof window !== 'undefined') {
  initHashRoute();
}

function AppContent() {
  const { isAuthenticated, isLoading, user } = useAuth();
  const { page, params, navigate } = useHashRoute();
  const [, startTransition] = useTransition();

  // Derive the effective page based on auth state (no setState needed)
  const effectivePage = (() => {
    if (['verify-email', 'reset-password', 'email-verification', 'unauthorized'].includes(page)) {
      return page;
    }
    if (isAuthenticated && !isLoading) {
      return 'dashboard' as PageName;
    }
    if (!isAuthenticated && !isLoading && page === 'dashboard') {
      return 'landing' as PageName;
    }
    return page;
  })();

  const switchPage = useCallback(
    (p: string) => {
      startTransition(() => {
        navigate(p);
      });
    },
    [navigate],
  );

  if (isLoading) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center gap-3 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
        <div className="w-12 h-12 rounded-full bg-primary flex items-center justify-center">
          <ShieldCheck className="w-6 h-6 text-primary-foreground" />
        </div>
        <Loader2 className="w-5 h-5 animate-spin text-muted-foreground" />
        <p className="text-sm text-muted-foreground">Restoring session...</p>
      </div>
    );
  }

  switch (effectivePage) {
    case 'register':
      return <RegisterPage onSwitch={switchPage} />;
    case 'login':
      return <LoginPage onSwitch={switchPage} />;
    case 'email-verification':
      return <EmailVerificationPage email={params.email} onSwitch={switchPage} />;
    case 'verify-email':
      return <VerifyEmailPage token={params.token || ''} onSwitch={switchPage} />;
    case 'forgot-password':
      return <ForgotPasswordPage onSwitch={switchPage} />;
    case 'reset-password':
      return <ResetPasswordPage token={params.token || ''} onSwitch={switchPage} />;
    case 'dashboard':
      return user ? <DashboardPage onSwitch={switchPage} /> : null;
    case 'unauthorized':
      return <UnauthorizedPage onSwitch={switchPage} />;
    default:
      return <LandingPage onSwitch={switchPage} />;
  }
}

export default function Home() {
  return (
    <AuthProvider>
      <AppContent />
    </AuthProvider>
  );
}
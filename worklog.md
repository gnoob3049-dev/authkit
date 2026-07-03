---
Task ID: 1
Agent: Main Agent
Task: Build complete AuthKit JWT authentication starter kit

Work Log:
- Explored existing Next.js 16 project structure with shadcn/ui, Prisma, Tailwind CSS
- Installed packages: jsonwebtoken, bcryptjs, xss with TypeScript types
- Updated Prisma schema with full User model (name, email, password, role, isVerified, verification tokens, reset tokens, refresh token)
- Ran `bun run db:push` to sync database
- Created utility libraries:
  - `/src/lib/auth.ts` — JWT sign/verify, password hashing, token generation (crypto.randomBytes)
  - `/src/lib/email.ts` — Email builder + sender (console log for sandbox, Nodemailer-ready)
  - `/src/lib/rate-limit.ts` — In-memory rate limiter (5/15min for login, 30/min general)
  - `/src/lib/sanitize.ts` — XSS input sanitization
- Built 10 API routes:
  - POST /api/auth/register — validates input, hashes password, creates user, sends verification email
  - POST /api/auth/login — validates credentials, checks isVerified, returns JWT + sets httpOnly cookie
  - POST /api/auth/logout — clears refresh token cookie and DB entry
  - POST /api/auth/refresh — verifies signed refresh token, compares with hashed DB value, returns new access token
  - GET /api/auth/verify-email/:token — validates token expiry, marks user verified
  - POST /api/auth/resend-verification — regenerates token, resends email
  - POST /api/auth/forgot-password — generates 1-hour reset token, sends email
  - POST /api/auth/reset-password/:token — validates token, updates password, invalidates sessions
  - GET /api/auth/me — returns current user info (Bearer auth)
  - GET /api/admin/dashboard — admin-only route with user stats
  - POST /api/auth/seed-admin — creates pre-verified admin account for demo
- Built frontend AuthContext with:
  - Access token stored in React state (never localStorage)
  - Silent refresh via custom fetch interceptor (on 401 → refresh → retry)
  - Concurrent 401 queuing to prevent multiple refresh calls
  - Session bootstrap on mount (refresh from httpOnly cookie)
- Built 9 page components (all centered card layout, responsive, Tailwind CSS):
  - LandingPage — hero section, feature grid, demo credentials, "Seed Admin" button
  - RegisterPage — name/email/password/confirm with validation, password strength indicator
  - LoginPage — email/password, Remember Me checkbox, forgot password link
  - EmailVerificationPage — "Check your email" with resend capability
  - VerifyEmailPage — token-based verification with loading/success/error states
  - ForgotPasswordPage — email input with info card after sending
  - ResetPasswordPage — new password + confirm with success state
  - DashboardPage — user profile card, session details, admin dashboard with stats table
  - UnauthorizedPage — 403 explanation with RBAC info
- Implemented client-side router using useSyncExternalStore (hash-based, lint-clean)
- Updated layout.tsx with Sonner toaster, proper metadata
- Fixed dev server to bind on `::` (all interfaces) for IPv4+IPv6 compatibility
- All lint checks pass (0 errors, 0 warnings)
- API verification: register, login, admin login all return correct responses

Stage Summary:
- Complete AuthKit JWT authentication system built with all 9 pages and 10 API routes
- Security: bcryptjs hashing, crypto.randomBytes tokens, rate limiting, XSS sanitization
- Refresh tokens stored hashed in DB, access tokens in memory only
- Email verification required before login, forgot password flow with 1-hour expiry
- Role-based access control (user/admin) with protected admin routes
- Silent token refresh with concurrent request queuing
- Demo admin account: admin@authkit.dev / Admin@123 (via seed endpoint)
- All code passes ESLint with 0 errors
'use client';

import { useState } from 'react';
import { useTheme } from 'next-themes';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Shield,
  Lock,
  KeyRound,
  Mail,
  Zap,
  CheckCircle2,
  Sun,
  Moon,
  Copy,
  Check,
  Github,
  FileText,
  ArrowRight,
} from 'lucide-react';

interface LandingPageProps {
  onSwitch: (page: string) => void;
}

function CopyButton({ text }: { text: string }) {
  const [copied, setCopied] = useState(false);

  function handleCopy() {
    navigator.clipboard.writeText(text).then(() => {
      setCopied(true);
      setTimeout(() => setCopied(false), 1500);
    });
  }

  return (
    <button
      onClick={handleCopy}
      className="inline-flex items-center gap-1 text-xs text-muted-foreground hover:text-foreground transition-colors px-1.5 py-0.5 rounded hover:bg-muted/50"
      aria-label="Copy to clipboard"
    >
      {copied ? (
        <Check className="w-3 h-3 text-emerald-500" />
      ) : (
        <Copy className="w-3 h-3" />
      )}
      {copied ? 'Copied!' : 'Copy'}
    </button>
  );
}

const API_ROUTES = [
  { method: 'POST', path: '/api/auth/register', desc: 'Create account' },
  { method: 'POST', path: '/api/auth/login', desc: 'Sign in' },
  { method: 'POST', path: '/api/auth/logout', desc: 'End session' },
  { method: 'POST', path: '/api/auth/refresh', desc: 'Refresh access token' },
  { method: 'GET', path: '/api/auth/verify-email/:t', desc: 'Verify email' },
  { method: 'POST', path: '/api/auth/forgot-password', desc: 'Request reset link' },
  { method: 'POST', path: '/api/auth/reset-password/:t', desc: 'Set new password' },
  { method: 'GET', path: '/api/auth/me', desc: 'Get current user' },
  { method: 'GET', path: '/api/admin/dashboard', desc: 'Admin stats (admin only)' },
];

const TECH_STACK = [
  { name: 'Next.js 16', icon: ArrowRight },
  { name: 'TypeScript', icon: ArrowRight },
  { name: 'Prisma', icon: ArrowRight },
  { name: 'SQLite', icon: ArrowRight },
  { name: 'JWT', icon: ArrowRight },
  { name: 'bcryptjs', icon: ArrowRight },
  { name: 'Tailwind CSS', icon: ArrowRight },
  { name: 'shadcn/ui', icon: ArrowRight },
];

export function LandingPage({ onSwitch }: LandingPageProps) {
  const { theme, setTheme } = useTheme();

  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900 relative overflow-hidden">
      {/* Dot grid pattern */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          backgroundImage:
            'radial-gradient(circle, currentColor 1px, transparent 1px)',
          backgroundSize: '24px 24px',
          opacity: 0.03,
        }}
      />

      {/* Floating orbs */}
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-amber-300/20 dark:bg-amber-500/10 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute top-1/3 -left-60 w-[400px] h-[400px] bg-orange-300/20 dark:bg-orange-500/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-[350px] h-[350px] bg-yellow-200/20 dark:bg-yellow-600/10 rounded-full blur-[100px] pointer-events-none" />
      <div className="absolute bottom-1/4 -right-20 w-[300px] h-[300px] bg-amber-400/10 dark:bg-amber-700/10 rounded-full blur-[80px] pointer-events-none" />

      {/* Header */}
      <header className="bg-background/60 backdrop-blur-xl border-b border-white/10 dark:border-white/5 sticky top-0 z-20">
        <div className="max-w-6xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center shadow-md shadow-amber-500/20">
              <Shield className="w-4 h-4 text-white" />
            </div>
            <span className="font-bold text-lg bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
              AuthKit
            </span>
            <Badge
              variant="secondary"
              className="hidden sm:inline-flex text-[10px] px-2 py-0"
            >
              v1.0
            </Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button
              variant="ghost"
              size="icon"
              className="h-9 w-9"
              onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
              aria-label="Toggle theme"
            >
              <Sun className="h-4 w-4 rotate-0 scale-100 transition-transform dark:-rotate-90 dark:scale-0" />
              <Moon className="absolute h-4 w-4 rotate-90 scale-0 transition-transform dark:rotate-0 dark:scale-100" />
            </Button>
            <Button variant="ghost" size="sm" onClick={() => onSwitch('login')}>
              Sign In
            </Button>
            <Button size="sm" onClick={() => onSwitch('register')}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 relative z-10">
        {/* Hero */}
        <section className="max-w-6xl mx-auto px-4 py-20 md:py-28 relative">
          {/* Decorative gradient blob behind heading */}
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[300px] bg-gradient-to-r from-amber-200/40 to-orange-200/40 dark:from-amber-500/10 dark:to-orange-500/10 rounded-full blur-[80px] pointer-events-none" />

          <div className="text-center max-w-2xl mx-auto space-y-6 relative">
            {/* Animated badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 dark:border-amber-800 bg-amber-50 dark:bg-amber-950/30 px-4 py-1.5 text-sm text-amber-700 dark:text-amber-300">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
              JWT Authentication Starter Kit
            </div>

            <h1 className="text-4xl md:text-5xl lg:text-6xl font-bold tracking-tight bg-gradient-to-b from-foreground to-foreground/60 bg-clip-text text-transparent leading-tight">
              Production-Ready Auth,
              <br />
              Out of the Box
            </h1>

            {/* Fade-in subtitle */}
            <p
              className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto animate-[fadeIn_1.2s_ease-out]"
              style={{
                animation: 'fadeIn 1.2s ease-out',
              }}
            >
              A complete, reusable authentication boilerplate with JWT tokens,
              email verification, password reset, role-based access, and silent
              refresh — ready for your next project.
            </p>

            <div className="flex items-center justify-center gap-3 pt-2">
              <Button
                size="lg"
                onClick={() => onSwitch('register')}
                className="px-8 bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25"
              >
                Create Account
              </Button>
              <Button
                size="lg"
                variant="outline"
                onClick={() => onSwitch('login')}
                className="px-8"
              >
                Sign In
              </Button>
            </div>
          </div>

          <style jsx>{`
            @keyframes fadeIn {
              from {
                opacity: 0;
                transform: translateY(8px);
              }
              to {
                opacity: 1;
                transform: translateY(0);
              }
            }
          `}</style>
        </section>

        {/* Features */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <div className="text-center mb-12">
            <p className="text-xs font-semibold tracking-widest text-amber-600 dark:text-amber-400 mb-2">
              FEATURES
            </p>
            <h2 className="text-2xl md:text-3xl font-bold">
              Everything You Need
            </h2>
            <p className="text-muted-foreground mt-2">
              Secure authentication patterns, implemented correctly
            </p>
          </div>
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {[
              {
                icon: Lock,
                title: 'JWT Access + Refresh',
                desc: 'Short-lived access tokens in memory. Long-lived refresh tokens in HTTP-only cookies with silent refresh.',
              },
              {
                icon: Mail,
                title: 'Email Verification',
                desc: 'Users must verify their email before logging in. Secure time-limited verification tokens.',
              },
              {
                icon: KeyRound,
                title: 'Password Reset Flow',
                desc: 'Forgot password flow with secure, time-limited reset links sent via email.',
              },
              {
                icon: Shield,
                title: 'Role-Based Access',
                desc: 'User and admin roles with protected routes. 403 page for unauthorized access attempts.',
              },
              {
                icon: Zap,
                title: 'Rate Limiting',
                desc: 'Login endpoint rate limited to 5 attempts per 15 minutes. General rate limiting on all routes.',
              },
              {
                icon: CheckCircle2,
                title: 'Security Best Practices',
                desc: 'Hashed refresh tokens, bcrypt passwords, input sanitization, crypto-secure tokens.',
              },
            ].map((feature) => (
              <div
                key={feature.title}
                className="group bg-background border border-white/10 dark:border-white/5 rounded-xl p-6 shadow-sm hover:-translate-y-1 transition-transform border-l-2 border-l-amber-500 hover:shadow-md"
              >
                <div className="w-10 h-10 rounded-lg bg-gradient-to-br from-amber-50 to-orange-50 dark:from-amber-950/30 dark:to-orange-950/20 flex items-center justify-center mb-4">
                  <feature.icon className="w-5 h-5 text-amber-600 dark:text-amber-400" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">
                  {feature.desc}
                </p>
              </div>
            ))}
          </div>
        </section>

        {/* Demo Credentials */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <div className="relative rounded-2xl p-[1px] bg-gradient-to-r from-amber-500/50 via-orange-500/50 to-amber-500/50">
            <div className="bg-background rounded-2xl p-6 md:p-8">
              <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
                <div>
                  <h3 className="font-semibold text-lg mb-1">
                    Quick Start Demo
                  </h3>
                  <p className="text-sm text-muted-foreground">
                    Try the admin account or register a new user. All features
                    are fully functional.
                  </p>
                </div>
                <div className="flex flex-col sm:flex-row gap-3">
                  <Button
                    variant="outline"
                    onClick={async () => {
                      try {
                        await fetch('/api/auth/seed-admin', {
                          method: 'POST',
                        });
                      } catch {
                        // ignore
                      }
                      onSwitch('login');
                    }}
                  >
                    Seed Admin Account
                  </Button>
                  <Button
                    onClick={() => onSwitch('register')}
                    className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white"
                  >
                    Register New User
                  </Button>
                </div>
              </div>
              <div className="mt-6 grid sm:grid-cols-2 gap-4">
                <div className="bg-muted/50 rounded-xl p-5 border border-white/5">
                  <p className="font-medium mb-3 text-sm">
                    Admin Credentials
                  </p>
                  <div className="space-y-2.5">
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs text-muted-foreground shrink-0">
                          Email:
                        </span>
                        <code className="bg-background border rounded px-2 py-0.5 text-xs font-mono truncate">
                          admin@authkit.dev
                        </code>
                      </div>
                      <CopyButton text="admin@authkit.dev" />
                    </div>
                    <div className="flex items-center justify-between gap-2">
                      <div className="flex items-center gap-2 min-w-0">
                        <span className="text-xs text-muted-foreground shrink-0">
                          Password:
                        </span>
                        <code className="bg-background border rounded px-2 py-0.5 text-xs font-mono truncate">
                          Admin@123
                        </code>
                      </div>
                      <CopyButton text="Admin@123" />
                    </div>
                  </div>
                </div>
                <div className="bg-muted/50 rounded-xl p-5 border border-white/5">
                  <p className="font-medium mb-3 text-sm">API Info</p>
                  <div className="space-y-1 text-sm text-muted-foreground">
                    <p>9 protected &amp; public routes</p>
                    <p>JWT + HTTP-only cookie auth</p>
                    <p>Automatic token refresh</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* API Documentation */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold tracking-widest text-amber-600 dark:text-amber-400 mb-2">
              API ROUTES
            </p>
            <h2 className="text-2xl md:text-3xl font-bold">
              REST API Endpoints
            </h2>
          </div>
          <div className="bg-gray-900 text-gray-100 rounded-xl p-6 font-mono text-sm overflow-x-auto shadow-2xl shadow-gray-900/20">
            <div className="space-y-1">
              {API_ROUTES.map((route) => (
                <div
                  key={route.path}
                  className="flex flex-col sm:flex-row sm:items-center gap-1 sm:gap-3 py-1.5 px-2 -mx-2 rounded hover:bg-white/5 transition-colors"
                >
                  <span
                    className={`shrink-0 w-14 text-right font-semibold ${
                      route.method === 'POST'
                        ? 'text-emerald-400'
                        : 'text-emerald-400'
                    }`}
                  >
                    {route.method}
                  </span>
                  <span className="text-amber-300 shrink-0">
                    {route.path}
                  </span>
                  <span className="text-gray-400 sm:ml-auto">{route.desc}</span>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Tech Stack */}
        <section className="max-w-6xl mx-auto px-4 pb-20">
          <div className="text-center mb-8">
            <p className="text-xs font-semibold tracking-widest text-amber-600 dark:text-amber-400 mb-2">
              TECH STACK
            </p>
            <h2 className="text-2xl md:text-3xl font-bold">Built With</h2>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-3">
            {TECH_STACK.map((tech) => (
              <div
                key={tech.name}
                className="inline-flex items-center gap-2 px-4 py-2 rounded-full border bg-background text-sm font-medium hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
              >
                <tech.icon className="w-3.5 h-3.5 text-amber-500" />
                {tech.name}
              </div>
            ))}
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background/60 backdrop-blur-xl mt-auto relative z-10">
        <div className="max-w-6xl mx-auto px-4 py-8">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
            {/* Brand */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <div className="w-6 h-6 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center">
                  <Shield className="w-3 h-3 text-white" />
                </div>
                <span className="font-semibold bg-gradient-to-r from-amber-600 to-orange-600 bg-clip-text text-transparent">
                  AuthKit
                </span>
              </div>
              <p className="text-xs text-muted-foreground leading-relaxed">
                Production-ready JWT authentication starter kit for Next.js
                applications.
              </p>
            </div>

            {/* Links */}
            <div>
              <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-3">
                LINKS
              </p>
              <div className="space-y-2">
                <a
                  href="#"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <Github className="w-4 h-4" />
                  GitHub
                </a>
                <a
                  href="#"
                  className="flex items-center gap-2 text-sm text-muted-foreground hover:text-foreground transition-colors"
                >
                  <FileText className="w-4 h-4" />
                  Documentation
                </a>
              </div>
            </div>

            {/* Built with */}
            <div>
              <p className="text-xs font-semibold tracking-widest text-muted-foreground mb-3">
                BUILT WITH
              </p>
              <div className="flex flex-wrap gap-2">
                {['Next.js', 'Prisma', 'Tailwind'].map((t) => (
                  <span
                    key={t}
                    className="text-xs px-2 py-1 rounded-md bg-muted text-muted-foreground"
                  >
                    {t}
                  </span>
                ))}
              </div>
            </div>
          </div>
          <div className="mt-8 pt-4 border-t text-center text-xs text-muted-foreground">
            AuthKit — Open Source JWT Authentication Starter Kit
          </div>
        </div>
      </footer>
    </div>
  );
}
'use client';

import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import { Shield, Lock, KeyRound, Mail, Zap, CheckCircle2 } from 'lucide-react';

interface LandingPageProps {
  onSwitch: (page: string) => void;
}

export function LandingPage({ onSwitch }: LandingPageProps) {
  return (
    <div className="min-h-screen flex flex-col bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Header */}
      <header className="border-b bg-background/80 backdrop-blur-sm sticky top-0 z-10">
        <div className="max-w-5xl mx-auto px-4 h-16 flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-primary flex items-center justify-center">
              <Shield className="w-4 h-4 text-primary-foreground" />
            </div>
            <span className="font-bold text-lg">AuthKit</span>
            <Badge variant="secondary" className="hidden sm:inline-flex">v1.0</Badge>
          </div>
          <div className="flex items-center gap-2">
            <Button variant="ghost" size="sm" onClick={() => onSwitch('login')}>
              Sign In
            </Button>
            <Button size="sm" onClick={() => onSwitch('register')}>
              Get Started
            </Button>
          </div>
        </div>
      </header>

      {/* Hero */}
      <main className="flex-1">
        <section className="max-w-5xl mx-auto px-4 py-20 md:py-28">
          <div className="text-center max-w-2xl mx-auto space-y-6">
            <Badge variant="outline" className="px-4 py-1.5 text-sm">
              JWT Authentication Starter Kit
            </Badge>
            <h1 className="text-4xl md:text-5xl font-bold tracking-tight">
              Production-Ready Auth,
              <br />
              <span className="text-muted-foreground">Out of the Box</span>
            </h1>
            <p className="text-lg text-muted-foreground leading-relaxed max-w-xl mx-auto">
              A complete, reusable authentication boilerplate with JWT tokens, email verification,
              password reset, role-based access, and silent refresh — ready for your next project.
            </p>
            <div className="flex items-center justify-center gap-3 pt-2">
              <Button size="lg" onClick={() => onSwitch('register')} className="px-8">
                Create Account
              </Button>
              <Button size="lg" variant="outline" onClick={() => onSwitch('login')} className="px-8">
                Sign In
              </Button>
            </div>
          </div>
        </section>

        {/* Features */}
        <section className="max-w-5xl mx-auto px-4 pb-20">
          <div className="text-center mb-12">
            <h2 className="text-2xl md:text-3xl font-bold">Everything You Need</h2>
            <p className="text-muted-foreground mt-2">Secure authentication patterns, implemented correctly</p>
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
                className="group bg-background border rounded-xl p-6 shadow-sm hover:shadow-md transition-shadow dark:border-gray-800"
              >
                <div className="w-10 h-10 rounded-lg bg-muted flex items-center justify-center mb-4 group-hover:bg-primary group-hover:text-primary-foreground transition-colors">
                  <feature.icon className="w-5 h-5" />
                </div>
                <h3 className="font-semibold mb-2">{feature.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{feature.desc}</p>
              </div>
            ))}
          </div>
        </section>

        {/* Demo credentials */}
        <section className="max-w-5xl mx-auto px-4 pb-20">
          <div className="bg-muted/50 border rounded-xl p-6 md:p-8">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-4">
              <div>
                <h3 className="font-semibold text-lg mb-1">Quick Start Demo</h3>
                <p className="text-sm text-muted-foreground">
                  Try the admin account or register a new user. All features are fully functional.
                </p>
              </div>
              <div className="flex flex-col sm:flex-row gap-3">
                <Button
                  variant="outline"
                  onClick={async () => {
                    try {
                      await fetch('/api/auth/seed-admin', { method: 'POST' });
                      onSwitch('login');
                    } catch {
                      onSwitch('login');
                    }
                  }}
                >
                  Seed Admin Account
                </Button>
                <Button onClick={() => onSwitch('register')}>Register New User</Button>
              </div>
            </div>
            <div className="mt-4 grid sm:grid-cols-2 gap-4">
              <div className="bg-background rounded-lg p-4 border text-sm">
                <p className="font-medium mb-1">Admin Credentials</p>
                <p className="text-muted-foreground">
                  Email: <code className="bg-muted px-1.5 py-0.5 rounded text-xs">admin@authkit.dev</code>
                </p>
                <p className="text-muted-foreground">
                  Password: <code className="bg-muted px-1.5 py-0.5 rounded text-xs">Admin@123</code>
                </p>
              </div>
              <div className="bg-background rounded-lg p-4 border text-sm">
                <p className="font-medium mb-1">API Endpoints</p>
                <p className="text-muted-foreground">9 protected & public routes</p>
                <p className="text-muted-foreground">JWT + HTTP-only cookie auth</p>
              </div>
            </div>
          </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background/80 backdrop-blur-sm py-4">
        <div className="max-w-5xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2 text-sm text-muted-foreground">
          <span>AuthKit — JWT Authentication Starter Kit</span>
          <span>Built with Next.js, Prisma, Tailwind CSS</span>
        </div>
      </footer>
    </div>
  );
}
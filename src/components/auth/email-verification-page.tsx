'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Mail, Loader2, ArrowLeft, Shield } from 'lucide-react';
import { useState, useEffect, useCallback } from 'react';
import { useAuth } from './auth-context';

interface EmailVerificationPageProps {
  email?: string;
  onSwitch: (page: string) => void;
}

export function EmailVerificationPage({ email, onSwitch }: EmailVerificationPageProps) {
  const { resendVerification } = useAuth();
  const [resendLoading, setResendLoading] = useState(false);
  const [resendEmail, setResendEmail] = useState(email || '');
  const [countdown, setCountdown] = useState(0);

  const startCountdown = useCallback(() => {
    setCountdown(60);
  }, []);

  useEffect(() => {
    if (countdown <= 0) return;
    const timer = setTimeout(() => setCountdown((c) => c - 1), 1000);
    return () => clearTimeout(timer);
  }, [countdown]);

  async function handleResend() {
    if (!resendEmail.trim() || countdown > 0) return;
    setResendLoading(true);
    await resendVerification(resendEmail.trim());
    setResendLoading(false);
    startCountdown();
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 relative overflow-hidden bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      {/* Dot grid pattern overlay */}
      <div
        className="absolute inset-0 opacity-30 dark:opacity-20"
        style={{
          backgroundImage: 'radial-gradient(circle, #d4d4d8 1px, transparent 1px)',
          backgroundSize: '24px 24px',
        }}
      />

      {/* Floating decorative orbs */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-amber-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-16 w-64 h-64 bg-orange-300/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-yellow-200/10 rounded-full blur-3xl" />

      {/* Card with gradient border */}
      <div className="relative w-full max-w-md z-10">
        <div className="bg-gradient-to-br from-amber-200 via-orange-200 to-yellow-200 dark:from-amber-900/40 dark:via-orange-900/30 dark:to-yellow-900/20 rounded-xl p-px">
          <Card className="relative bg-background rounded-xl shadow-2xl shadow-black/5 dark:shadow-black/20 border-0">
            {/* Back button */}
            <button
              type="button"
              onClick={() => onSwitch('landing')}
              className="absolute top-4 left-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 z-20"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <CardHeader className="text-center space-y-2 pt-8 px-8 pb-0">
              {/* Brand logo */}
              <div className="mx-auto w-10 h-10 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-2 ring-4 ring-amber-100 dark:ring-amber-900/30">
                <Shield className="w-5 h-5 text-white" />
              </div>

              {/* Animated envelope icon */}
              <div className="mx-auto w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center mb-2 animate-pulse">
                <Mail className="w-8 h-8 text-amber-600 dark:text-amber-400" />
              </div>
              <CardTitle className="text-2xl font-bold">Check Your Email</CardTitle>
              <CardDescription className="text-base">
                We&apos;ve sent a verification link to{' '}
                {email && <span className="font-medium text-foreground">{email}</span>}
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-6 px-8 pb-8">
              {!email && (
                <div className="space-y-3">
                  <input
                    type="email"
                    placeholder="Enter your email to resend"
                    value={resendEmail}
                    onChange={(e) => setResendEmail(e.target.value)}
                    className="w-full h-10 rounded-md border border-input bg-background px-3 py-2 text-sm ring-offset-background placeholder:text-muted-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
                  />
                </div>
              )}

              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground space-y-2">
                <p className="font-medium text-foreground">What happens next?</p>
                <ol className="list-decimal list-inside space-y-1">
                  <li>Open your email inbox</li>
                  <li>Find the email from AuthKit</li>
                  <li>Click the verification link inside</li>
                  <li>You&apos;ll be redirected to verify your account</li>
                </ol>
              </div>

              <div className="space-y-3">
                <Button
                  variant="outline"
                  className={`w-full ${resendLoading ? 'opacity-80' : ''}`}
                  onClick={handleResend}
                  disabled={resendLoading || !resendEmail.trim() || countdown > 0}
                >
                  {resendLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  {countdown > 0 ? `Resend available in ${countdown}s` : 'Resend Verification Email'}
                </Button>
                <Button variant="ghost" className="w-full" onClick={() => onSwitch('login')}>
                  <ArrowLeft className="mr-2 h-4 w-4" />
                  Back to Sign In
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
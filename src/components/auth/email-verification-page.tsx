'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Mail, Loader2, ArrowLeft } from 'lucide-react';
import { useState } from 'react';
import { useAuth } from './auth-context';

interface EmailVerificationPageProps {
  email?: string;
  onSwitch: (page: string) => void;
}

export function EmailVerificationPage({ email, onSwitch }: EmailVerificationPageProps) {
  const { resendVerification } = useAuth();
  const [resendLoading, setResendLoading] = useState(false);
  const [resendEmail, setResendEmail] = useState(email || '');

  async function handleResend() {
    if (!resendEmail.trim()) return;
    setResendLoading(true);
    await resendVerification(resendEmail.trim());
    setResendLoading(false);
  }

  return (
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <Card className="w-full max-w-md shadow-xl border-0 dark:border dark:border-gray-800">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 rounded-full bg-amber-50 dark:bg-amber-950/50 flex items-center justify-center mb-2">
            <Mail className="w-8 h-8 text-amber-600 dark:text-amber-400" />
          </div>
          <CardTitle className="text-2xl font-bold">Check Your Email</CardTitle>
          <CardDescription className="text-base">
            We&apos;ve sent a verification link to{' '}
            {email && <span className="font-medium text-foreground">{email}</span>}
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-6">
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
              className="w-full"
              onClick={handleResend}
              disabled={resendLoading || !resendEmail.trim()}
            >
              {resendLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
              Resend Verification Email
            </Button>
            <Button variant="ghost" className="w-full" onClick={() => onSwitch('login')}>
              <ArrowLeft className="mr-2 h-4 w-4" />
              Back to Sign In
            </Button>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}
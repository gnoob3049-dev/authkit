'use client';

import { useEffect, useState } from 'react';
import { useAuth } from './auth-context';
import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { CheckCircle2, XCircle, Loader2, ArrowLeft, Shield } from 'lucide-react';

interface VerifyEmailPageProps {
  token: string;
  onSwitch: (page: string) => void;
}

export function VerifyEmailPage({ token, onSwitch }: VerifyEmailPageProps) {
  const { verifyEmail } = useAuth();
  const [status, setStatus] = useState<'loading' | 'success' | 'error'>('loading');
  const [message, setMessage] = useState('');

  useEffect(() => {
    async function verify() {
      if (!token) {
        setStatus('error');
        setMessage('No verification token provided.');
        return;
      }
      const result = await verifyEmail(token);
      if (result) {
        setStatus('success');
        setMessage(result.message);
      } else {
        setStatus('error');
        setMessage('Verification failed. The link may be invalid or expired.');
      }
    }
    verify();
  }, [token]);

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
              {status === 'loading' && (
                <>
                  <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-4 ring-4 ring-amber-100 dark:ring-amber-900/30">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2">
                    <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Verifying...</CardTitle>
                  <CardDescription>Please wait while we verify your email address.</CardDescription>
                </>
              )}
              {status === 'success' && (
                <>
                  <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center mb-4">
                    <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Email Verified!</CardTitle>
                  <CardDescription>{message}</CardDescription>
                </>
              )}
              {status === 'error' && (
                <>
                  <div className="mx-auto w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/50 flex items-center justify-center mb-4">
                    <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Verification Failed</CardTitle>
                  <CardDescription>{message}</CardDescription>
                </>
              )}
            </CardHeader>
            {status !== 'loading' && (
              <CardContent className="flex flex-col gap-3 px-8 pb-8 pt-4">
                {status === 'success' && (
                  <Button
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all"
                    onClick={() => onSwitch('login')}
                  >
                    Continue to Sign In
                  </Button>
                )}
                {status === 'error' && (
                  <Button
                    variant="outline"
                    className="w-full"
                    onClick={() => onSwitch('email-verification')}
                  >
                    Request New Verification Link
                  </Button>
                )}
              </CardContent>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
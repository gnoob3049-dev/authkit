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
import { CheckCircle2, XCircle, Loader2 } from 'lucide-react';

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
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <Card className="w-full max-w-md shadow-xl border-0 dark:border dark:border-gray-800">
        <CardHeader className="text-center space-y-2">
          {status === 'loading' && (
            <>
              <div className="mx-auto w-16 h-16 rounded-full bg-muted flex items-center justify-center mb-2">
                <Loader2 className="w-8 h-8 animate-spin text-muted-foreground" />
              </div>
              <CardTitle className="text-2xl font-bold">Verifying...</CardTitle>
              <CardDescription>Please wait while we verify your email address.</CardDescription>
            </>
          )}
          {status === 'success' && (
            <>
              <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center mb-2">
                <CheckCircle2 className="w-8 h-8 text-emerald-600 dark:text-emerald-400" />
              </div>
              <CardTitle className="text-2xl font-bold">Email Verified!</CardTitle>
              <CardDescription>{message}</CardDescription>
            </>
          )}
          {status === 'error' && (
            <>
              <div className="mx-auto w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/50 flex items-center justify-center mb-2">
                <XCircle className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
              <CardTitle className="text-2xl font-bold">Verification Failed</CardTitle>
              <CardDescription>{message}</CardDescription>
            </>
          )}
        </CardHeader>
        {status !== 'loading' && (
          <CardContent className="flex flex-col gap-3">
            {status === 'success' && (
              <Button className="w-full" onClick={() => onSwitch('login')}>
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
  );
}
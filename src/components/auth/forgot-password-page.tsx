'use client';

import { useState } from 'react';
import { useAuth } from './auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, ArrowLeft, KeyRound, Shield, CheckCircle2 } from 'lucide-react';

interface ForgotPasswordPageProps {
  onSwitch: (page: string) => void;
}

export function ForgotPasswordPage({ onSwitch }: ForgotPasswordPageProps) {
  const { forgotPassword } = useAuth();
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);

  function validate(): boolean {
    if (!email.trim()) {
      setError('Email is required');
      return false;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError('Please enter a valid email');
      return false;
    }
    setError('');
    return true;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const result = await forgotPassword(email.trim());
    setLoading(false);
    if (result) {
      setSent(true);
    }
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

            {sent ? (
              <>
                <CardHeader className="text-center space-y-2 pt-8 pb-0 px-8">
                  {/* Success checkmark animation */}
                  <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center mb-4 animate-[scale-in_0.3s_ease-out]">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Email Sent!</CardTitle>
                  <CardDescription>
                    Check your inbox at <span className="font-medium text-foreground">{email}</span> for a reset link
                  </CardDescription>
                </CardHeader>
                <CardContent className="space-y-4 px-8 pb-8 pt-4">
                  <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground space-y-2">
                    <p className="font-medium text-foreground">What to do next</p>
                    <ol className="list-decimal list-inside space-y-1">
                      <li>Open your email inbox</li>
                      <li>Find the password reset email from AuthKit</li>
                      <li>Click the reset link (expires in 1 hour)</li>
                      <li>Set your new password</li>
                    </ol>
                  </div>
                  <Button
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all"
                    onClick={() => onSwitch('login')}
                  >
                    Back to Sign In
                  </Button>
                </CardContent>
              </>
            ) : (
              <>
                <CardHeader className="text-center space-y-2 pb-2 pt-8 px-8">
                  <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-2 ring-4 ring-amber-100 dark:ring-amber-900/30">
                    <KeyRound className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Forgot Password?</CardTitle>
                  <CardDescription>No worries, we&apos;ll send you a reset link</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                  <CardContent className="space-y-4 pt-4 px-8">
                    <div className="space-y-2">
                      <Label htmlFor="forgot-email">Email Address</Label>
                      <Input
                        id="forgot-email"
                        type="email"
                        placeholder="john@example.com"
                        value={email}
                        onChange={(e) => {
                          setEmail(e.target.value);
                          if (error) setError('');
                        }}
                        disabled={loading}
                        autoComplete="email"
                      />
                      {error && <p className="text-sm text-destructive">{error}</p>}
                    </div>
                  </CardContent>
                  <CardFooter className="flex-col gap-3 pt-2 pb-8 px-8">
                    <Button
                      type="submit"
                      className={`w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all ${loading ? 'opacity-80' : ''}`}
                      disabled={loading}
                    >
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Send Reset Link
                    </Button>
                    <Button variant="ghost" className="w-full" onClick={() => onSwitch('login')}>
                      <ArrowLeft className="mr-2 h-4 w-4" />
                      Back to Sign In
                    </Button>
                  </CardFooter>
                </form>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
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
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, CheckCircle2, ArrowLeft, Shield, Eye, EyeOff } from 'lucide-react';

interface ResetPasswordPageProps {
  token: string;
  onSwitch: (page: string) => void;
}

export function ResetPasswordPage({ token, onSwitch }: ResetPasswordPageProps) {
  const { resetPassword } = useAuth();
  const [form, setForm] = useState({ password: '', confirmPassword: '' });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [done, setDone] = useState(false);
  const [showPassword, setShowPassword] = useState(false);
  const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!form.password) errs.password = 'Password is required';
    else if (form.password.length < 8) errs.password = 'Password must be at least 8 characters';
    else if (!/(?=.*[a-z])(?=.*[A-Z])(?=.*\d)/.test(form.password))
      errs.password = 'Password must contain uppercase, lowercase, and a number';
    if (form.password !== form.confirmPassword) errs.confirmPassword = 'Passwords do not match';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const result = await resetPassword(token, form.password);
    setLoading(false);
    if (result) {
      setDone(true);
    }
  }

  function update(field: string, value: string) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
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

            {done ? (
              <>
                <CardHeader className="text-center space-y-2 pt-8 pb-0 px-8">
                  <div className="mx-auto w-16 h-16 rounded-full bg-emerald-50 dark:bg-emerald-950/50 flex items-center justify-center mb-4 animate-[scale-in_0.3s_ease-out]">
                    <CheckCircle2 className="w-10 h-10 text-emerald-500 dark:text-emerald-400" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Password Reset!</CardTitle>
                  <CardDescription>Your password has been successfully updated.</CardDescription>
                </CardHeader>
                <CardContent className="px-8 pb-8 pt-4">
                  <Button
                    className="w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all"
                    onClick={() => onSwitch('login')}
                  >
                    Sign In with New Password
                  </Button>
                </CardContent>
              </>
            ) : (
              <>
                <CardHeader className="text-center space-y-2 pb-2 pt-8 px-8">
                  <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-2 ring-4 ring-amber-100 dark:ring-amber-900/30">
                    <Shield className="w-6 h-6 text-white" />
                  </div>
                  <CardTitle className="text-2xl font-bold">Reset Password</CardTitle>
                  <CardDescription>Enter your new password below</CardDescription>
                </CardHeader>
                <form onSubmit={handleSubmit}>
                  <CardContent className="space-y-4 pt-4 px-8">
                    <div className="space-y-2">
                      <Label htmlFor="reset-password">New Password</Label>
                      <div className="relative">
                        <Input
                          id="reset-password"
                          type={showPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={form.password}
                          onChange={(e) => update('password', e.target.value)}
                          disabled={loading}
                          autoComplete="new-password"
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowPassword(!showPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          tabIndex={-1}
                        >
                          {showPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.password && <p className="text-sm text-destructive">{errors.password}</p>}
                    </div>
                    <div className="space-y-2">
                      <Label htmlFor="reset-confirm">Confirm New Password</Label>
                      <div className="relative">
                        <Input
                          id="reset-confirm"
                          type={showConfirmPassword ? 'text' : 'password'}
                          placeholder="••••••••"
                          value={form.confirmPassword}
                          onChange={(e) => update('confirmPassword', e.target.value)}
                          disabled={loading}
                          autoComplete="new-password"
                          className="pr-10"
                        />
                        <button
                          type="button"
                          onClick={() => setShowConfirmPassword(!showConfirmPassword)}
                          className="absolute right-3 top-1/2 -translate-y-1/2 text-muted-foreground hover:text-foreground transition-colors"
                          tabIndex={-1}
                        >
                          {showConfirmPassword ? <EyeOff className="w-4 h-4" /> : <Eye className="w-4 h-4" />}
                        </button>
                      </div>
                      {errors.confirmPassword && (
                        <p className="text-sm text-destructive">{errors.confirmPassword}</p>
                      )}
                    </div>
                  </CardContent>
                  <div className="px-8 pb-8 pt-2">
                    <Button
                      type="submit"
                      className={`w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all ${loading ? 'opacity-80' : ''}`}
                      disabled={loading}
                    >
                      {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                      Reset Password
                    </Button>
                  </div>
                </form>
              </>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
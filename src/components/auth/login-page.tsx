'use client';

import { useState } from 'react';
import { useAuth } from './auth-context';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Checkbox } from '@/components/ui/checkbox';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Loader2, Shield, ArrowLeft, Eye, EyeOff, Sparkles } from 'lucide-react';

interface LoginPageProps {
  onSwitch: (page: string) => void;
}

export function LoginPage({ onSwitch }: LoginPageProps) {
  const { login } = useAuth();
  const [form, setForm] = useState({ email: '', password: '', rememberMe: false });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [loading, setLoading] = useState(false);
  const [showPassword, setShowPassword] = useState(false);

  function validate(): boolean {
    const errs: Record<string, string> = {};
    if (!form.email.trim()) errs.email = 'Email is required';
    else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) errs.email = 'Please enter a valid email';
    if (!form.password) errs.password = 'Password is required';
    setErrors(errs);
    return Object.keys(errs).length === 0;
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    if (!validate()) return;
    setLoading(true);
    const user = await login(form.email.trim(), form.password, form.rememberMe);
    setLoading(false);
    if (user) {
      // Navigation will happen via auth state change
    }
  }

  function update(field: string, value: string | boolean) {
    setForm((prev) => ({ ...prev, [field]: value }));
    if (errors[field]) setErrors((prev) => ({ ...prev, [field]: '' }));
  }

  function fillDemoCredentials() {
    setForm({ email: 'admin@authkit.dev', password: 'Admin@123', rememberMe: false });
    setErrors({});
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

            <CardHeader className="text-center space-y-2 pb-2 pt-8 px-8">
              <div className="mx-auto w-12 h-12 rounded-full bg-gradient-to-br from-amber-500 to-orange-600 flex items-center justify-center mb-2 ring-4 ring-amber-100 dark:ring-amber-900/30">
                <Shield className="w-6 h-6 text-white" />
              </div>
              <CardTitle className="text-2xl font-bold">Welcome Back</CardTitle>
              <CardDescription>Sign in to your AuthKit account</CardDescription>
            </CardHeader>
            <form onSubmit={handleSubmit}>
              <CardContent className="space-y-4 pt-4 px-8">
                <div className="space-y-2">
                  <Label htmlFor="login-email">Email Address</Label>
                  <Input
                    id="login-email"
                    type="email"
                    placeholder="john@example.com"
                    value={form.email}
                    onChange={(e) => update('email', e.target.value)}
                    disabled={loading}
                    autoComplete="email"
                  />
                  {errors.email && <p className="text-sm text-destructive">{errors.email}</p>}
                </div>
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <Label htmlFor="login-password">Password</Label>
                    <button
                      type="button"
                      onClick={() => onSwitch('forgot-password')}
                      className="text-xs text-amber-600 hover:text-amber-700 dark:text-amber-400 hover:underline"
                    >
                      Forgot password?
                    </button>
                  </div>
                  <div className="relative">
                    <Input
                      id="login-password"
                      type={showPassword ? 'text' : 'password'}
                      placeholder="••••••••"
                      value={form.password}
                      onChange={(e) => update('password', e.target.value)}
                      disabled={loading}
                      autoComplete="current-password"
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
                <div className="flex items-center space-x-2">
                  <Checkbox
                    id="remember-me"
                    checked={form.rememberMe}
                    onCheckedChange={(checked) => update('rememberMe', !!checked)}
                    disabled={loading}
                  />
                  <Label htmlFor="remember-me" className="text-sm font-normal cursor-pointer select-none">
                    Remember me for longer sessions
                  </Label>
                </div>
              </CardContent>
              <CardFooter className="flex-col gap-3 pt-2 pb-8 px-8">
                <Button
                  type="submit"
                  className={`w-full bg-gradient-to-r from-amber-600 to-orange-600 hover:from-amber-700 hover:to-orange-700 text-white shadow-lg shadow-amber-500/25 hover:shadow-amber-500/40 transition-all ${loading ? 'opacity-80' : ''}`}
                  disabled={loading}
                >
                  {loading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                  Sign In
                </Button>
                <p className="text-sm text-muted-foreground">
                  Don&apos;t have an account?{' '}
                  <button
                    type="button"
                    onClick={() => onSwitch('register')}
                    className="text-amber-600 hover:text-amber-700 dark:text-amber-400 font-medium hover:underline"
                  >
                    Create one
                  </button>
                </p>

                {/* Demo credentials */}
                <div className="w-full mt-2">
                  <button
                    type="button"
                    onClick={fillDemoCredentials}
                    className="w-full flex items-center justify-center gap-2 rounded-lg border border-dashed border-amber-300/60 dark:border-amber-700/40 bg-amber-50/50 dark:bg-amber-950/20 px-4 py-2.5 text-sm text-amber-700 dark:text-amber-300 hover:bg-amber-100/70 dark:hover:bg-amber-950/40 transition-colors"
                  >
                    <Sparkles className="w-3.5 h-3.5" />
                    <span>Use demo credentials</span>
                  </button>
                </div>
              </CardFooter>
            </form>
          </Card>
        </div>
      </div>
    </div>
  );
}
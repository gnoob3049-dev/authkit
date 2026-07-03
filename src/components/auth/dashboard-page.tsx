'use client';

import { useEffect, useState } from 'react';
import { useAuth } from './auth-context';
import { Button } from '@/components/ui/button';
import { Badge } from '@/components/ui/badge';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from '@/components/ui/dropdown-menu';
import {
  Loader2,
  LogOut,
  Shield,
  ShieldCheck,
  User,
  Clock,
  Activity,
  KeyRound,
  Eye,
  BookOpen,
  LogIn,
  Settings,
  Github,
  FileText,
  CheckCircle2,
  XCircle,
  Crown,
  Calendar,
} from 'lucide-react';

interface DashboardPageProps {
  onSwitch: (page: string) => void;
}

export function DashboardPage({ onSwitch }: DashboardPageProps) {
  const { user, logout, fetcher, accessToken } = useAuth();
  const [meData, setMeData] = useState<Record<string, unknown> | null>(null);
  const [adminData, setAdminData] = useState<Record<string, unknown> | null>(
    null,
  );
  const [adminError, setAdminError] = useState('');
  const [loadingAdmin, setLoadingAdmin] = useState(false);
  const [loadingMe, setLoadingMe] = useState(true);

  useEffect(() => {
    async function loadMe() {
      try {
        const res = await fetcher('/api/auth/me');
        if (res.ok) {
          const data = await res.json();
          setMeData(data);
        }
      } catch {
        // ignore
      } finally {
        setLoadingMe(false);
      }
    }
    if (accessToken) loadMe();
  }, [accessToken]);

  async function loadAdmin() {
    if (!accessToken) return;
    setLoadingAdmin(true);
    setAdminError('');
    try {
      const res = await fetcher('/api/admin/dashboard');
      if (res.ok) {
        const data = await res.json();
        setAdminData(data);
      } else {
        const data = await res.json();
        setAdminError(data.error || 'Access denied');
      }
    } catch {
      setAdminError('Failed to load admin data');
    } finally {
      setLoadingAdmin(false);
    }
  }

  async function handleLogout() {
    await logout();
  }

  if (!user) return null;

  // Calculate account age in days
  const accountAge = user.createdAt
    ? Math.max(
        1,
        Math.floor(
          (Date.now() - new Date(user.createdAt).getTime()) /
            (1000 * 60 * 60 * 24),
        ),
      )
    : 0;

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
      <div className="absolute -top-40 -right-40 w-[500px] h-[500px] bg-amber-300/15 dark:bg-amber-500/8 rounded-full blur-[120px] pointer-events-none" />
      <div className="absolute bottom-0 -left-40 w-[400px] h-[400px] bg-orange-300/15 dark:bg-orange-500/8 rounded-full blur-[100px] pointer-events-none" />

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
              className="ml-1 text-[10px] px-2 py-0"
            >
              Dashboard
            </Badge>
          </div>

          {/* User avatar dropdown */}
          <DropdownMenu>
            <DropdownMenuTrigger asChild>
              <button className="relative flex items-center justify-center">
                <div className="w-9 h-9 rounded-full bg-gradient-to-br from-amber-400 to-orange-500 flex items-center justify-center text-white font-bold text-sm ring-2 ring-amber-500/30 ring-offset-2 ring-offset-background">
                  {user.name.charAt(0).toUpperCase()}
                </div>
              </button>
            </DropdownMenuTrigger>
            <DropdownMenuContent align="end" className="w-48">
              <div className="px-2 py-1.5">
                <p className="text-sm font-medium">{user.name}</p>
                <p className="text-xs text-muted-foreground truncate">
                  {user.email}
                </p>
              </div>
              <DropdownMenuSeparator />
              <DropdownMenuItem>
                <User className="mr-2 h-4 w-4" />
                Profile
              </DropdownMenuItem>
              <DropdownMenuItem disabled>
                <Settings className="mr-2 h-4 w-4" />
                Settings
              </DropdownMenuItem>
              <DropdownMenuSeparator />
              <DropdownMenuItem onClick={handleLogout}>
                <LogOut className="mr-2 h-4 w-4" />
                Logout
              </DropdownMenuItem>
            </DropdownMenuContent>
          </DropdownMenu>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-6xl mx-auto w-full px-4 py-8 space-y-6 relative z-10">
        {/* Welcome banner */}
        <div className="bg-gradient-to-r from-amber-500 to-orange-600 rounded-2xl p-8 text-white relative overflow-hidden">
          {/* Decorative circles */}
          <div className="absolute -top-10 -right-10 w-40 h-40 bg-white/10 rounded-full" />
          <div className="absolute -bottom-8 right-1/4 w-24 h-24 bg-white/5 rounded-full" />

          <div className="relative flex items-center gap-4">
            <div className="w-16 h-16 rounded-2xl bg-white/20 backdrop-blur-sm flex items-center justify-center text-2xl font-bold shrink-0">
              {user.name.charAt(0).toUpperCase()}
            </div>
            <div>
              <h1 className="text-2xl md:text-3xl font-bold">
                Welcome, {user.name}!
              </h1>
              <p className="text-white/80 mt-1">{user.email}</p>
              <span className="inline-flex items-center gap-1 mt-2 px-3 py-0.5 rounded-full text-xs font-medium bg-white/20 text-white">
                <Crown className="w-3 h-3" />
                {user.role === 'admin' ? 'Administrator' : 'Member'}
              </span>
            </div>
          </div>
        </div>

        {/* Stats cards row */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          <Card className="border bg-background/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center shrink-0">
                <Calendar className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Account Age</p>
                <p className="text-lg font-bold">{accountAge} days</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-background/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center shrink-0">
                {user.isVerified ? (
                  <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                ) : (
                  <XCircle className="w-5 h-5 text-red-500 dark:text-red-400" />
                )}
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Email Status</p>
                <p
                  className={`text-lg font-bold ${user.isVerified ? 'text-emerald-600 dark:text-emerald-400' : 'text-red-500 dark:text-red-400'}`}
                >
                  {user.isVerified ? 'Verified' : 'Unverified'}
                </p>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-background/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-amber-50 dark:bg-amber-950/30 flex items-center justify-center shrink-0">
                <Crown className="w-5 h-5 text-amber-600 dark:text-amber-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Role</p>
                <p className="text-lg font-bold capitalize">{user.role}</p>
              </div>
            </CardContent>
          </Card>

          <Card className="border bg-background/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardContent className="p-4 flex items-center gap-3">
              <div className="w-10 h-10 rounded-lg bg-emerald-50 dark:bg-emerald-950/30 flex items-center justify-center shrink-0">
                <Activity className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-muted-foreground">Session</p>
                <p className="text-lg font-bold flex items-center gap-1.5">
                  <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse" />
                  Active
                </p>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Profile + Session cards */}
        <div className="grid md:grid-cols-2 gap-6">
          {/* Profile card */}
          <Card className="border bg-background/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">Profile Info</CardTitle>
              </div>
              <CardDescription>
                Data from GET /api/auth/me (protected route)
              </CardDescription>
            </CardHeader>
            <CardContent>
              {loadingMe ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : meData ? (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">ID</span>
                    <span className="font-mono text-xs">
                      {(meData.user as { id: string })?.id}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium">
                      {(meData.user as { name: string })?.name}
                    </span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Email</span>
                    <span>{(meData.user as { email: string })?.email}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b border-border/50">
                    <span className="text-muted-foreground">Role</span>
                    <Badge variant="outline">
                      {(meData.user as { role: string })?.role}
                    </Badge>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Verified</span>
                    <span
                      className={
                        (meData.user as { isVerified: boolean })?.isVerified
                          ? 'text-emerald-600 dark:text-emerald-400'
                          : 'text-red-600 dark:text-red-400'
                      }
                    >
                      {(meData.user as { isVerified: boolean })?.isVerified
                        ? 'Yes'
                        : 'No'}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">
                  Could not load profile data.
                </p>
              )}
            </CardContent>
          </Card>

          {/* Session Details card */}
          <Card className="border bg-background/80 backdrop-blur-sm hover:shadow-lg transition-shadow">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">Session Details</CardTitle>
              </div>
              <CardDescription>JWT authentication status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-emerald-600 dark:text-emerald-400 font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Authenticated
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Access Token</span>
                  <span className="font-mono text-xs text-muted-foreground truncate max-w-[180px]">
                    {accessToken
                      ? `${accessToken.slice(0, 20)}...`
                      : 'None'}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Token Storage</span>
                  <Badge variant="outline">In Memory</Badge>
                </div>
                <div className="flex justify-between py-2 border-b border-border/50">
                  <span className="text-muted-foreground">Refresh Cookie</span>
                  <Badge variant="outline">HTTP-Only</Badge>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-muted-foreground">Silent Refresh</span>
                  <Badge variant="secondary">Active</Badge>
                </div>
              </div>
            </CardContent>
          </Card>
        </div>

        {/* Admin section */}
        <Card className="border bg-background/80 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-3">
              <div className="flex items-center gap-2 flex-wrap">
                <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">Admin Dashboard</CardTitle>
                <Badge variant="outline" className="text-xs">
                  GET /api/admin/dashboard
                </Badge>
              </div>
              <Button
                size="sm"
                onClick={loadAdmin}
                disabled={loadingAdmin}
                className="bg-gradient-to-r from-amber-500 to-orange-600 hover:from-amber-600 hover:to-orange-700 text-white w-fit"
              >
                {loadingAdmin && (
                  <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                )}
                <Clock className="mr-2 h-4 w-4" />
                Test Admin Route
              </Button>
            </div>
            <CardDescription>
              Role-based route protection — only admins can access this
            </CardDescription>
          </CardHeader>
          <CardContent>
            {adminError ? (
              <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg p-4">
                <p className="text-sm font-medium text-red-800 dark:text-red-300">
                  Access Denied
                </p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">
                  {adminError}
                </p>
                <Button
                  variant="outline"
                  size="sm"
                  className="mt-3"
                  onClick={() => onSwitch('unauthorized')}
                >
                  View Unauthorized Page
                </Button>
              </div>
            ) : adminData ? (
              <div className="space-y-4">
                {/* Colored stat boxes */}
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  <div className="border-l-2 border-l-blue-500 bg-blue-50 dark:bg-blue-950/20 rounded-r-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Shield className="w-4 h-4 text-blue-500" />
                      <p className="text-xs text-muted-foreground">
                        Total Users
                      </p>
                    </div>
                    <p className="text-3xl font-bold text-blue-600 dark:text-blue-400">
                      {(
                        adminData.stats as { totalUsers: number }
                      )?.totalUsers ?? 0}
                    </p>
                  </div>
                  <div className="border-l-2 border-l-emerald-500 bg-emerald-50 dark:bg-emerald-950/20 rounded-r-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <CheckCircle2 className="w-4 h-4 text-emerald-500" />
                      <p className="text-xs text-muted-foreground">Verified</p>
                    </div>
                    <p className="text-3xl font-bold text-emerald-600 dark:text-emerald-400">
                      {(
                        adminData.stats as { verifiedUsers: number }
                      )?.verifiedUsers ?? 0}
                    </p>
                  </div>
                  <div className="border-l-2 border-l-amber-500 bg-amber-50 dark:bg-amber-950/20 rounded-r-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <Crown className="w-4 h-4 text-amber-500" />
                      <p className="text-xs text-muted-foreground">Admins</p>
                    </div>
                    <p className="text-3xl font-bold text-amber-600 dark:text-amber-400">
                      {(
                        adminData.stats as { adminUsers: number }
                      )?.adminUsers ?? 0}
                    </p>
                  </div>
                  <div className="border-l-2 border-l-red-500 bg-red-50 dark:bg-red-950/20 rounded-r-xl p-4">
                    <div className="flex items-center gap-2 mb-1">
                      <XCircle className="w-4 h-4 text-red-500" />
                      <p className="text-xs text-muted-foreground">
                        Unverified
                      </p>
                    </div>
                    <p className="text-3xl font-bold text-red-600 dark:text-red-400">
                      {(
                        adminData.stats as { unverifiedUsers: number }
                      )?.unverifiedUsers ?? 0}
                    </p>
                  </div>
                </div>

                {/* Users table */}
                {(
                  adminData.recentUsers as Array<Record<string, unknown>>
                )?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Recent Users</p>
                    <div className="max-h-48 overflow-y-auto rounded-lg border">
                      <table className="w-full text-sm">
                        <thead className="bg-muted/50 sticky top-0">
                          <tr>
                            <th className="text-left p-2 font-medium">Name</th>
                            <th className="text-left p-2 font-medium hidden sm:table-cell">
                              Email
                            </th>
                            <th className="text-left p-2 font-medium">Role</th>
                            <th className="text-left p-2 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(
                            adminData.recentUsers as Array<
                              Record<string, unknown>
                            >
                          ).map((u, i) => (
                            <tr
                              key={u.id as string}
                              className={`border-t transition-colors hover:bg-muted/30 ${i % 2 === 1 ? 'bg-muted/20' : ''}`}
                            >
                              <td className="p-2">{u.name as string}</td>
                              <td className="p-2 text-muted-foreground hidden sm:table-cell">
                                {u.email as string}
                              </td>
                              <td className="p-2">
                                <Badge
                                  variant="outline"
                                  className="text-xs"
                                >
                                  {u.role as string}
                                </Badge>
                              </td>
                              <td className="p-2">
                                {u.isVerified ? (
                                  <span className="text-emerald-600 dark:text-emerald-400 text-xs">
                                    Verified
                                  </span>
                                ) : (
                                  <span className="text-amber-600 dark:text-amber-400 text-xs">
                                    Pending
                                  </span>
                                )}
                              </td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center py-8 text-muted-foreground">
                <ShieldCheck className="w-10 h-10 mx-auto mb-2 opacity-40" />
                <p className="text-sm">
                  Click &quot;Test Admin Route&quot; to check role-based access
                </p>
              </div>
            )}
          </CardContent>
        </Card>

        {/* Quick Actions */}
        <Card className="border bg-background/80 backdrop-blur-sm">
          <CardHeader className="pb-3">
            <CardTitle className="text-lg">Quick Actions</CardTitle>
            <CardDescription>Common tasks and shortcuts</CardDescription>
          </CardHeader>
          <CardContent>
            <div className="grid grid-cols-2 gap-3">
              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
                onClick={() => onSwitch('forgot-password')}
              >
                <KeyRound className="w-5 h-5 text-amber-500" />
                <span className="text-sm">Change Password</span>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
              >
                <Eye className="w-5 h-5 text-amber-500" />
                <span className="text-sm">View Profile</span>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:border-amber-300 dark:hover:border-amber-700 transition-colors"
                onClick={() => onSwitch('landing')}
              >
                <BookOpen className="w-5 h-5 text-amber-500" />
                <span className="text-sm">API Docs</span>
              </Button>

              <Button
                variant="outline"
                className="h-auto py-4 flex flex-col items-center gap-2 hover:border-red-300 dark:hover:border-red-700 transition-colors text-red-600 dark:text-red-400"
                onClick={handleLogout}
              >
                <LogIn className="w-5 h-5" />
                <span className="text-sm">Sign Out</span>
              </Button>
            </div>
          </CardContent>
        </Card>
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
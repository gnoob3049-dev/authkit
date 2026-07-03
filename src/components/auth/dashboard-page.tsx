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
import { Loader2, LogOut, Shield, ShieldCheck, User, Clock, Activity } from 'lucide-react';

interface DashboardPageProps {
  onSwitch: (page: string) => void;
}

export function DashboardPage({ onSwitch }: DashboardPageProps) {
  const { user, logout, fetcher, accessToken } = useAuth();
  const [meData, setMeData] = useState<Record<string, unknown> | null>(null);
  const [adminData, setAdminData] = useState<Record<string, unknown> | null>(null);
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
            <Badge variant="secondary" className="ml-1">Dashboard</Badge>
          </div>
          <Button variant="ghost" size="sm" onClick={handleLogout}>
            <LogOut className="mr-2 h-4 w-4" />
            Logout
          </Button>
        </div>
      </header>

      {/* Main content */}
      <main className="flex-1 max-w-5xl mx-auto w-full px-4 py-8 space-y-6">
        {/* Welcome section */}
        <Card className="border-0 shadow-lg dark:border dark:border-gray-800">
          <CardHeader>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-primary flex items-center justify-center text-primary-foreground text-xl font-bold">
                {user.name.charAt(0).toUpperCase()}
              </div>
              <div>
                <CardTitle className="text-2xl">Welcome, {user.name}!</CardTitle>
                <CardDescription className="flex items-center gap-2 mt-1">
                  {user.email}
                  <Badge variant={user.role === 'admin' ? 'default' : 'secondary'}>
                    {user.role}
                  </Badge>
                </CardDescription>
              </div>
            </div>
          </CardHeader>
        </Card>

        <div className="grid md:grid-cols-2 gap-6">
          {/* Profile card from /me endpoint */}
          <Card className="border-0 shadow-md dark:border dark:border-gray-800">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <User className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">Profile Info</CardTitle>
              </div>
              <CardDescription>Data from GET /api/auth/me (protected route)</CardDescription>
            </CardHeader>
            <CardContent>
              {loadingMe ? (
                <div className="flex items-center justify-center py-8">
                  <Loader2 className="w-6 h-6 animate-spin text-muted-foreground" />
                </div>
              ) : meData ? (
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">ID</span>
                    <span className="font-mono text-xs">{(meData.user as { id: string })?.id}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Name</span>
                    <span className="font-medium">{(meData.user as { name: string })?.name}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Email</span>
                    <span>{(meData.user as { email: string })?.email}</span>
                  </div>
                  <div className="flex justify-between py-2 border-b">
                    <span className="text-muted-foreground">Role</span>
                    <Badge variant="outline">{(meData.user as { role: string })?.role}</Badge>
                  </div>
                  <div className="flex justify-between py-2">
                    <span className="text-muted-foreground">Verified</span>
                    <span className={(meData.user as { isVerified: boolean })?.isVerified ? 'text-emerald-600' : 'text-red-600'}>
                      {(meData.user as { isVerified: boolean })?.isVerified ? 'Yes' : 'No'}
                    </span>
                  </div>
                </div>
              ) : (
                <p className="text-sm text-muted-foreground">Could not load profile data.</p>
              )}
            </CardContent>
          </Card>

          {/* Auth Status card */}
          <Card className="border-0 shadow-md dark:border dark:border-gray-800">
            <CardHeader className="pb-3">
              <div className="flex items-center gap-2">
                <Activity className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">Session Details</CardTitle>
              </div>
              <CardDescription>JWT authentication status</CardDescription>
            </CardHeader>
            <CardContent>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Status</span>
                  <span className="text-emerald-600 font-medium flex items-center gap-1">
                    <span className="w-2 h-2 rounded-full bg-emerald-500" />
                    Authenticated
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Access Token</span>
                  <span className="font-mono text-xs text-muted-foreground truncate max-w-[180px]">
                    {accessToken ? `${accessToken.slice(0, 20)}...` : 'None'}
                  </span>
                </div>
                <div className="flex justify-between py-2 border-b">
                  <span className="text-muted-foreground">Token Storage</span>
                  <Badge variant="outline">In Memory</Badge>
                </div>
                <div className="flex justify-between py-2 border-b">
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
        <Card className="border-0 shadow-md dark:border dark:border-gray-800">
          <CardHeader className="pb-3">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <ShieldCheck className="w-5 h-5 text-muted-foreground" />
                <CardTitle className="text-lg">Admin Dashboard</CardTitle>
                <Badge variant="outline">GET /api/admin/dashboard</Badge>
              </div>
              <Button size="sm" onClick={loadAdmin} disabled={loadingAdmin}>
                {loadingAdmin && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                <Clock className="mr-2 h-4 w-4" />
                Test Admin Route
              </Button>
            </div>
            <CardDescription>Role-based route protection — only admins can access this</CardDescription>
          </CardHeader>
          <CardContent>
            {adminError ? (
              <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg p-4">
                <p className="text-sm font-medium text-red-800 dark:text-red-300">Access Denied</p>
                <p className="text-sm text-red-600 dark:text-red-400 mt-1">{adminError}</p>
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
                <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
                  {[
                    { label: 'Total Users', value: (adminData.stats as { totalUsers: number })?.totalUsers },
                    { label: 'Verified', value: (adminData.stats as { verifiedUsers: number })?.verifiedUsers },
                    { label: 'Admins', value: (adminData.stats as { adminUsers: number })?.adminUsers },
                    { label: 'Unverified', value: (adminData.stats as { unverifiedUsers: number })?.unverifiedUsers },
                  ].map((stat) => (
                    <div key={stat.label} className="bg-muted/50 rounded-lg p-3 text-center">
                      <p className="text-2xl font-bold">{stat.value}</p>
                      <p className="text-xs text-muted-foreground">{stat.label}</p>
                    </div>
                  ))}
                </div>
                {(adminData.recentUsers as Array<Record<string, unknown>>)?.length > 0 && (
                  <div>
                    <p className="text-sm font-medium mb-2">Recent Users</p>
                    <div className="max-h-48 overflow-y-auto rounded-lg border">
                      <table className="w-full text-sm">
                        <thead className="bg-muted/50">
                          <tr>
                            <th className="text-left p-2 font-medium">Name</th>
                            <th className="text-left p-2 font-medium">Email</th>
                            <th className="text-left p-2 font-medium">Role</th>
                            <th className="text-left p-2 font-medium">Status</th>
                          </tr>
                        </thead>
                        <tbody>
                          {(adminData.recentUsers as Array<Record<string, unknown>>).map((u) => (
                            <tr key={u.id as string} className="border-t">
                              <td className="p-2">{u.name as string}</td>
                              <td className="p-2 text-muted-foreground">{u.email as string}</td>
                              <td className="p-2"><Badge variant="outline" className="text-xs">{u.role as string}</Badge></td>
                              <td className="p-2">
                                {u.isVerified ? (
                                  <span className="text-emerald-600 text-xs">Verified</span>
                                ) : (
                                  <span className="text-amber-600 text-xs">Pending</span>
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
                <p className="text-sm">Click &quot;Test Admin Route&quot; to check role-based access</p>
              </div>
            )}
          </CardContent>
        </Card>
      </main>

      {/* Footer */}
      <footer className="border-t bg-background/80 backdrop-blur-sm py-4 mt-auto">
        <div className="max-w-5xl mx-auto px-4 text-center text-sm text-muted-foreground">
          AuthKit — JWT Authentication Starter Kit
        </div>
      </footer>
    </div>
  );
}
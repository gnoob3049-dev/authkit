'use client';

import { Button } from '@/components/ui/button';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { ShieldX, ArrowLeft } from 'lucide-react';

interface UnauthorizedPageProps {
  onSwitch: (page: string) => void;
}

export function UnauthorizedPage({ onSwitch }: UnauthorizedPageProps) {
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

      {/* Floating decorative orbs - red/orange theme */}
      <div className="absolute top-1/4 -left-20 w-72 h-72 bg-red-400/20 rounded-full blur-3xl" />
      <div className="absolute bottom-1/4 -right-16 w-64 h-64 bg-orange-300/15 rounded-full blur-3xl" />
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-96 h-96 bg-rose-200/10 rounded-full blur-3xl" />

      {/* Card with red/orange gradient border */}
      <div className="relative w-full max-w-md z-10">
        <div className="bg-gradient-to-br from-red-300 via-orange-300 to-amber-200 dark:from-red-900/40 dark:via-orange-900/30 dark:to-amber-900/20 rounded-xl p-px">
          <Card className="relative bg-background rounded-xl shadow-2xl shadow-black/5 dark:shadow-black/20 border-0">
            {/* Back button */}
            <button
              type="button"
              onClick={() => onSwitch('landing')}
              className="absolute top-4 left-4 text-sm text-muted-foreground hover:text-foreground transition-colors flex items-center gap-1 z-20"
            >
              <ArrowLeft className="w-4 h-4" /> Back
            </button>

            <CardHeader className="text-center space-y-2 pt-8 px-8">
              <div className="mx-auto w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/50 flex items-center justify-center mb-4 ring-4 ring-red-100 dark:ring-red-900/30">
                <ShieldX className="w-8 h-8 text-red-600 dark:text-red-400" />
              </div>
              <CardTitle className="text-2xl font-bold">Access Denied</CardTitle>
              <CardDescription>
                You don&apos;t have permission to access this resource.
              </CardDescription>
            </CardHeader>
            <CardContent className="space-y-4 px-8 pb-8">
              <div className="bg-red-50 dark:bg-red-950/30 border border-red-200 dark:border-red-900 rounded-lg p-4 text-sm space-y-2">
                <p className="font-medium text-red-800 dark:text-red-300">403 Forbidden</p>
                <p className="text-red-600 dark:text-red-400">
                  This route requires <strong>admin</strong> privileges. Your current role does not have
                  sufficient permissions.
                </p>
              </div>

              <div className="bg-muted/50 rounded-lg p-4 text-sm text-muted-foreground space-y-1">
                <p className="font-medium text-foreground">Role-Based Access Control</p>
                <p>AuthKit implements route protection based on user roles:</p>
                <ul className="list-disc list-inside mt-1 space-y-0.5">
                  <li><strong>user</strong> — Can access standard protected routes</li>
                  <li><strong>admin</strong> — Can access all routes including admin-only endpoints</li>
                </ul>
              </div>

              <Button
                className="w-full bg-gradient-to-r from-red-600 to-orange-600 hover:from-red-700 hover:to-orange-700 text-white shadow-lg shadow-red-500/25 hover:shadow-red-500/40 transition-all"
                onClick={() => onSwitch('dashboard')}
              >
                <ArrowLeft className="mr-2 h-4 w-4" />
                Back to Dashboard
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
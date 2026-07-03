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
    <div className="min-h-screen flex items-center justify-center p-4 bg-gradient-to-br from-gray-50 to-gray-100 dark:from-gray-950 dark:to-gray-900">
      <Card className="w-full max-w-md shadow-xl border-0 dark:border dark:border-gray-800">
        <CardHeader className="text-center space-y-2">
          <div className="mx-auto w-16 h-16 rounded-full bg-red-50 dark:bg-red-950/50 flex items-center justify-center mb-2">
            <ShieldX className="w-8 h-8 text-red-600 dark:text-red-400" />
          </div>
          <CardTitle className="text-2xl font-bold">Access Denied</CardTitle>
          <CardDescription>
            You don&apos;t have permission to access this resource.
          </CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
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

          <Button className="w-full" onClick={() => onSwitch('dashboard')}>
            <ArrowLeft className="mr-2 h-4 w-4" />
            Back to Dashboard
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyAccessToken } from '@/lib/auth';

export async function GET(req: NextRequest) {
  try {
    const authHeader = req.headers.get('authorization');
    if (!authHeader?.startsWith('Bearer ')) {
      return NextResponse.json({ error: 'Access token required.' }, { status: 401 });
    }

    const accessToken = authHeader.split(' ')[1];

    let payload;
    try {
      payload = verifyAccessToken(accessToken);
    } catch {
      return NextResponse.json({ error: 'Invalid or expired access token.' }, { status: 401 });
    }

    // Check admin role
    if (payload.role !== 'admin') {
      return NextResponse.json({ error: 'Access denied. Admin privileges required.' }, { status: 403 });
    }

    const totalUsers = await db.user.count();
    const verifiedUsers = await db.user.count({ where: { isVerified: true } });
    const adminUsers = await db.user.count({ where: { role: 'admin' } });

    const recentUsers = await db.user.findMany({
      take: 5,
      orderBy: { createdAt: 'desc' },
      select: { id: true, name: true, email: true, role: true, isVerified: true, createdAt: true },
    });

    return NextResponse.json({
      message: 'Welcome to the Admin Dashboard',
      stats: {
        totalUsers,
        verifiedUsers,
        adminUsers,
        unverifiedUsers: totalUsers - verifiedUsers,
      },
      recentUsers,
    });
  } catch (error: unknown) {
    console.error('Admin dashboard error:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
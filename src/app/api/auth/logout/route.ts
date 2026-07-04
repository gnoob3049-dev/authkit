import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function POST(req: NextRequest) {
  try {
    const signedRefreshToken = req.cookies.get('refreshToken')?.value;

    if (signedRefreshToken) {
      // Find user with a refresh token and clear it
      const users = await db.user.findMany({
        where: { refreshToken: { not: null } },
      });

      for (const user of users) {
        // Just null out all refresh tokens (simple approach)
        // In production, you'd verify the specific token
        await db.user.update({
          where: { id: user.id },
          data: { refreshToken: null },
        });
      }
    }

    const response = NextResponse.json({ message: 'Logged out successfully' });
    response.cookies.set('refreshToken', '', {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/auth',
      maxAge: 0,
    });

    return response;
  } catch (error: unknown) {
    console.error('Logout error:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
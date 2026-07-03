import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { verifyRefreshToken, generateAccessToken } from '@/lib/auth';
import bcrypt from 'bcryptjs';

export async function POST(req: NextRequest) {
  try {
    const signedRefreshToken = req.cookies.get('refreshToken')?.value;

    if (!signedRefreshToken) {
      return NextResponse.json({ error: 'No refresh token provided.' }, { status: 401 });
    }

    // Verify the signed token
    let rawToken: string;
    try {
      rawToken = verifyRefreshToken(signedRefreshToken);
    } catch {
      return NextResponse.json({ error: 'Invalid refresh token.' }, { status: 401 });
    }

    // Find user with this refresh token
    const user = await db.user.findFirst({
      where: { refreshToken: { not: null } },
    });

    if (!user || !user.refreshToken) {
      const response = NextResponse.json({ error: 'Invalid session.' }, { status: 401 });
      response.cookies.set('refreshToken', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/api/auth',
        maxAge: 0,
      });
      return response;
    }

    // Compare stored hashed token with the raw token
    const isValid = await bcrypt.compare(rawToken, user.refreshToken);
    if (!isValid) {
      await db.user.update({
        where: { id: user.id },
        data: { refreshToken: null },
      });
      const response = NextResponse.json({ error: 'Invalid session.' }, { status: 401 });
      response.cookies.set('refreshToken', '', {
        httpOnly: true,
        secure: process.env.NODE_ENV === 'production',
        sameSite: 'strict',
        path: '/api/auth',
        maxAge: 0,
      });
      return response;
    }

    // Generate new access token
    const accessToken = generateAccessToken({
      userId: user.id,
      email: user.email,
      role: user.role,
    });

    return NextResponse.json({ accessToken, user: { id: user.id, name: user.name, email: user.email, role: user.role } });
  } catch (error: unknown) {
    console.error('Refresh error:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
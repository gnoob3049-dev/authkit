import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { comparePassword, generateAccessToken, generateRefreshToken, signRefreshToken, hashToken } from '@/lib/auth';
import { sanitizeObject } from '@/lib/sanitize';
import { authRateLimit } from '@/lib/rate-limit';

export async function POST(req: NextRequest) {
  try {
    const rl = authRateLimit(req);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: 'Too many login attempts. Please try again after 15 minutes.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { email, password, rememberMe } = sanitizeObject(body) as {
      email: string;
      password: string;
      rememberMe?: boolean;
    };

    // Validation
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }
    if (!password) {
      return NextResponse.json({ error: 'Password is required.' }, { status: 400 });
    }

    // Find user
    const user = await db.user.findUnique({ where: { email: email.toLowerCase() } });
    if (!user) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    // Check if verified
    if (!user.isVerified) {
      return NextResponse.json(
        { error: 'Please verify your email address before logging in.' },
        { status: 403 }
      );
    }

    // Check password
    const isValid = await comparePassword(password, user.password);
    if (!isValid) {
      return NextResponse.json({ error: 'Invalid email or password.' }, { status: 401 });
    }

    // Generate tokens
    const accessToken = generateAccessToken(
      { userId: user.id, email: user.email, role: user.role },
      rememberMe
    );
    const refreshToken = generateRefreshToken();
    const signedRefreshToken = signRefreshToken(refreshToken);
    const hashedRefreshToken = await hashToken(refreshToken);

    // Store hashed refresh token
    await db.user.update({
      where: { id: user.id },
      data: { refreshToken: hashedRefreshToken },
    });

    // Set refresh token as HTTP-only cookie
    const maxAge = rememberMe ? 7 * 24 * 60 * 60 : 7 * 24 * 60 * 60; // Always 7 days for cookie
    const response = NextResponse.json({
      message: 'Login successful',
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        role: user.role,
      },
      accessToken,
    });

    response.cookies.set('refreshToken', signedRefreshToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === 'production',
      sameSite: 'strict',
      path: '/api/auth',
      maxAge,
    });

    return response;
  } catch (error: unknown) {
    console.error('Login error:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
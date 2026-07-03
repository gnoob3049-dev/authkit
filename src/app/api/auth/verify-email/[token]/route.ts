import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';

export async function GET(
  req: NextRequest,
  { params }: { params: Promise<{ token: string }> }
) {
  try {
    const { token } = await params;

    if (!token) {
      return NextResponse.json({ error: 'Invalid verification link.' }, { status: 400 });
    }

    // Find user with this verification token
    const user = await db.user.findFirst({
      where: {
        verificationToken: token,
        verificationTokenExpiry: { gt: new Date() },
      },
    });

    if (!user) {
      return NextResponse.json(
        { error: 'Invalid or expired verification link. Please request a new one.' },
        { status: 400 }
      );
    }

    // Mark user as verified
    await db.user.update({
      where: { id: user.id },
      data: {
        isVerified: true,
        verificationToken: null,
        verificationTokenExpiry: null,
      },
    });

    return NextResponse.json({
      message: 'Email verified successfully! You can now log in.',
      user: { id: user.id, name: user.name, email: user.email },
    });
  } catch (error: unknown) {
    console.error('Verify email error:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
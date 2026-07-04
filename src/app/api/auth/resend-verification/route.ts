import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { sendEmail, buildVerificationEmail } from '@/lib/email';
import { sanitizeObject } from '@/lib/sanitize';
import { generalRateLimit } from '@/lib/rate-limit';
import crypto from 'crypto';

export async function POST(req: NextRequest) {
  try {
    const rl = generalRateLimit(req);
    if (!rl.allowed) {
      return NextResponse.json(
        { error: 'Too many requests. Please try again later.' },
        { status: 429 }
      );
    }

    const body = await req.json();
    const { email } = sanitizeObject(body) as { email: string };

    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }

    const user = await db.user.findUnique({ where: { email: email.toLowerCase() } });

    // Always return success to prevent email enumeration
    if (!user) {
      return NextResponse.json({
        message: 'If an account with that email exists, a verification link has been sent.',
      });
    }

    // Generate new verification token and resend
    const verifyToken = crypto.randomBytes(32).toString('hex');
    const verifyExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

    await db.user.update({
      where: { id: user.id },
      data: {
        verificationToken: verifyToken,
        verificationTokenExpiry: verifyExpiry,
      },
    });

    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    await sendEmail({
      to: user.email,
      subject: 'Verify Your Email — AuthKit',
      html: buildVerificationEmail(user.name, verifyToken, baseUrl),
    });

    return NextResponse.json({
      message: 'If an account with that email exists, a verification link has been sent.',
      verificationToken: verifyToken, // Demo only
    });
  } catch (error: unknown) {
    console.error('Resend verification error:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword, generateAccessToken, generateRefreshToken, signRefreshToken, hashToken, comparePassword } from '@/lib/auth';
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
    const { name, email, password } = sanitizeObject(body) as {
      name: string;
      email: string;
      password: string;
    };

    // Validation
    if (!name || name.length < 2) {
      return NextResponse.json({ error: 'Name must be at least 2 characters.' }, { status: 400 });
    }
    if (!email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: 'Please provide a valid email address.' }, { status: 400 });
    }
    if (!password || password.length < 8) {
      return NextResponse.json({ error: 'Password must be at least 8 characters.' }, { status: 400 });
    }

    // Check if user exists
    const existingUser = await db.user.findUnique({ where: { email: email.toLowerCase() } });
    if (existingUser) {
      return NextResponse.json({ error: 'An account with this email already exists.' }, { status: 409 });
    }

    // Hash password
    const hashedPassword = await hashPassword(password);

    // Generate verification token
    const verifyToken = crypto.randomBytes(32).toString('hex');
    const verifyExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours

    // Create user
    const user = await db.user.create({
      data: {
        name,
        email: email.toLowerCase(),
        password: hashedPassword,
        verificationToken: verifyToken,
        verificationTokenExpiry: verifyExpiry,
      },
    });

    // Send verification email
    const baseUrl = process.env.NEXT_PUBLIC_BASE_URL || 'http://localhost:3000';
    await sendEmail({
      to: user.email,
      subject: 'Verify Your Email — AuthKit',
      html: buildVerificationEmail(user.name, verifyToken, baseUrl),
    });

    return NextResponse.json(
      {
        message: 'Registration successful! Please check your email to verify your account.',
        verificationToken: verifyToken, // Returned for demo purposes only
      },
      { status: 201 }
    );
  } catch (error: unknown) {
    console.error('Register error:', error);
    return NextResponse.json({ error: 'Something went wrong. Please try again.' }, { status: 500 });
  }
}
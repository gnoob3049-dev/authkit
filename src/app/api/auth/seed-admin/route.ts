import { NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { hashPassword } from '@/lib/auth';
import crypto from 'crypto';

// One-time seed route to create an admin user for demo
export async function POST() {
  try {
    const adminEmail = 'admin@authkit.dev';
    const existingAdmin = await db.user.findUnique({ where: { email: adminEmail } });

    if (existingAdmin) {
      return NextResponse.json({
        message: 'Admin user already exists.',
        user: { id: existingAdmin.id, name: existingAdmin.name, email: existingAdmin.email, role: existingAdmin.role, isVerified: existingAdmin.isVerified },
      });
    }

    const hashedPassword = await hashPassword('Admin@123');
    const verifyToken = crypto.randomBytes(32).toString('hex');
    const verifyExpiry = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const admin = await db.user.create({
      data: {
        name: 'Admin User',
        email: adminEmail,
        password: hashedPassword,
        role: 'admin',
        isVerified: true, // Pre-verified for demo
        verificationToken: null,
      },
    });

    return NextResponse.json({
      message: 'Admin user created successfully!',
      credentials: { email: adminEmail, password: 'Admin@123' },
      user: { id: admin.id, name: admin.name, email: admin.email, role: admin.role },
    });
  } catch (error: unknown) {
    console.error('Seed admin error:', error);
    return NextResponse.json({ error: 'Something went wrong.' }, { status: 500 });
  }
}
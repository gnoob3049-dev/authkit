import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';
import crypto from 'crypto';

const JWT_SECRET = process.env.JWT_SECRET || 'authkit-super-secret-key-change-in-production';
const JWT_REFRESH_SECRET = process.env.JWT_REFRESH_SECRET || 'authkit-refresh-secret-key-change-in-production';
const ACCESS_TOKEN_EXPIRY = '15m';
const REFRESH_TOKEN_EXPIRY = '7d';

export interface TokenPayload {
  userId: string;
  email: string;
  role: string;
}

export function generateAccessToken(payload: TokenPayload, rememberMe = false): string {
  const expiry = rememberMe ? '30m' : ACCESS_TOKEN_EXPIRY;
  return jwt.sign(payload, JWT_SECRET, { expiresIn: expiry });
}

export function generateRefreshToken(): string {
  return crypto.randomBytes(32).toString('hex');
}

export function signRefreshToken(token: string): string {
  return jwt.sign({ token }, JWT_REFRESH_SECRET, { expiresIn: REFRESH_TOKEN_EXPIRY });
}

export function verifyAccessToken(token: string): TokenPayload {
  return jwt.verify(token, JWT_SECRET) as TokenPayload;
}

export function verifyRefreshToken(signedToken: string): string {
  const decoded = jwt.verify(signedToken, JWT_REFRESH_SECRET) as { token: string };
  return decoded.token;
}

export async function hashPassword(password: string): Promise<string> {
  return bcrypt.hash(password, 12);
}

export async function comparePassword(password: string, hashedPassword: string): Promise<boolean> {
  return bcrypt.compare(password, hashedPassword);
}

export async function hashToken(token: string): Promise<string> {
  return bcrypt.hash(token, 10);
}

export function generateVerificationToken(): { token: string; hashedToken: string; expiry: Date } {
  const token = crypto.randomBytes(32).toString('hex');
  const expiry = new Date(Date.now() + 24 * 60 * 60 * 1000); // 24 hours
  return {
    token,
    hashedToken: token, // We'll hash before storing
    expiry,
  };
}

export function generateResetToken(): { token: string; expiry: Date } {
  const token = crypto.randomBytes(32).toString('hex');
  const expiry = new Date(Date.now() + 60 * 60 * 1000); // 1 hour
  return { token, expiry };
}
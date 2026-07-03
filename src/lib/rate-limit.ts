import { NextRequest, NextResponse } from 'next/server';

// Simple in-memory rate limiter for serverless environments
const rateLimitMap = new Map<string, { count: number; resetTime: number }>();

// Cleanup old entries every 5 minutes
setInterval(() => {
  const now = Date.now();
  for (const [key, value] of rateLimitMap.entries()) {
    if (value.resetTime < now) {
      rateLimitMap.delete(key);
    }
  }
}, 5 * 60 * 1000);

interface RateLimitOptions {
  maxRequests: number;
  windowMs: number;
}

export function rateLimit(options: RateLimitOptions) {
  const { maxRequests, windowMs } = options;

  return function checkLimit(req: NextRequest): { allowed: boolean; remaining: number; resetTime: number } {
    // Use IP as identifier
    const ip = req.headers.get('x-forwarded-for')?.split(',')[0]?.trim() || 
               req.headers.get('x-real-ip') || 
               'unknown';
    
    const key = `rate-limit:${ip}`;
    const now = Date.now();

    const record = rateLimitMap.get(key);

    if (!record || record.resetTime < now) {
      // Create new window
      rateLimitMap.set(key, {
        count: 1,
        resetTime: now + windowMs,
      });
      return { allowed: true, remaining: maxRequests - 1, resetTime: now + windowMs };
    }

    if (record.count >= maxRequests) {
      return { allowed: false, remaining: 0, resetTime: record.resetTime };
    }

    record.count++;
    return { allowed: true, remaining: maxRequests - record.count, resetTime: record.resetTime };
  };
}

// Pre-configured rate limiters
export const authRateLimit = rateLimit({ maxRequests: 5, windowMs: 15 * 60 * 1000 }); // 5 per 15 min
export const generalRateLimit = rateLimit({ maxRequests: 30, windowMs: 60 * 1000 }); // 30 per minute
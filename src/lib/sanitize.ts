import xss from 'xss';

// Simple input sanitization
export function sanitizeInput(input: string): string {
  return xss(input.trim(), {
    allowedTags: [],
    allowedAttributes: {},
  });
}

// Sanitize an object's string fields recursively
export function sanitizeObject<T extends Record<string, unknown>>(obj: T): T {
  const sanitized: Record<string, unknown> = {};
  for (const [key, value] of Object.entries(obj)) {
    if (typeof value === 'string') {
      sanitized[key] = sanitizeInput(value);
    } else if (typeof value === 'object' && value !== null && !Array.isArray(value)) {
      sanitized[key] = sanitizeObject(value as Record<string, unknown>);
    } else {
      sanitized[key] = value;
    }
  }
  return sanitized as T;
}
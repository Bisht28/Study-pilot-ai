/**
 * Key for signing login tokens. Set JWT_SECRET in production.
 * Without it the key comes from the private database URL, so it is never a
 * value that can be read in the source code.
 */
export function getJwtSecret(): string {
  const secret = process.env.JWT_SECRET?.trim();
  if (secret) return secret;
  if (process.env.DATABASE_URL) return `studypilot-jwt:${process.env.DATABASE_URL}`;
  return crypto.randomUUID(); // Neither is set (for example during a build): tokens cannot be shared.
}

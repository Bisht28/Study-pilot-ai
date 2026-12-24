/** Account fields that must never leave the server. */
const PRIVATE_FIELDS = [
  'password',
  'resetPasswordToken',
  'resetPasswordExpiry',
  'emailVerificationToken',
  'emailVerificationExpiry',
  'twoFactorSecret',
  'twoFactorBackupCodes',
  'subscriptionId',
  'customerId',
] as const;

/** Copy of a user that is safe to send to that user's browser. */
export function toPublicUser<T extends object>(user: T): Omit<T, (typeof PRIVATE_FIELDS)[number]> {
  const copy: any = { ...user };
  for (const field of PRIVATE_FIELDS) delete copy[field];
  return copy;
}

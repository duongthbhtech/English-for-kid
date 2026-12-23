/**
 * Lightweight local digest for the offline MVP.
 *
 * NOTE: this is obfuscation, not security. Everything lives in the browser's
 * localStorage, so anyone with access to the device can read or clear it.
 * Swap this for a real server + bcrypt/argon2 before putting the app online.
 */
const SALT = 'kea::v1::';

export function hashSecret(secret: string): string {
  const input = `${SALT}${secret}`;
  let h1 = 0x811c9dc5;
  let h2 = 0x01000193;
  for (let i = 0; i < input.length; i++) {
    const c = input.charCodeAt(i);
    h1 = Math.imul(h1 ^ c, 0x01000193) >>> 0;
    h2 = Math.imul(h2 + c + i, 0x85ebca6b) >>> 0;
  }
  return `${h1.toString(36)}.${h2.toString(36)}`;
}

export function verifySecret(secret: string, hash?: string): boolean {
  if (!hash) return false;
  return hashSecret(secret) === hash;
}

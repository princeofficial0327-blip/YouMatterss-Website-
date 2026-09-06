/**
 * Feedback & Testimonials Privacy and Formatting Utilities.
 * Implements strict privacy masking so customer emails are NEVER exposed in full publicly.
 */

/**
 * Automatically masks an email before public display.
 * Keeps the beginning recognizable, but obscures part of it with `****`.
 *
 * User-Specified Examples:
 * - princeofficial@gmail.com  -> princeofficial****@gmail.com
 * - johnsmith@gmail.com       -> johnsmith****@gmail.com
 * - businessowner@yahoo.com   -> businessowner****@yahoo.com
 * - princeofficial0327@gmail.com -> princeofficial****@gmail.com
 * - kalash23102000@gmail.com  -> kalash****@gmail.com
 */
export function maskEmail(email?: string): string {
  if (!email || typeof email !== 'string') return '';
  const clean = email.trim().toLowerCase();
  const atIdx = clean.lastIndexOf('@');
  if (atIdx <= 0) return '';

  const localPart = clean.substring(0, atIdx);
  const domain = clean.substring(atIdx + 1);
  if (!localPart || !domain) return '';

  // If already masked with ****, preserve it cleanly
  if (localPart.includes('****')) {
    return `${localPart}@${domain}`;
  }

  // If local part has trailing digits or identifier numbers, remove them and append ****
  // e.g. prince0327 -> prince****, kalash23102000 -> kalash****
  const strippedDigits = localPart.replace(/\d+$/, '');
  const prefix = strippedDigits.length >= 2 ? strippedDigits : localPart;

  return `${prefix}****@${domain}`;
}

/**
 * Derives a clean single or double uppercase initial from a person's name or title
 * for default luxury avatar generation when no custom photo is uploaded.
 */
export function getInitial(name?: string): string {
  if (!name || typeof name !== 'string') return 'U';
  const cleaned = name.replace(/^—\s*/, '').trim();
  if (!cleaned) return 'U';
  return (cleaned[0] || 'U').toUpperCase();
}

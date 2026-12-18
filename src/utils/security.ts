/**
 * Contact form safety: input limits, sanitising, validation and a send rate limit.
 *
 * Nothing is posted to a server: a valid message opens in the visitor's own WhatsApp or Gmail, and every value that
 * reaches a URL is passed through encodeURIComponent by the caller. These checks keep that text clean and bounded.
 */

export const CONTACT_LIMITS = {
  maxName: 100,
  maxMessage: 2000,
  /** at most this many sends... */
  maxSends: 3,
  /** ...within this sliding window */
  windowMs: 60_000,
} as const;

/** Strips control characters (keeps newlines and tabs), angle brackets and script-like fragments, then trims. */
export function sanitizeInput(input: string): string {
  if (typeof input !== "string") return "";
  return input
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .replace(/[<>]/g, "")
    .replace(/javascript:/gi, "")
    .replace(/on\w+=/gi, "")
    .trim();
}

/** Letters in any script (with accents and combining marks), spaces, hyphens, apostrophes and periods. */
const NAME_RE = /^[\p{L}\p{M}\s\-'.’]+$/u;

const SPAM_PATTERNS = [
  /(http|https|www\.)/gi,
  /(buy|sell|cheap|discount|offer|deal)/gi,
  /(click here|visit now|act now)/gi,
  /(free money|make money|earn money)/gi,
  /(viagra|cialis|pills)/gi,
];

function looksLikeSpam(text: string): boolean {
  const lower = text.toLowerCase();
  const score = SPAM_PATTERNS.reduce((n, re) => n + (lower.match(re)?.length ?? 0), 0);
  return score > 2;
}

export interface ContactCheck {
  valid: boolean;
  errors: string[];
  name: string;
  message: string;
}

/** Sanitises and validates the contact form's two fields. */
export function checkContact(rawName: string, rawMessage: string): ContactCheck {
  const name = sanitizeInput(rawName);
  const message = sanitizeInput(rawMessage);
  const errors: string[] = [];

  if (!name || name.length > CONTACT_LIMITS.maxName || !NAME_RE.test(name)) {
    errors.push(`Please add your name: letters, spaces, hyphens and apostrophes only (max ${CONTACT_LIMITS.maxName}).`);
  }
  if (!message || message.length > CONTACT_LIMITS.maxMessage) {
    errors.push(`Please add a message (max ${CONTACT_LIMITS.maxMessage} characters).`);
  }
  if (errors.length === 0 && looksLikeSpam(`${name} ${message}`)) {
    errors.push("Your message looks like spam. Please revise it and try again.");
  }
  return { valid: errors.length === 0, errors, name, message };
}

/** Timestamps of recent sends from this page (in memory: nothing is stored on the device). */
const sends: number[] = [];

/** Claims a send slot. Returns 0 when allowed, otherwise the seconds to wait. */
export function takeSendSlot(now = Date.now()): number {
  while (sends.length && now - sends[0] >= CONTACT_LIMITS.windowMs) sends.shift();
  if (sends.length >= CONTACT_LIMITS.maxSends) {
    return Math.ceil((CONTACT_LIMITS.windowMs - (now - sends[0])) / 1000);
  }
  sends.push(now);
  return 0;
}

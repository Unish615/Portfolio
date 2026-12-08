import { resolveMx } from "node:dns/promises";

export const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

const DISPOSABLE_DOMAINS = new Set([
  "mailinator.com",
  "tempmail.com",
  "temp-mail.org",
  "10minutemail.com",
  "guerrillamail.com",
  "yopmail.com",
  "throwawaymail.com",
  "trashmail.com",
  "fakeinbox.com",
  "sharklasers.com",
  "dispostable.com",
  "getnada.com",
  "maildrop.cc",
  "example.com",
  "example.org",
  "example.net",
  "test.com",
]);

const DOMAIN_TYPOS: Record<string, string> = {
  "gamil.com": "gmail.com",
  "gmial.com": "gmail.com",
  "gmal.com": "gmail.com",
  "gnail.com": "gmail.com",
  "gmail.co": "gmail.com",
  "gmail.cm": "gmail.com",
  "yaho.com": "yahoo.com",
  "yahooo.com": "yahoo.com",
  "hotmal.com": "hotmail.com",
  "hotnail.com": "hotmail.com",
  "outlok.com": "outlook.com",
  "outllok.com": "outlook.com",
};

export interface EmailVerificationResult {
  verified: boolean;
  email?: string;
  domain?: string;
  mxCount?: number;
  error?: string;
  statusCode: number;
}

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("DNS lookup timed out")), ms)
    ),
  ]);
}

/**
 * Validates email syntax, rejects typos/disposable domains, and checks live DNS MX records.
 */
export async function verifyEmailAddress(
  rawEmail: string
): Promise<EmailVerificationResult> {
  const normalizedEmail = rawEmail.trim().toLowerCase();

  if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
    return {
      verified: false,
      error: "Please enter a valid email format before verifying.",
      statusCode: 400,
    };
  }

  const domain = normalizedEmail.split("@")[1];
  if (!domain) {
    return {
      verified: false,
      error: "Invalid email domain.",
      statusCode: 400,
    };
  }

  if (DOMAIN_TYPOS[domain]) {
    return {
      verified: false,
      error: `Did you mean ${normalizedEmail.split("@")[0]}@${DOMAIN_TYPOS[domain]}?`,
      statusCode: 422,
    };
  }

  if (DISPOSABLE_DOMAINS.has(domain)) {
    return {
      verified: false,
      error:
        "Temporary or placeholder email domains cannot send messages. Please use a real email address.",
      statusCode: 422,
    };
  }

  const mxRecords = await withTimeout(resolveMx(domain), 4500).catch(
    () => null
  );

  if (!mxRecords || mxRecords.length === 0) {
    return {
      verified: false,
      error: `No active mail server (MX record) found for "${domain}". Please check your email address.`,
      statusCode: 422,
    };
  }

  return {
    verified: true,
    email: normalizedEmail,
    domain,
    mxCount: mxRecords.length,
    statusCode: 200,
  };
}

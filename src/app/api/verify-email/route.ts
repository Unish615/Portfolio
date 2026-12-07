import { resolveMx } from "node:dns/promises";
import { NextResponse } from "next/server";

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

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

function withTimeout<T>(promise: Promise<T>, ms: number): Promise<T> {
  return Promise.race([
    promise,
    new Promise<T>((_, reject) =>
      setTimeout(() => reject(new Error("DNS lookup timed out")), ms)
    ),
  ]);
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      email?: unknown;
    } | null;

    const rawEmail = typeof body?.email === "string" ? body.email.trim() : "";
    const normalizedEmail = rawEmail.toLowerCase();

    if (!normalizedEmail || !EMAIL_REGEX.test(normalizedEmail)) {
      return NextResponse.json(
        {
          verified: false,
          error: "Please enter a valid email format before verifying.",
        },
        { status: 400 }
      );
    }

    const domain = normalizedEmail.split("@")[1];
    if (!domain) {
      return NextResponse.json(
        { verified: false, error: "Invalid email domain." },
        { status: 400 }
      );
    }

    if (DOMAIN_TYPOS[domain]) {
      return NextResponse.json(
        {
          verified: false,
          error: `Did you mean ${normalizedEmail.split("@")[0]}@${DOMAIN_TYPOS[domain]}?`,
        },
        { status: 422 }
      );
    }

    if (DISPOSABLE_DOMAINS.has(domain)) {
      return NextResponse.json(
        {
          verified: false,
          error:
            "Temporary or placeholder email domains cannot send messages. Please use a real email address.",
        },
        { status: 422 }
      );
    }

    const mxRecords = await withTimeout(resolveMx(domain), 4500).catch(
      () => null
    );

    if (!mxRecords || mxRecords.length === 0) {
      return NextResponse.json(
        {
          verified: false,
          error: `No active mail server (MX record) found for "${domain}". Please check your email address.`,
        },
        { status: 422 }
      );
    }

    return NextResponse.json({
      verified: true,
      email: normalizedEmail,
      domain,
      mxCount: mxRecords.length,
    });
  } catch {
    return NextResponse.json(
      {
        verified: false,
        error: "Unable to verify email right now. Please try again.",
      },
      { status: 500 }
    );
  }
}

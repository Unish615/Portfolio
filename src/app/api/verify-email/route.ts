import { NextResponse } from "next/server";
import { verifyEmailAddress } from "@/lib/email-verify";

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      email?: unknown;
    } | null;

    const rawEmail = typeof body?.email === "string" ? body.email : "";
    const result = await verifyEmailAddress(rawEmail);

    return NextResponse.json(
      {
        verified: result.verified,
        email: result.email,
        domain: result.domain,
        mxCount: result.mxCount,
        error: result.error,
      },
      { status: result.statusCode }
    );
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

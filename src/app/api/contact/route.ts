import nodemailer from "nodemailer";
import { NextResponse } from "next/server";
import { verifyEmailAddress } from "@/lib/email-verify";
import { portfolioData } from "@/data/portfolio";
import { formatNepalTime } from "@/lib/utils";

function escapeHtml(text: string): string {
  return text
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function isValidPhone(rawPhone: string): boolean {
  const trimmed = rawPhone.trim();
  if (!/^[+\d\s()-]{7,20}$/.test(trimmed)) return false;
  const digits = trimmed.replace(/\D/g, "").length;
  return digits >= 7 && digits <= 15;
}

export async function POST(request: Request) {
  try {
    const body = (await request.json().catch(() => null)) as {
      name?: unknown;
      phone?: unknown;
      email?: unknown;
      subject?: unknown;
      message?: unknown;
    } | null;

    const name = typeof body?.name === "string" ? body.name.trim() : "";
    const phone = typeof body?.phone === "string" ? body.phone.trim() : "";
    const email = typeof body?.email === "string" ? body.email.trim() : "";
    const subject = typeof body?.subject === "string" ? body.subject.trim() : "";
    const message = typeof body?.message === "string" ? body.message.trim() : "";

    if (name.length < 2) {
      return NextResponse.json(
        { sent: false, error: "Please enter your full name (minimum 2 characters)." },
        { status: 400 }
      );
    }

    if (!isValidPhone(phone)) {
      return NextResponse.json(
        { sent: false, error: "Please enter a valid phone number (7–15 digits)." },
        { status: 400 }
      );
    }

    if (subject.length < 3) {
      return NextResponse.json(
        { sent: false, error: "Subject must be at least 3 characters." },
        { status: 400 }
      );
    }

    if (message.length < 10) {
      return NextResponse.json(
        { sent: false, error: "Message must be at least 10 characters long." },
        { status: 400 }
      );
    }

    // Re-verify sender email server-side before granting send access
    const verification = await verifyEmailAddress(email);
    if (!verification.verified || !verification.email) {
      return NextResponse.json(
        {
          sent: false,
          error:
            verification.error ||
            "Only verified email addresses are permitted to send messages.",
        },
        { status: verification.statusCode }
      );
    }

    const gmailUser = process.env.GMAIL_USER || portfolioData.personal.email;
    const gmailAppPassword = process.env.GMAIL_APP_PASSWORD?.replace(/\s+/g, "");

    if (!gmailAppPassword) {
      return NextResponse.json(
        {
          sent: false,
          useRelay: true,
        },
        { status: 200 }
      );
    }

    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: {
        user: gmailUser,
        pass: gmailAppPassword,
      },
    });

    const recipientEmail = portfolioData.personal.email;
    const nepalTime = formatNepalTime();

    await transporter.sendMail({
      from: `"Portfolio Contact" <${gmailUser}>`,
      to: recipientEmail,
      replyTo: `"${name.replaceAll('"', "")}" <${verification.email}>`,
      subject: `[Portfolio Message] ${subject}`,
      text: [
        `New message from your portfolio`,
        ``,
        `Name: ${name}`,
        `Email: ${verification.email} (Verified MX: ${verification.domain})`,
        `Phone: ${phone}`,
        `Subject: ${subject}`,
        `Submitted (Nepal Time): ${nepalTime}`,
        ``,
        `Message:`,
        message,
      ].join("\n"),
      html: `
        <div style="font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, sans-serif; max-width: 600px; margin: 0 auto; background: #0b0d12; color: #f8fafc; border-radius: 16px; border: 1px solid #27272a; overflow: hidden;">
          <div style="background: linear-gradient(135deg, #7c3aed, #4f46e5); padding: 20px 24px;">
            <h2 style="margin: 0; font-size: 18px; color: #ffffff;">New Portfolio Message</h2>
            <p style="margin: 4px 0 0; font-size: 13px; color: #e0e7ff;">Direct submission from unish-portfolio-five.vercel.app</p>
          </div>
          <div style="padding: 24px;">
            <table style="width: 100%; border-collapse: collapse; font-size: 14px;">
              <tr>
                <td style="padding: 8px 0; color: #a1a1aa; width: 130px;">Name</td>
                <td style="padding: 8px 0; color: #ffffff; font-weight: 600;">${escapeHtml(name)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #a1a1aa;">Email</td>
                <td style="padding: 8px 0; color: #c4b5fd;">${escapeHtml(verification.email)} <span style="color: #34d399; font-size: 12px;">(Verified)</span></td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #a1a1aa;">Phone</td>
                <td style="padding: 8px 0; color: #ffffff;">${escapeHtml(phone)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #a1a1aa;">Subject</td>
                <td style="padding: 8px 0; color: #ffffff; font-weight: 600;">${escapeHtml(subject)}</td>
              </tr>
              <tr>
                <td style="padding: 8px 0; color: #a1a1aa;">Nepal Time</td>
                <td style="padding: 8px 0; color: #34d399; font-family: monospace; font-size: 13px;">${escapeHtml(nepalTime)}</td>
              </tr>
            </table>
            <div style="margin-top: 20px; padding: 16px; background: #12151d; border-radius: 12px; border: 1px solid #27272a;">
              <div style="font-size: 12px; text-transform: uppercase; letter-spacing: 0.05em; color: #a1a1aa; margin-bottom: 8px;">Message</div>
              <div style="white-space: pre-wrap; line-height: 1.6; color: #e4e4e7; font-size: 14px;">${escapeHtml(message)}</div>
            </div>
          </div>
        </div>
      `,
    });

    return NextResponse.json({
      sent: true,
      nepalTime,
      message: `Message sent directly to ${recipientEmail} at ${nepalTime}!`,
    });
  } catch (err) {
    console.error("Failed to send contact email:", err);
    return NextResponse.json(
      {
        sent: false,
        error:
          "Failed to deliver email via Gmail SMTP. Please verify your Gmail App Password configuration.",
      },
      { status: 500 }
    );
  }
}

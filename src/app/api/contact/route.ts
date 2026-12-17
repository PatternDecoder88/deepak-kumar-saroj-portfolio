import { NextRequest, NextResponse } from "next/server";
import { checkRateLimit, getClientKey } from "@/lib/labSecurity";

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

function sanitizeText(raw: unknown, maxLen: number): string {
  if (typeof raw !== "string") return "";
  return raw
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, maxLen);
}

export async function POST(req: NextRequest) {
  const rate = checkRateLimit(getClientKey(req.headers));
  if (!rate.allowed) {
    return NextResponse.json(
      { error: "Too many submissions. Please wait a minute before trying again." },
      { status: 429 }
    );
  }

  let body: {
    name?: unknown;
    email?: unknown;
    subject?: unknown;
    message?: unknown;
    website?: unknown; // honeypot
  };

  try {
    body = (await req.json()) as typeof body;
  } catch {
    return NextResponse.json({ error: "Invalid request payload." }, { status: 400 });
  }

  // Honeypot anti-spam trap (bots fill hidden 'website' field)
  if (typeof body.website === "string" && body.website.trim().length > 0) {
    return NextResponse.json({ ok: true, mode: "VALIDATED_NO_EMAIL_PROVIDER" });
  }

  const name = sanitizeText(body.name, 80);
  const email = sanitizeText(body.email, 120);
  const subject = sanitizeText(body.subject, 120);
  const message = sanitizeText(body.message, 1500);

  const fieldErrors: Record<string, string> = {};
  if (name.length < 2) fieldErrors.name = "Please enter your name (at least 2 characters).";
  if (!EMAIL_RE.test(email)) fieldErrors.email = "Please enter a valid email address.";
  if (message.length < 10) fieldErrors.message = "Please enter a short message (at least 10 characters).";

  if (Object.keys(fieldErrors).length > 0) {
    return NextResponse.json(
      { error: "Please fix the highlighted fields.", fieldErrors },
      { status: 400 }
    );
  }

  // Honest disclosure: no third-party SMTP/Resend API key is configured in this public repo.
  // Never store secrets in frontend code or pretend an email was delivered when no provider is linked.
  return NextResponse.json({
    ok: true,
    mode: "VALIDATED_MAILTO_HANDOFF",
    summary: {
      name,
      email,
      subject: subject || "Portfolio Inquiry",
      messageLength: message.length,
    },
    mailtoUrl: `mailto:deepaksaroj8850@gmail.com?subject=${encodeURIComponent(
      subject || `Portfolio Inquiry from ${name}`
    )}&body=${encodeURIComponent(`From: ${name} (${email})\n\n${message}`)}`,
    notice:
      "Input validated on the server. Because no external email-delivery credential is configured in this deployment, click 'Open in Email App' below to send directly to deepaksaroj8850@gmail.com.",
  });
}

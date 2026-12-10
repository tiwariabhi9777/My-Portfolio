import { NextResponse } from "next/server";
import {
  sanitizeSingleLine,
  validateContactForm,
  type ContactFormInput,
} from "@/lib/validations";

const MAX_BODY_BYTES = 16 * 1024;
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000;
const RATE_LIMIT_MAX_REQUESTS = 5;

const ipHits = new Map<string, { count: number; resetAt: number }>();

function getClientIp(request: Request): string {
  const forwarded = request.headers.get("x-forwarded-for");
  if (forwarded) {
    const firstIp = forwarded.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }
  return request.headers.get("x-real-ip")?.trim() || "unknown";
}

function isRateLimited(ip: string): { limited: boolean; retryAfterSec: number } {
  const now = Date.now();
  const entry = ipHits.get(ip);

  // Opportunistic cleanup to keep memory bounded
  if (ipHits.size > 1000) {
    for (const [key, val] of ipHits.entries()) {
      if (val.resetAt <= now) ipHits.delete(key);
    }
  }

  if (!entry || entry.resetAt <= now) {
    ipHits.set(ip, { count: 1, resetAt: now + RATE_LIMIT_WINDOW_MS });
    return { limited: false, retryAfterSec: 0 };
  }

  if (entry.count >= RATE_LIMIT_MAX_REQUESTS) {
    return {
      limited: true,
      retryAfterSec: Math.max(1, Math.ceil((entry.resetAt - now) / 1000)),
    };
  }

  entry.count += 1;
  return { limited: false, retryAfterSec: 0 };
}

/**
 * Contact Form API Endpoint
 * - Enforces JSON content-type and 16 KB body size limit
 * - Applies per-IP rate limiting (5 requests / 10 min)
 * - Uses honeypot field for basic bot filtering
 * - Sanitizes single-line fields against CRLF header injection
 * - Never exposes secret keys or credentials to the client
 */
export async function POST(request: Request) {
  const contentType = request.headers.get("content-type") || "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return NextResponse.json(
      { ok: false, message: "Content-Type must be application/json." },
      { status: 415 }
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader && Number(contentLengthHeader) > MAX_BODY_BYTES) {
    return NextResponse.json(
      { ok: false, message: "Request payload too large." },
      { status: 413 }
    );
  }

  const clientIp = getClientIp(request);
  const rateCheck = isRateLimited(clientIp);
  if (rateCheck.limited) {
    return NextResponse.json(
      {
        ok: false,
        message: "Too many messages sent. Please try again in a few minutes.",
      },
      {
        status: 429,
        headers: {
          "Retry-After": String(rateCheck.retryAfterSec),
          "Cache-Control": "no-store",
        },
      }
    );
  }

  try {
    const rawBody = await request.text();
    if (Buffer.byteLength(rawBody, "utf8") > MAX_BODY_BYTES) {
      return NextResponse.json(
        { ok: false, message: "Request payload too large." },
        { status: 413 }
      );
    }

    const body = JSON.parse(rawBody) as Partial<ContactFormInput>;

    // Honeypot check: silently accept bot submissions without sending mail
    if (typeof body.website === "string" && body.website.trim().length > 0) {
      return NextResponse.json(
        { ok: true, message: "Thank you! Your message has been received." },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    const input: ContactFormInput = {
      name: sanitizeSingleLine(String(body.name ?? "")),
      email: sanitizeSingleLine(String(body.email ?? "")),
      subject: sanitizeSingleLine(String(body.subject ?? "")),
      message: String(body.message ?? "").replace(/\0/g, "").trim(),
    };

    const validation = validateContactForm(input);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields.",
          errors: validation.errors,
        },
        { status: 400, headers: { "Cache-Control": "no-store" } }
      );
    }

    const resendApiKey = process.env.RESEND_API_KEY;
    const recipient = process.env.CONTACT_EMAIL_TO;
    const sender = process.env.CONTACT_EMAIL_FROM || "onboarding@resend.dev";

    if (resendApiKey && recipient) {
      const resendRes = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${resendApiKey}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: sender,
          to: [recipient],
          reply_to: input.email,
          subject: `[Portfolio Contact] ${input.subject}`,
          text: `Name: ${input.name}\nEmail: ${input.email}\n\n${input.message}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email service returned an error. Please try emailing directly.",
          },
          { status: 502, headers: { "Cache-Control": "no-store" } }
        );
      }

      return NextResponse.json(
        {
          ok: true,
          message: "Thank you! Your message has been delivered.",
        },
        { headers: { "Cache-Control": "no-store" } }
      );
    }

    return NextResponse.json(
      {
        ok: true,
        message:
          "Message validated successfully! Configure RESEND_API_KEY and CONTACT_EMAIL_TO in environment variables to enable live email delivery.",
      },
      { headers: { "Cache-Control": "no-store" } }
    );
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid JSON request payload." },
      { status: 400, headers: { "Cache-Control": "no-store" } }
    );
  }
}

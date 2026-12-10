import { NextResponse } from "next/server";
import { validateContactForm, type ContactFormInput } from "@/lib/validations";

/**
 * Contact Form API Endpoint
 * Validates input server-side and forwards via Resend if RESEND_API_KEY is configured.
 * Never exposes secret keys or credentials to the client.
 */
export async function POST(request: Request) {
  try {
    const body = (await request.json()) as Partial<ContactFormInput>;
    const input: ContactFormInput = {
      name: String(body.name ?? ""),
      email: String(body.email ?? ""),
      subject: String(body.subject ?? ""),
      message: String(body.message ?? ""),
    };

    const validation = validateContactForm(input);
    if (!validation.valid) {
      return NextResponse.json(
        {
          ok: false,
          message: "Please review the highlighted fields.",
          errors: validation.errors,
        },
        { status: 400 }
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
          reply_to: input.email.trim(),
          subject: `[Portfolio Contact] ${input.subject.trim()}`,
          text: `Name: ${input.name.trim()}\nEmail: ${input.email.trim()}\n\n${input.message.trim()}`,
        }),
      });

      if (!resendRes.ok) {
        return NextResponse.json(
          {
            ok: false,
            message:
              "Email service returned an error. Please try emailing directly.",
          },
          { status: 502 }
        );
      }

      return NextResponse.json({
        ok: true,
        message: "Thank you! Your message has been delivered.",
      });
    }

    // Safe development / pre-configuration acknowledgment when email credentials aren't set yet
    return NextResponse.json({
      ok: true,
      message:
        "Message validated successfully! Configure RESEND_API_KEY and CONTACT_EMAIL_TO in .env.local to enable live email delivery.",
    });
  } catch {
    return NextResponse.json(
      { ok: false, message: "Invalid request payload." },
      { status: 400 }
    );
  }
}

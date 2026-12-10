"use client";

import { AlertCircle, CheckCircle2, Loader2, Send } from "lucide-react";
import { useState, type FormEvent } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import {
  validateContactForm,
  type ContactFormInput,
} from "@/lib/validations";

const initialValues: ContactFormInput = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

export function ContactForm() {
  const [form, setForm] = useState<ContactFormInput>(initialValues);
  const [errors, setErrors] = useState<
    Partial<Record<keyof ContactFormInput, string>>
  >({});
  const [status, setStatus] = useState<
    "idle" | "submitting" | "success" | "error"
  >("idle");
  const [serverMessage, setServerMessage] = useState("");

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setServerMessage("");

    const validation = validateContactForm(form);
    if (!validation.valid) {
      setErrors(validation.errors);
      return;
    }

    setErrors({});
    setStatus("submitting");

    try {
      const response = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(form),
      });

      const payload = (await response.json()) as {
        ok?: boolean;
        message?: string;
        errors?: Partial<Record<keyof ContactFormInput, string>>;
      };

      if (!response.ok) {
        if (payload.errors) {
          setErrors(payload.errors);
        }
        setStatus("error");
        setServerMessage(
          payload.message || "Unable to send your message right now."
        );
        return;
      }

      setStatus("success");
      setServerMessage(
        payload.message || "Your message has been received. Thank you!"
      );
      setForm(initialValues);
    } catch {
      setStatus("error");
      setServerMessage(
        "Network error while submitting the form. Please try again."
      );
    }
  };

  return (
    <Card hover={false} className="p-6 sm:p-8">
      <form onSubmit={handleSubmit} noValidate className="space-y-5">
        {/* Honeypot anti-spam field */}
        <div className="hidden" aria-hidden="true">
          <label htmlFor="contact-website">Website</label>
          <input
            id="contact-website"
            name="website"
            type="text"
            tabIndex={-1}
            autoComplete="off"
            value={form.website ?? ""}
            onChange={(e) => setForm({ ...form, website: e.target.value })}
          />
        </div>

        <div className="grid gap-5 sm:grid-cols-2">
          <div>
            <label
              htmlFor="contact-name"
              className="block text-xs font-medium uppercase tracking-wider text-muted-grey"
            >
              Name
            </label>
            <input
              id="contact-name"
              name="name"
              type="text"
              required
              value={form.name}
              onChange={(e) => setForm({ ...form, name: e.target.value })}
              placeholder="Your name"
              className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-white placeholder:text-muted-grey/60 focus:border-electric-green focus:outline-none"
            />
            {errors.name && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.name}</p>
            )}
          </div>

          <div>
            <label
              htmlFor="contact-email"
              className="block text-xs font-medium uppercase tracking-wider text-muted-grey"
            >
              Email
            </label>
            <input
              id="contact-email"
              name="email"
              type="email"
              required
              value={form.email}
              onChange={(e) => setForm({ ...form, email: e.target.value })}
              placeholder="you@example.com"
              className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-white placeholder:text-muted-grey/60 focus:border-electric-green focus:outline-none"
            />
            {errors.email && (
              <p className="mt-1.5 text-xs text-rose-400">{errors.email}</p>
            )}
          </div>
        </div>

        <div>
          <label
            htmlFor="contact-subject"
            className="block text-xs font-medium uppercase tracking-wider text-muted-grey"
          >
            Subject
          </label>
          <input
            id="contact-subject"
            name="subject"
            type="text"
            required
            value={form.subject}
            onChange={(e) => setForm({ ...form, subject: e.target.value })}
            placeholder="Collaboration, internship, or tech discussion"
            className="mt-2 w-full rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-white placeholder:text-muted-grey/60 focus:border-electric-green focus:outline-none"
          />
          {errors.subject && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.subject}</p>
          )}
        </div>

        <div>
          <label
            htmlFor="contact-message"
            className="block text-xs font-medium uppercase tracking-wider text-muted-grey"
          >
            Message
          </label>
          <textarea
            id="contact-message"
            name="message"
            rows={5}
            required
            value={form.message}
            onChange={(e) => setForm({ ...form, message: e.target.value })}
            placeholder="Write your message here..."
            className="mt-2 w-full resize-y rounded-xl border border-white/10 bg-obsidian px-4 py-3 text-sm text-white placeholder:text-muted-grey/60 focus:border-electric-green focus:outline-none"
          />
          {errors.message && (
            <p className="mt-1.5 text-xs text-rose-400">{errors.message}</p>
          )}
        </div>

        {status === "success" && (
          <div
            role="status"
            className="flex items-start gap-2.5 rounded-xl border border-electric-green/35 bg-electric-green/10 p-4 text-sm text-electric-green"
          >
            <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverMessage}</span>
          </div>
        )}

        {status === "error" && (
          <div
            role="alert"
            className="flex items-start gap-2.5 rounded-xl border border-rose-500/35 bg-rose-500/10 p-4 text-sm text-rose-300"
          >
            <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
            <span>{serverMessage}</span>
          </div>
        )}

        <Button
          type="submit"
          variant="primary"
          size="lg"
          disabled={status === "submitting"}
          className="w-full sm:w-auto"
        >
          {status === "submitting" ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              <span>Sending...</span>
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              <span>Send Message</span>
            </>
          )}
        </Button>
      </form>
    </Card>
  );
}

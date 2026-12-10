export interface ContactFormInput {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

export interface ContactValidationResult {
  valid: boolean;
  errors: Partial<Record<keyof ContactFormInput, string>>;
}

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

/**
 * Strips CR, LF, and NUL characters to prevent email header (CRLF) injection.
 */
export function sanitizeSingleLine(value: string): string {
  return value.replace(/[\r\n\0]+/g, " ").trim();
}

export function validateContactForm(
  data: ContactFormInput
): ContactValidationResult {
  const errors: Partial<Record<keyof ContactFormInput, string>> = {};

  const name = sanitizeSingleLine(data.name);
  const email = sanitizeSingleLine(data.email);
  const subject = sanitizeSingleLine(data.subject);
  const message = data.message.replace(/\0/g, "").trim();

  if (name.length < 2) {
    errors.name = "Please enter your name (at least 2 characters).";
  } else if (name.length > 100) {
    errors.name = "Name must be under 100 characters.";
  }

  if (!EMAIL_REGEX.test(email) || email.length > 254) {
    errors.email = "Please enter a valid email address.";
  }

  if (subject.length < 3) {
    errors.subject = "Please provide a short subject (at least 3 characters).";
  } else if (subject.length > 150) {
    errors.subject = "Subject must be under 150 characters.";
  }

  if (message.length < 10) {
    errors.message = "Message should be at least 10 characters long.";
  } else if (message.length > 3000) {
    errors.message = "Message must be under 3000 characters.";
  }

  return {
    valid: Object.keys(errors).length === 0,
    errors,
  };
}

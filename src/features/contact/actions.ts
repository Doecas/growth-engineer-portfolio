"use server";

import { contactSchema } from "@/lib/validation/contact";
import { isEmailConfigured } from "@/lib/env";

export type ContactState = {
  ok: boolean;
  message: string;
  fieldErrors?: Record<string, string[]>;
};

const rateMap = new Map<string, { count: number; reset: number }>();

function rateLimit(key: string, limit = 5, windowMs = 60_000) {
  const now = Date.now();
  const entry = rateMap.get(key);
  if (!entry || entry.reset < now) {
    rateMap.set(key, { count: 1, reset: now + windowMs });
    return true;
  }
  if (entry.count >= limit) return false;
  entry.count += 1;
  return true;
}

export async function submitContact(
  _prev: ContactState,
  formData: FormData,
): Promise<ContactState> {
  const raw = {
    name: String(formData.get("name") ?? ""),
    email: String(formData.get("email") ?? ""),
    inquiryType: String(formData.get("inquiryType") ?? ""),
    subject: String(formData.get("subject") ?? ""),
    message: String(formData.get("message") ?? ""),
    website: String(formData.get("website") ?? ""),
  };

  if (raw.website) {
    return { ok: true, message: "Thanks—your message was received." };
  }

  if (!rateLimit(raw.email.toLowerCase() || "anon")) {
    return {
      ok: false,
      message: "Too many messages. Please wait a minute and try again.",
    };
  }

  const parsed = contactSchema.safeParse(raw);
  if (!parsed.success) {
    return {
      ok: false,
      message: "Please fix the highlighted fields.",
      fieldErrors: parsed.error.flatten().fieldErrors as Record<string, string[]>,
    };
  }

  const payload = parsed.data;

  if (isEmailConfigured()) {
    try {
      const res = await fetch("https://api.resend.com/emails", {
        method: "POST",
        headers: {
          Authorization: `Bearer ${process.env.RESEND_API_KEY}`,
          "Content-Type": "application/json",
        },
        body: JSON.stringify({
          from: "Portfolio Contact <onboarding@resend.dev>",
          to: [process.env.CONTACT_TO_EMAIL],
          reply_to: payload.email,
          subject: `[${payload.inquiryType}] ${payload.subject}`,
          text: `From: ${payload.name} <${payload.email}>\nType: ${payload.inquiryType}\n\n${payload.message}`,
        }),
      });
      if (!res.ok) {
        console.error("Resend error", await res.text());
        return {
          ok: false,
          message: "Email delivery failed. Please email me directly.",
        };
      }
      return { ok: true, message: "Thanks—your message was sent." };
    } catch (error) {
      console.error(error);
      return {
        ok: false,
        message: "Something went wrong sending email. Please try again.",
      };
    }
  }

  console.info("[contact:accepted-without-email-provider]", {
    name: payload.name,
    email: payload.email,
    inquiryType: payload.inquiryType,
    subject: payload.subject,
  });

  return {
    ok: true,
    message:
      "Thanks—your message was received. Email delivery is not configured on this environment yet; I will still follow up via the address you provided when possible, or email dorcasnehema06@gmail.com directly.",
  };
}

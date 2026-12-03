"use client";

import { useActionState } from "react";
import { inquiryTypes } from "@/content/site";
import { submitContact, type ContactState } from "@/features/contact/actions";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";

const initial: ContactState = { ok: false, message: "" };

export function ContactForm() {
  const [state, action, pending] = useActionState(submitContact, initial);

  return (
    <form action={action} className="space-y-5" noValidate>
      <div className="grid gap-5 sm:grid-cols-2">
        <div>
          <Label htmlFor="name">Name</Label>
          <Input id="name" name="name" autoComplete="name" required />
          {state.fieldErrors?.name ? (
            <p className="mt-1 text-xs text-[var(--warn)]">{state.fieldErrors.name[0]}</p>
          ) : null}
        </div>
        <div>
          <Label htmlFor="email">Email</Label>
          <Input id="email" name="email" type="email" autoComplete="email" required />
          {state.fieldErrors?.email ? (
            <p className="mt-1 text-xs text-[var(--warn)]">{state.fieldErrors.email[0]}</p>
          ) : null}
        </div>
      </div>

      <div>
        <Label htmlFor="inquiryType">Inquiry type</Label>
        <select
          id="inquiryType"
          name="inquiryType"
          className="flex h-11 w-full rounded-md border border-[var(--border)] bg-[var(--background)] px-3 text-sm"
          defaultValue="employment"
        >
          {inquiryTypes.map((type) => (
            <option key={type.value} value={type.value}>
              {type.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <Label htmlFor="subject">Subject</Label>
        <Input id="subject" name="subject" required />
        {state.fieldErrors?.subject ? (
          <p className="mt-1 text-xs text-[var(--warn)]">{state.fieldErrors.subject[0]}</p>
        ) : null}
      </div>

      <div>
        <Label htmlFor="message">Message</Label>
        <Textarea id="message" name="message" required />
        {state.fieldErrors?.message ? (
          <p className="mt-1 text-xs text-[var(--warn)]">{state.fieldErrors.message[0]}</p>
        ) : null}
      </div>

      <div className="hidden" aria-hidden>
        <Label htmlFor="website">Website</Label>
        <Input id="website" name="website" tabIndex={-1} autoComplete="off" />
      </div>

      {state.message ? (
        <p
          className={
            state.ok
              ? "rounded-md bg-[var(--accent-soft)] px-3 py-2 text-sm text-[var(--accent)]"
              : "rounded-md bg-[var(--warn-soft)] px-3 py-2 text-sm text-[var(--warn)]"
          }
          role="status"
        >
          {state.message}
        </p>
      ) : null}

      <Button type="submit" disabled={pending}>
        {pending ? "Sending…" : "Send message"}
      </Button>
    </form>
  );
}

"use client";

import { useState } from "react";
import { business } from "@/lib/site";

/**
 * Interim contact form. With no backend wired up yet, submitting opens the
 * visitor's mail client with the message pre-filled and addressed to the
 * business. Swap `handleSubmit` for a Server Action (or a form service such as
 * Formspree / Web3Forms) when the site is ready to send mail itself.
 */
export function ContactForm() {
  const [sent, setSent] = useState(false);

  function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    const name = String(data.get("name") ?? "");
    const phone = String(data.get("phone") ?? "");
    const email = String(data.get("email") ?? "");
    const message = String(data.get("message") ?? "");

    const subject = `Website enquiry from ${name || "a visitor"}`;
    const body = [
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Email: ${email}`,
      "",
      message,
    ].join("\n");

    window.location.href = `mailto:${business.email}?subject=${encodeURIComponent(
      subject,
    )}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-5 sm:grid-cols-2">
        <Field label="Name" name="name" required autoComplete="name" />
        <Field label="Phone" name="phone" type="tel" autoComplete="tel" />
      </div>
      <Field
        label="Email"
        name="email"
        type="email"
        required
        autoComplete="email"
      />
      <div>
        <label
          htmlFor="message"
          className="block text-[0.8125rem] font-semibold tracking-wide text-sea-900"
        >
          Message
        </label>
        <textarea
          id="message"
          name="message"
          rows={5}
          required
          placeholder="Tell us about your fireplace, chimney or pizza oven — and the suburb you're in."
          className="mt-2 w-full rounded-xl border border-sand-300 bg-sand-50 px-4 py-3 text-[0.9375rem] text-ink transition-colors placeholder:text-ink-soft/50 focus:border-sea-400 focus:bg-white focus:outline-none"
        />
      </div>

      <button
        type="submit"
        className="inline-flex w-full items-center justify-center rounded-full bg-ember-500 px-7 py-3.5 text-sm font-semibold text-white shadow-soft transition-all hover:bg-ember-600 hover:shadow-lift sm:w-auto"
      >
        Send Message
      </button>

      <p aria-live="polite" className="min-h-5 text-sm text-ink-soft">
        {sent
          ? `Your email app should now be open with the message ready to send. If nothing happened, email us directly at ${business.email}.`
          : ""}
      </p>
    </form>
  );
}

function Field({
  label,
  name,
  type = "text",
  required = false,
  autoComplete,
}: {
  label: string;
  name: string;
  type?: string;
  required?: boolean;
  autoComplete?: string;
}) {
  return (
    <div>
      <label
        htmlFor={name}
        className="block text-[0.8125rem] font-semibold tracking-wide text-sea-900"
      >
        {label}
        {required ? null : (
          <span className="ml-1.5 font-normal text-ink-soft/70">optional</span>
        )}
      </label>
      <input
        id={name}
        name={name}
        type={type}
        required={required}
        autoComplete={autoComplete}
        className="mt-2 w-full rounded-xl border border-sand-300 bg-sand-50 px-4 py-3 text-[0.9375rem] text-ink transition-colors focus:border-sea-400 focus:bg-white focus:outline-none"
      />
    </div>
  );
}

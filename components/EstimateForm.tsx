"use client";

import { useState } from "react";
import { Field } from "./FormField";
import { proposalCalculator as c } from "@/content/calculator";

/**
 * Estimate email form.
 *
 * Posts the current estimate to /api/inquiry, which emails it to Anastasia and
 * sends the visitor a copy. The visitor's optional note and the estimate are
 * sent as separate fields so the notification email stays readable.
 */
export function EstimateForm({ estimate }: { estimate: string }) {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState<string | null>(null);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setState("sending");
    setError(null);

    const data = Object.fromEntries(new FormData(e.currentTarget));
    const message = String(data.message ?? "").trim();

    try {
      const res = await fetch("/api/inquiry", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          ...data,
          message: message || c.lead.defaultMessage,
        }),
      });
      if (!res.ok) {
        const body = await res.json().catch(() => ({}));
        throw new Error(body.error ?? c.lead.genericError);
      }
      setState("sent");
    } catch (err) {
      setState("error");
      setError(err instanceof Error ? err.message : c.lead.genericError);
    }
  }

  if (state === "sent") {
    return (
      <div role="status" className="py-10 text-center">
        <p className="script text-script-sm text-mauve">{c.lead.success.title}</p>
        <p className="mt-6">{c.lead.success.body}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="mt-10 grid gap-8 md:grid-cols-2">
      <Field name="name" label={c.lead.fields.name} autoComplete="given-name" required />
      <Field
        name="email"
        label={c.lead.fields.email}
        type="email"
        autoComplete="email"
        required
      />
      <Field name="eventDate" label={c.lead.fields.eventDate} type="date" />
      <Field name="venue" label={c.lead.fields.venue} />

      <div className="md:col-span-2">
        <Field name="pinterest" label={c.lead.fields.pinterest} />
      </div>

      <div className="md:col-span-2">
        <Field name="message" label={c.lead.fields.message} as="textarea" />
      </div>

      <input type="hidden" name="estimate" value={estimate} />
      <input type="hidden" name="copy" value="1" />

      {/* Honeypot. Bots fill hidden fields, people do not. */}
      <div aria-hidden className="hidden">
        <label htmlFor="company">Company</label>
        <input id="company" name="company" type="text" tabIndex={-1} autoComplete="off" />
      </div>

      <div className="text-center md:col-span-2">
        <button
          type="submit"
          disabled={state === "sending"}
          className="eyebrow btn w-full border-evergreen bg-evergreen text-linen hover:border-evergreen-tx hover:bg-evergreen-tx disabled:opacity-50 md:w-auto"
        >
          {state === "sending" ? c.lead.submitting : c.lead.submit}
        </button>

        {error && (
          <p role="alert" className="mt-5 text-body-sm text-mauve-tx">
            {error}
          </p>
        )}
      </div>
    </form>
  );
}

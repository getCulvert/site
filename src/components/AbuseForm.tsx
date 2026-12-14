"use client";

import { useState } from "react";

const field = "w-full rounded-lg border border-border bg-white px-4 py-2.5 text-[15px] outline-none focus:border-ink";

export function AbuseForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");

  return (
    <form
      className="mt-8 space-y-5 rounded-2xl border border-border bg-white p-6 md:p-8"
      onSubmit={async (e) => {
        e.preventDefault();
        const form = e.currentTarget;
        const data = Object.fromEntries(new FormData(form));
        setState("sending");
        const res = await fetch("/api/abuse", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }).catch(() => null);
        setState(res?.ok ? "sent" : "error");
        if (res?.ok) form.reset();
      }}
    >
      <div>
        <label htmlFor="url" className="mb-1.5 block text-[14px] font-medium">Tunnel URL</label>
        <input id="url" name="url" type="url" required placeholder="https://example.culvert.app" className={field} />
      </div>
      <div>
        <label htmlFor="category" className="mb-1.5 block text-[14px] font-medium">Category</label>
        <select id="category" name="category" required defaultValue="" className={field}>
          <option value="" disabled>Choose one</option>
          <option>Phishing</option>
          <option>Malware or command-and-control</option>
          <option>Illegal content</option>
          <option>Open proxy or VPN resale</option>
          <option>Spam</option>
          <option>Attack on a third party</option>
          <option>Other</option>
        </select>
      </div>
      <div>
        <label htmlFor="details" className="mb-1.5 block text-[14px] font-medium">Details</label>
        <textarea id="details" name="details" required rows={5} placeholder="What did you see, and when?" className={field} />
      </div>
      <div>
        <label htmlFor="email" className="mb-1.5 block text-[14px] font-medium">Your email</label>
        <input id="email" name="email" type="email" required className={field} />
      </div>
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={state === "sending"}
        className="rounded-full bg-orange px-6 py-3 font-medium text-ink transition-colors hover:bg-orange-hover disabled:opacity-60"
      >
        {state === "sending" ? "Sending…" : "Send report"}
      </button>
      <p role="status" className="text-[14px] text-muted">
        {state === "sent" && "Thanks. We've received your report."}
        {state === "error" && "Something went wrong. Please email abuse@getculvert.com instead."}
      </p>
    </form>
  );
}

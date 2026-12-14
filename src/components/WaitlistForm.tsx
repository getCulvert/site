"use client";

import { useState } from "react";

export function WaitlistForm() {
  const [state, setState] = useState<"idle" | "sending" | "sent" | "error">("idle");
  return (
    <form
      className="flex flex-wrap gap-2"
      onSubmit={async (e) => {
        e.preventDefault();
        const data = Object.fromEntries(new FormData(e.currentTarget));
        setState("sending");
        const res = await fetch("/api/waitlist", {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(data),
        }).catch(() => null);
        setState(res?.ok ? "sent" : "error");
      }}
    >
      <label htmlFor="waitlist" className="sr-only">
        Email address
      </label>
      <input
        id="waitlist"
        name="email"
        type="email"
        required
        disabled={state === "sent"}
        placeholder="you@example.com"
        className="min-w-0 flex-1 rounded-full border border-border bg-white px-4 py-2.5 text-[15px] outline-none focus:border-ink"
      />
      <input type="text" name="website" tabIndex={-1} autoComplete="off" className="hidden" aria-hidden="true" />
      <button
        type="submit"
        disabled={state === "sending" || state === "sent"}
        className="rounded-full bg-ink px-4 py-2.5 text-[15px] font-medium text-paper hover:bg-ink/90 disabled:opacity-70"
      >
        {state === "sending" ? "Joining…" : state === "sent" ? "You're on the list" : "Join waitlist"}
      </button>
      <p role="status" className="w-full text-[13px] text-muted">
        {state === "sent" && "Thanks. We'll email you when Pro launches."}
        {state === "error" && "Something went wrong. Email hello@getculvert.com instead."}
      </p>
    </form>
  );
}

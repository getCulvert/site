// Sends email through Resend's HTTP API. Needs RESEND_API_KEY, and the sending domain verified in Resend.
const FROM = process.env.EMAIL_FROM ?? "Culvert <noreply@getculvert.com>";

export async function sendEmail(opts: { to: string; subject: string; text: string; replyTo?: string }) {
  const key = process.env.RESEND_API_KEY;
  if (!key) throw new Error("RESEND_API_KEY is not set");
  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({ from: FROM, to: [opts.to], subject: opts.subject, text: opts.text, reply_to: opts.replyTo }),
  });
  if (!res.ok) throw new Error(`Resend error ${res.status}: ${await res.text()}`);
}

export const isEmail = (v: unknown): v is string => typeof v === "string" && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v) && v.length <= 254;
export const clip = (v: unknown, n: number) => (typeof v === "string" ? v.trim().slice(0, n) : "");

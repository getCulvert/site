import { clip, isEmail, sendEmail } from "@/lib/email";

const TO = process.env.ABUSE_TO ?? "abuse@getculvert.com";
const CATEGORIES = ["Phishing", "Malware or command-and-control", "Illegal content", "Open proxy or VPN resale", "Spam", "Attack on a third party", "Other"];

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid request" }, { status: 400 });
  if (body.website) return Response.json({ ok: true }); // honeypot: bots fill hidden fields

  const url = clip(body.url, 500);
  const category = clip(body.category, 60);
  const details = clip(body.details, 5000);
  const email = clip(body.email, 254);

  if (!/^https?:\/\//.test(url) || !CATEGORIES.includes(category) || details.length < 5 || !isEmail(email)) {
    return Response.json({ error: "Please fill in every field." }, { status: 400 });
  }

  try {
    await sendEmail({
      to: TO,
      replyTo: email,
      subject: `[Abuse] ${category}: ${url}`,
      text: `Tunnel URL: ${url}\nCategory: ${category}\nReporter: ${email}\n\n${details}`,
    });
    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Could not send" }, { status: 502 });
  }
}

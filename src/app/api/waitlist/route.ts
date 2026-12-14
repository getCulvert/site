import { clip, isEmail, sendEmail } from "@/lib/email";

const TO = process.env.WAITLIST_TO ?? "hello@getculvert.com";

export async function POST(request: Request) {
  const body = await request.json().catch(() => null);
  if (!body) return Response.json({ error: "Invalid request" }, { status: 400 });
  if (body.website) return Response.json({ ok: true }); // honeypot

  const email = clip(body.email, 254);
  if (!isEmail(email)) return Response.json({ error: "Please enter a valid email." }, { status: 400 });

  try {
    await sendEmail({ to: TO, replyTo: email, subject: `Pro waitlist: ${email}`, text: `${email} joined the Pro waitlist.` });
    return Response.json({ ok: true });
  } catch (e) {
    console.error(e);
    return Response.json({ error: "Could not send" }, { status: 502 });
  }
}

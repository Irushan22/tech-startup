import { NextResponse } from "next/server";

/**
 * Contact form delivery via Resend (https://resend.com).
 * Required env vars on the host:
 *   RESEND_API_KEY   – API key
 *   CONTACT_TO_EMAIL – inbox that receives enquiries
 *   CONTACT_FROM_EMAIL – verified sender, e.g. "Skyleys <hello@yourdomain.com>"
 * If they are missing the route answers 503 and the form falls back to the visitor's mail app.
 */
export const runtime = "nodejs";

const clean = (v: unknown, max: number) =>
  typeof v === "string" ? v.trim().slice(0, max) : "";
const esc = (s: string) =>
  s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Invalid request" }, { status: 400 });
  }

  // Honeypot: real visitors never fill this hidden field.
  if (clean(body.website, 200)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const email = clean(body.email, 200);
  const company = clean(body.company, 160);
  const message = clean(body.message, 5000);

  if (!name || !message || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    return NextResponse.json({ error: "Please complete all required fields." }, { status: 400 });
  }

  const key = process.env.RESEND_API_KEY;
  const to = process.env.CONTACT_TO_EMAIL;
  const from = process.env.CONTACT_FROM_EMAIL;
  if (!key || !to || !from) {
    return NextResponse.json({ error: "Email delivery is not configured" }, { status: 503 });
  }

  const res = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: { Authorization: `Bearer ${key}`, "Content-Type": "application/json" },
    body: JSON.stringify({
      from,
      to: [to],
      reply_to: email,
      subject: `New enquiry from ${name}`.replace(/[\r\n]+/g, " "),
      text: `Name: ${name}\nEmail: ${email}\n${company ? `Company: ${company}\n` : ""}\n${message}`,
      html: `<p><b>Name:</b> ${esc(name)}<br><b>Email:</b> ${esc(email)}${
        company ? `<br><b>Company:</b> ${esc(company)}` : ""
      }</p><p style="white-space:pre-wrap">${esc(message)}</p>`,
    }),
  });

  if (!res.ok) {
    return NextResponse.json({ error: "Could not send message" }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

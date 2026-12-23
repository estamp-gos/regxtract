import { NextResponse } from "next/server";
import nodemailer from "nodemailer";

/**
 * Order-entry email notification.
 *
 * Sends the modal form (REG, vehicle model, model year, customer email)
 * to NOTIFY_EMAIL_TO via Gmail SMTP. Credentials come only from env vars:
 *   GMAIL_USER, GMAIL_APP_PASSWORD, NOTIFY_EMAIL_TO
 * Set them in Vercel (Settings -> Environment Variables). Never hardcode
 * secret values here — this repository is public.
 */

export const runtime = "nodejs";

type OrderPayload = {
  reg?: unknown;
  model?: unknown;
  year?: unknown;
  email?: unknown;
  agreed?: unknown;
};

function clean(value: unknown, maxLength: number) {
  return typeof value === "string" ? value.trim().slice(0, maxLength) : "";
}

export async function POST(request: Request) {
  let payload: OrderPayload;
  try {
    payload = (await request.json()) as OrderPayload;
  } catch {
    return NextResponse.json({ error: "Invalid request." }, { status: 400 });
  }

  const reg = clean(payload.reg, 12).toUpperCase().replace(/[^A-Z0-9 ]/g, "");
  const model = clean(payload.model, 120);
  const year = clean(payload.year, 4);
  const email = clean(payload.email, 200);
  const agreed = payload.agreed === true;

  const yearNumber = Number(year);
  const currentYear = new Date().getFullYear();
  if (
    !reg ||
    !model ||
    !/^\d{4}$/.test(year) ||
    yearNumber < 1900 ||
    yearNumber > currentYear + 1 ||
    !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
    !agreed
  ) {
    return NextResponse.json(
      { error: "Please complete all fields and accept the non-refundable policy." },
      { status: 400 },
    );
  }

  const gmailUser = process.env.GMAIL_USER;
  const gmailAppPassword = process.env.GMAIL_APP_PASSWORD;
  const notifyEmailTo = process.env.NOTIFY_EMAIL_TO;

  if (!gmailUser || !gmailAppPassword || !notifyEmailTo) {
    console.error("Order email not configured: missing GMAIL_USER / GMAIL_APP_PASSWORD / NOTIFY_EMAIL_TO");
    return NextResponse.json(
      { error: "Email notification is not configured yet. Please try again later." },
      { status: 503 },
    );
  }

  const submittedAt = new Date().toLocaleString("en-GB", { timeZone: "Europe/London" });
  const lines = [
    "New RegXtract order entry",
    "",
    `Registration Number: ${reg}`,
    `Vehicle Model: ${model}`,
    `Model Year: ${year}`,
    `Customer Email: ${email}`,
    `Non-refundable policy accepted: Yes`,
    `Submitted: ${submittedAt} (UK time)`,
    "",
    "Customer is being redirected to Freemius checkout to pay.",
  ];

  try {
    const transporter = nodemailer.createTransport({
      host: "smtp.gmail.com",
      port: 465,
      secure: true,
      auth: { user: gmailUser, pass: gmailAppPassword },
    });

    await transporter.sendMail({
      from: `"RegXtract Orders" <${gmailUser}>`,
      to: notifyEmailTo,
      replyTo: email,
      subject: `New RegXtract order — ${reg} (${model}, ${year})`,
      text: lines.join("\n"),
    });
  } catch (error) {
    console.error("Order email failed:", error instanceof Error ? error.message : error);
    return NextResponse.json(
      { error: "We could not submit your details. Please try again." },
      { status: 502 },
    );
  }

  return NextResponse.json({ ok: true });
}

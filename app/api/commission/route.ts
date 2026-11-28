import { NextResponse } from "next/server";

import { contact, site, vars } from "@/lib/site";

export const runtime = "nodejs";

const MAX_FILE_BYTES = 1_000_000;
const MAX_FILES = 3;

const PRODUCTS: Record<string, string> = {
  "ref-sheet": "Ref sheet",
  icon: "Icon",
  stickers: "Sticker pack",
  bundle: "First fursona bundle",
};

function text(form: FormData, name: string, max: number) {
  const value = form.get(name);
  if (typeof value !== "string") return "";
  return value.replace(/\u0000/g, "").trim().slice(0, max);
}

function oneLine(value: string) {
  return value.replace(/[\r\n]+/g, " ").slice(0, 120);
}

function isEmail(value: string) {
  return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value);
}

async function humanRequest(token: string, secret: string) {
  const response = await fetch("https://www.google.com/recaptcha/api/siteverify", {
    method: "POST",
    headers: { "Content-Type": "application/x-www-form-urlencoded" },
    body: new URLSearchParams({ secret, response: token }),
  });
  if (!response.ok) return false;
  const result = (await response.json()) as {
    success?: boolean;
    score?: number;
    action?: string;
  };
  return result.success === true && result.action === "commission" && (result.score ?? 0) >= 0.5;
}

function plain(value: string) {
  return value.replace(/[\[\]]/g, "");
}

async function sendEmail(key: string, payload: Record<string, unknown>) {
  const response = await fetch("https://api.resend.com/emails", {
    method: "POST",
    headers: {
      Authorization: `Bearer ${key}`,
      "Content-Type": "application/json",
    },
    body: JSON.stringify(payload),
  });
  return response.ok;
}

export async function POST(request: Request) {
  const key = process.env.RESEND_API_KEY;
  const captchaSecret = process.env.RECAPTCHA_SECRET_KEY;
  const from = process.env.RESEND_FROM_EMAIL || `Refpaw <${contact.email}>`;
  const to = process.env.RESEND_TO_EMAIL || contact.email;

  if (!key) {
    return NextResponse.json(
      { error: `Email is not configured yet. Write to ${contact.email} instead.` },
      { status: 503 },
    );
  }

  if (!captchaSecret) {
    return NextResponse.json(
      { error: `The form is not ready yet. Email ${contact.email} instead.` },
      { status: 503 },
    );
  }

  let form: FormData;
  try {
    form = await request.formData();
  } catch {
    return NextResponse.json({ error: "That request could not be read." }, { status: 400 });
  }

  const product = text(form, "product", 40);
  const artist = text(form, "artist", 80);
  const character = text(form, "character", 200);
  const describe = text(form, "describe", 5000);
  const avoid = text(form, "avoid", 2000);
  const name = text(form, "name", 200);
  const email = text(form, "email", 200);
  const chat = text(form, "chat", 200);
  const source = text(form, "source", 80);
  if (text(form, "company", 200)) {
    return NextResponse.json({ ok: true });
  }

  const agreed = form.get("agree") === "on";
  const knownArtist = artist === "" || site.artists.some((item) => item.slug === artist);

  if (!PRODUCTS[product] || !character || !describe || !name || !isEmail(email) || !agreed || !knownArtist) {
    return NextResponse.json(
      { error: "Check the required fields and try again." },
      { status: 400 },
    );
  }

  const files = form
    .getAll("refs")
    .filter((item): item is File => item instanceof File && item.size > 0);

  const captchaToken = text(form, "recaptchaToken", 5000);
  if (!captchaToken || !(await humanRequest(captchaToken, captchaSecret))) {
    return NextResponse.json(
      { error: "Could not confirm this request. Please try again." },
      { status: 400 },
    );
  }

  if (files.length > MAX_FILES) {
    return NextResponse.json({ error: "Attach up to 3 reference images." }, { status: 400 });
  }

  for (const file of files) {
    if (!file.type.startsWith("image/")) {
      return NextResponse.json({ error: "Reference files must be images." }, { status: 400 });
    }
    if (file.size > MAX_FILE_BYTES) {
      return NextResponse.json(
        { error: "Each reference image must be under 1 MB so it can be emailed." },
        { status: 400 },
      );
    }
  }

  const artistName =
    site.artists.find((item) => item.slug === artist)?.name ?? "No preference";

  const attachments = await Promise.all(
    files.map(async (file) => ({
      filename: file.name.replace(/[^\w.\- ]+/g, "").slice(0, 80) || "reference",
      content: Buffer.from(await file.arrayBuffer()).toString("base64"),
    })),
  );

  const message = [
    `Product: ${PRODUCTS[product]}`,
    `Artist: ${artistName}`,
    `Character: ${character}`,
    `Name: ${name}`,
    `Email: ${email}`,
    `Chat: ${chat || "None"}`,
    `Source: ${source || "Not specified"}`,
    "",
    "Description:",
    describe,
    "",
    "Avoid:",
    avoid || "None",
  ].join("\n");

  const delivered = await sendEmail(key, {
    from,
    to: [to],
    reply_to: email,
    subject: `Commission request: ${oneLine(character)}`,
    text: message,
    attachments: attachments.length > 0 ? attachments : undefined,
  });

  if (!delivered) {
    return NextResponse.json(
      { error: `The request could not be sent. Email ${contact.email} instead.` },
      { status: 502 },
    );
  }

  const confirmation = [
    `Hi ${oneLine(name)},`,
    "",
    "We got your commission request.",
    "",
    `Product: ${PRODUCTS[product]}`,
    `Character: ${oneLine(character)}`,
    `Artist: ${artistName}`,
    "",
    `Your artist will reply to this email within ${plain(vars.reply_time)} with a quote and a delivery date. Nothing is charged yet.`,
    "",
    "Refpaw",
    contact.email,
  ].join("\n");

  await sendEmail(key, {
    from,
    to: [email],
    reply_to: to,
    subject: "We got your Refpaw commission request",
    text: confirmation,
  });

  return NextResponse.json({ ok: true });
}

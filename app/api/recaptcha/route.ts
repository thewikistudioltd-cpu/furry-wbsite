import { NextResponse } from "next/server";

export const dynamic = "force-dynamic";

export function GET() {
  return NextResponse.json({
    siteKey: process.env.RECAPTCHA_SITE_KEY ?? "",
  });
}

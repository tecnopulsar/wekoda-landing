import { NextResponse } from "next/server";

const EVENTS = new Set(["tizen-copy", "android-copy", "android-download"]);

export async function POST(request: Request) {
  let event = "";
  try {
    const body = (await request.json()) as { event?: unknown };
    event = typeof body.event === "string" ? body.event : "";
  } catch {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  if (!EVENTS.has(event)) {
    return NextResponse.json({ ok: false }, { status: 400 });
  }
  try {
    await fetch(`https://cms.wekoda.lat/count/${event}`, { cache: "no-store" });
  } catch {
    return NextResponse.json({ ok: false }, { status: 502 });
  }
  return NextResponse.json({ ok: true });
}

import { recordEvent } from "@/lib/store";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  await recordEvent({
    releaseId: body.releaseId,
    type: body.type,
    label: body.label || body.type,
    metadata: body.metadata,
  });
  return NextResponse.json({ ok: true });
}

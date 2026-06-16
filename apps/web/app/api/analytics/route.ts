import { recordEvent } from "@/lib/store";
import { NextResponse } from "next/server";

export async function POST(request: Request) {
  const body = await request.json();
  await recordEvent({
    releaseId: body.releaseId,
    artistId: body.artistId,
    sourceType: body.sourceType,
    sourceId: body.sourceId,
    type: body.type,
    label: body.label || body.type,
    metadata: body.metadata,
  });
  return NextResponse.json({ ok: true });
}

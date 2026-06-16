import { publishAudioTrackToSite, unpublishAudioTrackFromSite } from "@/lib/store";
import { NextResponse } from "next/server";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  try {
    const placement = body.publish === false
      ? await unpublishAudioTrackFromSite(id)
      : await publishAudioTrackToSite(id, body);
    return NextResponse.json(placement || { ok: true });
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Publishing needs attention." },
      { status: 400 },
    );
  }
}

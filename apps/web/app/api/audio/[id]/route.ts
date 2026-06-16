import { updateAudioTrack } from "@/lib/store";
import { NextResponse } from "next/server";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json();
  try {
    const track = await updateAudioTrack(id, body);
    return NextResponse.json(track);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Audio metadata update failed." },
      { status: 400 },
    );
  }
}

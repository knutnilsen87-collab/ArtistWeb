import { createReleaseFromAudioTrack } from "@/lib/store";
import { NextResponse } from "next/server";

export async function POST(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  try {
    const release = await createReleaseFromAudioTrack(id);
    return NextResponse.json(release);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Release creation needs a confirmed title." },
      { status: 400 },
    );
  }
}

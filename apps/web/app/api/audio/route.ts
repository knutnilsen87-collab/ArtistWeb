import { readData, saveAudioToLibrary } from "@/lib/store";
import { NextResponse } from "next/server";

export async function GET() {
  const data = await readData();
  return NextResponse.json({
    audioAssets: data.audioAssets,
    audioTracks: data.audioTracks,
    websitePlacements: data.websitePlacements,
  });
}

export async function POST(request: Request) {
  const form = await request.formData();
  const file = form.get("file");
  if (!(file instanceof File)) {
    return NextResponse.json({ error: "Upload requires an MP3 or WAV audio file." }, { status: 400 });
  }
  try {
    const result = await saveAudioToLibrary(file);
    return NextResponse.json(result);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed. Try another file." },
      { status: 400 },
    );
  }
}

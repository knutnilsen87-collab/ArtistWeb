import { saveAudioToLibrary, saveUpload } from "@/lib/store";
import { NextResponse } from "next/server";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const form = await request.formData();
  const kind = form.get("kind");
  const file = form.get("file");
  if ((kind !== "audio" && kind !== "cover") || !(file instanceof File)) {
    return NextResponse.json({ error: "Upload requires a cover or audio file." }, { status: 400 });
  }
  try {
    if (kind === "audio") {
      const result = await saveAudioToLibrary(file);
      return NextResponse.json(result);
    }
    const asset = await saveUpload(id, file, kind);
    return NextResponse.json(asset);
  } catch (error) {
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Upload failed. Try another file." },
      { status: 400 },
    );
  }
}

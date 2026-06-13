import { generateCaptions } from "@/lib/store";
import type { CaptionMode } from "@aww/domain";
import { NextResponse } from "next/server";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json().catch(() => ({}));
  const mode = (body.mode || "balanced") as CaptionMode;
  if (!["safe", "balanced", "aggressive"].includes(mode)) {
    return NextResponse.json({ error: "Unsupported caption mode." }, { status: 400 });
  }
  const captions = await generateCaptions(id, mode);
  return NextResponse.json(captions);
}

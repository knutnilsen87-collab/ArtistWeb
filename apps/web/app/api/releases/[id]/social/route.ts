import { updateSocialPost } from "@/lib/store";
import type { SocialPlatform } from "@aww/domain";
import { NextResponse } from "next/server";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json();
  const platform = body.platform as SocialPlatform;
  if (!["instagram", "tiktok", "facebook", "youtube"].includes(platform)) {
    return NextResponse.json({ error: "Unsupported platform." }, { status: 400 });
  }
  const post = await updateSocialPost(id, platform, body);
  return NextResponse.json(post);
}

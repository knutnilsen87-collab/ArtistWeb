import { publishRelease } from "@/lib/store";
import { NextResponse } from "next/server";

export async function POST(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json();
  const release = await publishRelease(id, Boolean(body.publish));
  return NextResponse.json(release);
}

import { updateRelease } from "@/lib/store";
import { NextResponse } from "next/server";

export async function PATCH(request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const body = await request.json();
  const release = await updateRelease(id, body);
  return NextResponse.json(release);
}

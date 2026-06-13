import { createRelease, readData } from "@/lib/store";
import { NextResponse } from "next/server";

export async function GET() {
  return NextResponse.json(await readData());
}

export async function POST(request: Request) {
  const body = await request.json().catch(() => ({}));
  const release = await createRelease(body);
  return NextResponse.json(release);
}

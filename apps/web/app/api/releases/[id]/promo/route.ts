import { generatePromoAssets, getReleaseBundle, recordEvent } from "@/lib/store";
import { promises as fs } from "node:fs";
import path from "node:path";
import { NextResponse } from "next/server";

export async function POST(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const assets = await generatePromoAssets(id);
  return NextResponse.json(assets);
}

export async function GET(_request: Request, context: { params: Promise<{ id: string }> }) {
  const { id } = await context.params;
  const bundle = await getReleaseBundle(id);
  if (!bundle) return NextResponse.json({ error: "Release not found" }, { status: 404 });

  const files: ZipFile[] = [];
  for (const asset of bundle.promoAssets) {
    const localPath = path.join(process.cwd(), "public", asset.url.replace(/^\//, ""));
    const data = await fs.readFile(localPath);
    files.push({ name: `${bundle.release.slug}-${asset.format.replace(":", "x")}.svg`, data });
  }
  files.push({
    name: "README.txt",
    data: Buffer.from(
      `Echo Groove promo pack\nRelease: ${bundle.release.title}\nGenerated assets: ${bundle.promoAssets.length}\nManual social fallback: copy captions from Launch OS and upload these assets to each platform.\n`,
      "utf8",
    ),
  });

  await recordEvent({ releaseId: id, type: "promo_download", label: "Promo ZIP download" });
  return new NextResponse(createZip(files), {
    headers: {
      "content-type": "application/zip",
      "content-disposition": `attachment; filename="${bundle.release.slug}-promo-pack.zip"`,
    },
  });
}

type ZipFile = {
  name: string;
  data: Buffer;
};

function createZip(files: ZipFile[]) {
  const localParts: Buffer[] = [];
  const centralParts: Buffer[] = [];
  let offset = 0;

  for (const file of files) {
    const name = Buffer.from(file.name, "utf8");
    const crc = crc32(file.data);
    const local = Buffer.alloc(30);
    local.writeUInt32LE(0x04034b50, 0);
    local.writeUInt16LE(20, 4);
    local.writeUInt16LE(0, 6);
    local.writeUInt16LE(0, 8);
    local.writeUInt16LE(0, 10);
    local.writeUInt16LE(0, 12);
    local.writeUInt32LE(crc, 14);
    local.writeUInt32LE(file.data.length, 18);
    local.writeUInt32LE(file.data.length, 22);
    local.writeUInt16LE(name.length, 26);
    local.writeUInt16LE(0, 28);
    localParts.push(local, name, file.data);

    const central = Buffer.alloc(46);
    central.writeUInt32LE(0x02014b50, 0);
    central.writeUInt16LE(20, 4);
    central.writeUInt16LE(20, 6);
    central.writeUInt16LE(0, 8);
    central.writeUInt16LE(0, 10);
    central.writeUInt16LE(0, 12);
    central.writeUInt16LE(0, 14);
    central.writeUInt32LE(crc, 16);
    central.writeUInt32LE(file.data.length, 20);
    central.writeUInt32LE(file.data.length, 24);
    central.writeUInt16LE(name.length, 28);
    central.writeUInt16LE(0, 30);
    central.writeUInt16LE(0, 32);
    central.writeUInt16LE(0, 34);
    central.writeUInt16LE(0, 36);
    central.writeUInt32LE(0, 38);
    central.writeUInt32LE(offset, 42);
    centralParts.push(central, name);

    offset += local.length + name.length + file.data.length;
  }

  const centralSize = centralParts.reduce((sum, part) => sum + part.length, 0);
  const end = Buffer.alloc(22);
  end.writeUInt32LE(0x06054b50, 0);
  end.writeUInt16LE(0, 4);
  end.writeUInt16LE(0, 6);
  end.writeUInt16LE(files.length, 8);
  end.writeUInt16LE(files.length, 10);
  end.writeUInt32LE(centralSize, 12);
  end.writeUInt32LE(offset, 16);
  end.writeUInt16LE(0, 20);

  return Buffer.concat([...localParts, ...centralParts, end]);
}

function crc32(buffer: Buffer) {
  let crc = 0xffffffff;
  for (const byte of buffer) {
    crc ^= byte;
    for (let bit = 0; bit < 8; bit += 1) {
      crc = crc & 1 ? (crc >>> 1) ^ 0xedb88320 : crc >>> 1;
    }
  }
  return (crc ^ 0xffffffff) >>> 0;
}

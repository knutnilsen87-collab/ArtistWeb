import { mkdir, rm } from "node:fs/promises";
import path from "node:path";

const dataDir = path.join(process.cwd(), "apps", "web", "data");
const dataFile = path.join(dataDir, "data.json");

await mkdir(dataDir, { recursive: true });
await rm(dataFile, { force: true });
console.log("Seed reset complete. The web app will recreate Echo Groove seed data on next read.");

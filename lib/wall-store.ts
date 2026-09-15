import { promises as fs } from "fs";
import path from "path";
import { seedMarks, type WallMark } from "@/lib/wall";

const BLOB_PATH = "wall-marks.json";
const LOCAL_PATH = path.join(process.cwd(), "data", "wall.local.json");
const TMP_PATH = "/tmp/elorm-wall.json";

let writeLock: Promise<void> = Promise.resolve();

function withLock<T>(fn: () => Promise<T>): Promise<T> {
  const run = writeLock.then(fn, fn);
  writeLock = run.then(
    () => undefined,
    () => undefined
  );
  return run;
}

function isMark(value: unknown): value is WallMark {
  if (!value || typeof value !== "object") return false;
  const mark = value as WallMark;
  return (
    typeof mark.id === "string" &&
    typeof mark.name === "string" &&
    typeof mark.note === "string" &&
    typeof mark.x === "number" &&
    typeof mark.y === "number"
  );
}

async function parseMarks(raw: string): Promise<WallMark[]> {
  try {
    const data = JSON.parse(raw);
    if (!Array.isArray(data)) return [];
    return data.filter(isMark).filter((mark) => !mark.seed);
  } catch {
    return [];
  }
}

async function readBlobMarks(): Promise<WallMark[] | null> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return null;
  try {
    const { list } = await import("@vercel/blob");
    const { blobs } = await list({ prefix: BLOB_PATH, limit: 8 });
    const blob =
      blobs.find((item) => item.pathname === BLOB_PATH) ?? blobs[0];
    if (!blob) return [];
    const res = await fetch(`${blob.url}?v=${Date.now()}`, { cache: "no-store" });
    if (!res.ok) return [];
    return parseMarks(await res.text());
  } catch (error) {
    console.error("wall blob read failed", error);
    return [];
  }
}

async function writeBlobMarks(marks: WallMark[]): Promise<boolean> {
  if (!process.env.BLOB_READ_WRITE_TOKEN) return false;
  try {
    const { put } = await import("@vercel/blob");
    await put(BLOB_PATH, JSON.stringify(marks), {
      access: "public",
      addRandomSuffix: false,
      allowOverwrite: true,
      contentType: "application/json",
      cacheControlMaxAge: 0,
    });
    return true;
  } catch (error) {
    console.error("wall blob write failed", error);
    return false;
  }
}

async function readFileMarks(): Promise<WallMark[]> {
  for (const file of [LOCAL_PATH, TMP_PATH]) {
    try {
      return await parseMarks(await fs.readFile(file, "utf8"));
    } catch {
      continue;
    }
  }
  return [];
}

async function writeFileMarks(marks: WallMark[]): Promise<void> {
  const json = JSON.stringify(marks, null, 2);
  try {
    await fs.mkdir(path.dirname(LOCAL_PATH), { recursive: true });
    await fs.writeFile(LOCAL_PATH, json, "utf8");
  } catch {
    await fs.writeFile(TMP_PATH, json, "utf8");
  }
}

export async function getVisitorMarks(): Promise<WallMark[]> {
  const fromBlob = await readBlobMarks();
  if (fromBlob) return fromBlob;
  return readFileMarks();
}

function mergeWallMarks(visitors: WallMark[]): WallMark[] {
  const seen = new Set(seedMarks.map((mark) => mark.id));
  const unique = visitors.filter((mark) => {
    if (seen.has(mark.id)) return false;
    seen.add(mark.id);
    return true;
  });
  return [...seedMarks, ...unique].sort((a, b) => a.createdAt - b.createdAt);
}

export async function getWallMarks(): Promise<WallMark[]> {
  const visitors = await getVisitorMarks();
  return mergeWallMarks(visitors);
}

export async function addWallMark(mark: WallMark): Promise<WallMark[]> {
  return withLock(async () => {
    const visitors = await getVisitorMarks();
    const next = [...visitors, mark];
    const saved = await writeBlobMarks(next);
    if (!saved) await writeFileMarks(next);
    // Return from memory — blob CDN can lag behind a fresh write.
    return mergeWallMarks(next);
  });
}

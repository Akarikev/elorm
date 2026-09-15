import { NextRequest, NextResponse } from "next/server";
import {
  WALL_MAX_MARKS,
  NAME_MAX,
  NOTE_MAX,
  cleanWallText,
  isWallHand,
  isWallInk,
  isWallStamp,
  markSizeForNote,
  placeMark,
  wallTextError,
  type WallHand,
  type WallInkId,
  type WallStamp,
} from "@/lib/wall";
import { addWallMark, getVisitorMarks, getWallMarks } from "@/lib/wall-store";

const RATE_WINDOW_MS = 30 * 60 * 1000;
const RATE_MAX = 4;
const hits = new Map<string, number[]>();

function clientKey(request: NextRequest) {
  const forwarded = request.headers.get("x-forwarded-for");
  return forwarded?.split(",")[0]?.trim() || "local";
}

function rateLimited(key: string) {
  const now = Date.now();
  const recent = (hits.get(key) ?? []).filter((t) => now - t < RATE_WINDOW_MS);
  if (recent.length >= RATE_MAX) {
    hits.set(key, recent);
    return true;
  }
  recent.push(now);
  hits.set(key, recent);
  return false;
}

export async function GET() {
  const marks = await getWallMarks();
  return NextResponse.json(
    { marks },
    {
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

export async function POST(request: NextRequest) {
  if (rateLimited(clientKey(request))) {
    return NextResponse.json(
      { error: "slow down a little — the plaster needs to dry" },
      { status: 429 }
    );
  }

  let body: Record<string, unknown>;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json({ error: "that didn't stick" }, { status: 400 });
  }

  if (typeof body.website === "string" && body.website.length > 0) {
    return NextResponse.json({ marks: await getWallMarks() });
  }

  const name = cleanWallText(body.name, NAME_MAX);
  const note = cleanWallText(body.note, NOTE_MAX);
  const stamp: WallStamp = isWallStamp(String(body.stamp ?? "none"))
    ? (body.stamp as WallStamp)
    : "none";
  const error = wallTextError(name, note, stamp);
  if (error) {
    return NextResponse.json({ error }, { status: 400 });
  }

  const visitors = await getVisitorMarks();
  if (visitors.length >= WALL_MAX_MARKS) {
    return NextResponse.json(
      { error: "the wall is full for now" },
      { status: 403 }
    );
  }

  const duplicate = visitors.some(
    (mark) =>
      mark.name.toLowerCase() === name.toLowerCase() &&
      mark.note.toLowerCase() === note.toLowerCase() &&
      Date.now() - mark.createdAt < 24 * 60 * 60 * 1000
  );
  if (duplicate) {
    return NextResponse.json(
      { error: "that mark is already on the wall" },
      { status: 409 }
    );
  }

  const ink: WallInkId = isWallInk(String(body.ink ?? ""))
    ? (body.ink as WallInkId)
    : "charcoal";
  const hand: WallHand = isWallHand(String(body.hand ?? ""))
    ? (body.hand as WallHand)
    : "caveat";

  const preferred =
    typeof body.x === "number" &&
    typeof body.y === "number" &&
    Number.isFinite(body.x) &&
    Number.isFinite(body.y)
      ? { x: body.x, y: body.y }
      : undefined;

  const all = await getWallMarks();
  const placed = placeMark(all, preferred);

  const mark = {
    id: crypto.randomUUID(),
    name,
    note,
    ink,
    hand,
    stamp,
    x: placed.x,
    y: placed.y,
    rotate: placed.rotate,
    size: markSizeForNote(note),
    createdAt: Date.now(),
  };

  const marks = await addWallMark(mark);
  return NextResponse.json(
    { mark, marks },
    {
      status: 201,
      headers: {
        "Cache-Control": "no-store, max-age=0",
      },
    }
  );
}

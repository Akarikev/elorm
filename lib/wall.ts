export const WALL_HANDS = [
  "caveat",
  "gochi",
  "reenie",
  "patrick",
  "grace",
] as const;

export type WallHand = (typeof WALL_HANDS)[number];

export const WALL_INKS = [
  { id: "charcoal", hex: "#3a3530" },
  { id: "rose", hex: "#b5746a" },
  { id: "sage", hex: "#5f7354" },
  { id: "slate", hex: "#4f6274" },
  { id: "terracotta", hex: "#c45c3a" },
  { id: "plum", hex: "#7a5368" },
] as const;

export type WallInkId = (typeof WALL_INKS)[number]["id"];

export const WALL_STAMPS = [
  "none",
  "spray",
  "bottle",
  "star",
  "burst",
] as const;

export type WallStamp = (typeof WALL_STAMPS)[number];

export type WallMark = {
  id: string;
  name: string;
  note: string;
  ink: WallInkId;
  hand: WallHand;
  stamp?: WallStamp;
  x: number;
  y: number;
  rotate: number;
  size: number;
  createdAt: number;
  seed?: boolean;
};

export type WallDoodleMark = {
  id: string;
  stamp: Exclude<WallStamp, "none">;
  ink: WallInkId;
  x: number;
  y: number;
  rotate: number;
  size: number;
};

export const NAME_MAX = 28;
export const NOTE_MAX = 90;
export const WALL_MAX_MARKS = 400;

const URL_RE = /(https?:\/\/|www\.|t\.co\/|bit\.ly)/i;

export const seedMarks: WallMark[] = [
  {
    id: "seed-akwaaba",
    name: "elorm",
    note: "akwaaba",
    ink: "terracotta",
    hand: "grace",
    stamp: "star",
    x: 11,
    y: 16,
    rotate: -8,
    size: 1.55,
    createdAt: Date.UTC(2026, 8, 10, 10, 0, 0),
    seed: true,
  },
  {
    id: "seed-code",
    name: "elorm",
    note: "it feels good when the code works",
    ink: "sage",
    hand: "caveat",
    stamp: "spray",
    x: 58,
    y: 14,
    rotate: 5,
    size: 1.12,
    createdAt: Date.UTC(2026, 8, 11, 16, 20, 0),
    seed: true,
  },
  {
    id: "seed-plaster",
    name: "the wall",
    note: "the plaster remembers.",
    ink: "rose",
    hand: "reenie",
    stamp: "none",
    x: 46,
    y: 78,
    rotate: 3,
    size: 1.22,
    createdAt: Date.UTC(2026, 8, 14, 12, 12, 0),
    seed: true,
  },
];

export const wallDoodles: WallDoodleMark[] = [
  {
    id: "doodle-spray",
    stamp: "spray",
    ink: "terracotta",
    x: 82,
    y: 16,
    rotate: 14,
    size: 1.15,
  },
  {
    id: "doodle-bottle",
    stamp: "bottle",
    ink: "sage",
    x: 7,
    y: 44,
    rotate: -11,
    size: 1.2,
  },
  {
    id: "doodle-burst",
    stamp: "burst",
    ink: "plum",
    x: 86,
    y: 72,
    rotate: 8,
    size: 0.95,
  },
];

export function inkHex(id: WallInkId): string {
  return WALL_INKS.find((ink) => ink.id === id)?.hex ?? WALL_INKS[0].hex;
}

export function isWallHand(value: string): value is WallHand {
  return (WALL_HANDS as readonly string[]).includes(value);
}

export function isWallInk(value: string): value is WallInkId {
  return WALL_INKS.some((ink) => ink.id === value);
}

export function cleanWallText(value: unknown, max: number): string {
  if (typeof value !== "string") return "";
  return value
    .replace(/<[^>]*>/g, "")
    .replace(/[\u0000-\u001F\u007F]/g, "")
    .replace(/\s+/g, " ")
    .trim()
    .slice(0, max);
}

export function isWallStamp(value: string): value is WallStamp {
  return (WALL_STAMPS as readonly string[]).includes(value);
}

export function wallTextError(
  name: string,
  note: string,
  stamp: WallStamp = "none"
): string | null {
  if (name.length < 1) return "who are you?";
  if (note.length < 2 && stamp === "none")
    return "write a little something, or pick a stamp";
  if (URL_RE.test(name) || URL_RE.test(note)) return "no links on the wall";
  return null;
}

export function markSizeForNote(note: string): number {
  if (note.length < 10) return 1.45;
  if (note.length < 28) return 1.15;
  if (note.length < 55) return 1;
  return 0.88;
}

function dist(a: { x: number; y: number }, b: { x: number; y: number }) {
  const dx = a.x - b.x;
  const dy = (a.y - b.y) * 1.35;
  return Math.hypot(dx, dy);
}

export function placeMark(
  existing: Pick<WallMark, "x" | "y">[],
  preferred?: { x: number; y: number }
): { x: number; y: number; rotate: number } {
  const clamp = (n: number, min: number, max: number) =>
    Math.min(max, Math.max(min, n));

  if (preferred) {
    return {
      x: clamp(preferred.x, 7, 90),
      y: clamp(preferred.y, 10, 88),
      rotate: -13 + Math.random() * 26,
    };
  }

  let best = { x: 18, y: 28, score: -1 };
  for (let i = 0; i < 55; i++) {
    const x = 7 + Math.random() * 83;
    const y = 10 + Math.random() * 78;
    const inWatermark = x > 32 && x < 68 && y > 36 && y < 58;
    const minDist = existing.reduce(
      (acc, mark) => Math.min(acc, dist({ x, y }, mark)),
      100
    );
    const score = minDist - (inWatermark ? 12 : 0);
    if (score > best.score) best = { x, y, score };
  }

  return {
    x: best.x,
    y: best.y,
    rotate: -13 + Math.random() * 26,
  };
}

export function wallHeightVh(count: number) {
  return Math.max(118, 92 + count * 7);
}

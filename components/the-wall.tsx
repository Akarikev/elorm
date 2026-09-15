"use client";

import { useEffect, useMemo, useRef, useState } from "react";
import { Link } from "next-view-transitions";
import { AnimatePresence, motion } from "framer-motion";
import {
  NAME_MAX,
  NOTE_MAX,
  WALL_HANDS,
  WALL_INKS,
  WALL_STAMPS,
  inkHex,
  markSizeForNote,
  placeMark,
  wallDoodles,
  wallHeightVh,
  type WallHand,
  type WallInkId,
  type WallMark,
  type WallStamp,
} from "@/lib/wall";
import { WallDoodle } from "@/components/wall-doodles";

const HAND_FAMILY: Record<WallHand, string> = {
  caveat: "var(--font-wall-caveat), cursive",
  gochi: "var(--font-wall-gochi), cursive",
  reenie: "var(--font-wall-reenie), cursive",
  patrick: "var(--font-wall-patrick), cursive",
  grace: "var(--font-wall-grace), cursive",
};

const HAND_SCALE: Record<WallHand, number> = {
  caveat: 1,
  gochi: 1.02,
  reenie: 1.38,
  patrick: 1,
  grace: 1.28,
};

const HAND_LABEL: Record<WallHand, string> = {
  caveat: "ink",
  gochi: "marker",
  reenie: "pencil",
  patrick: "print",
  grace: "brush",
};

type Draft = {
  name: string;
  note: string;
  ink: WallInkId;
  hand: WallHand;
  stamp: WallStamp;
  x?: number;
  y?: number;
};

const emptyDraft: Draft = {
  name: "",
  note: "",
  ink: "charcoal",
  hand: "caveat",
  stamp: "none",
};

function accraStamp(now: Date) {
  const time = new Intl.DateTimeFormat("en-GB", {
    timeZone: "Africa/Accra",
    hour: "numeric",
    minute: "2-digit",
    hour12: true,
  }).format(now);
  return `accra · ${time.toLowerCase()}`;
}

function Mark({
  mark,
  highlight,
}: {
  mark: WallMark;
  highlight?: boolean;
}) {
  const color = inkHex(mark.ink);
  const scale = HAND_SCALE[mark.hand] ?? 1;
  const opacity = mark.seed ? 0.84 : 0.94;
  const stamp = mark.stamp && mark.stamp !== "none" ? mark.stamp : null;
  return (
    <motion.figure
      layout={false}
      data-mark-id={mark.id}
      initial={
        highlight
          ? { opacity: 0, scale: 0.82, y: 10, rotate: mark.rotate }
          : false
      }
      animate={{
        opacity,
        scale: 1,
        y: 0,
        rotate: mark.rotate,
      }}
      transition={{ type: "spring", stiffness: 320, damping: 22 }}
      className="wall-mark absolute z-[2] max-w-[min(46vw,17rem)] px-1 hover:z-10"
      style={{
        left: `${mark.x}%`,
        top: `${mark.y}%`,
        color,
        fontFamily: HAND_FAMILY[mark.hand],
        fontSize: `clamp(1.15rem, ${0.9 + mark.size * scale * 0.95}vw, ${2.35 * mark.size * scale}rem)`,
        transformOrigin: "left top",
      }}
    >
      <div className="flex items-start gap-2">
        {stamp && (
          <WallDoodle
            stamp={stamp}
            className="mt-0.5 w-[clamp(1.6rem,4.2vw,2.7rem)] h-auto shrink-0"
          />
        )}
        <div>
          {mark.note ? (
            <blockquote className="break-words">{mark.note}</blockquote>
          ) : null}
          <figcaption
            className="wall-mark-name mt-1 text-[0.58em]"
            style={{ transform: `rotate(${mark.rotate * -0.25}deg)` }}
          >
            — {mark.name}
          </figcaption>
        </div>
      </div>
    </motion.figure>
  );
}

export function TheWall({ initialMarks }: { initialMarks: WallMark[] }) {
  const wallRef = useRef<HTMLDivElement>(null);
  const noteRef = useRef<HTMLTextAreaElement>(null);
  const [marks, setMarks] = useState(initialMarks);
  const [open, setOpen] = useState(false);
  const [draft, setDraft] = useState<Draft>(emptyDraft);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [freshId, setFreshId] = useState<string | null>(null);
  const [hint, setHint] = useState(false);
  const [stamp, setStamp] = useState("accra");

  const height = useMemo(() => wallHeightVh(marks.length), [marks.length]);

  useEffect(() => {
    const tick = () => setStamp(accraStamp(new Date()));
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (typeof window === "undefined") return;
    if (!sessionStorage.getItem("elorm-wall-hint")) {
      setHint(true);
    }
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (event: KeyboardEvent) => {
      if (event.key === "Escape") close();
    };
    window.addEventListener("keydown", onKey);
    const t = window.setTimeout(() => noteRef.current?.focus(), 40);
    return () => {
      window.removeEventListener("keydown", onKey);
      window.clearTimeout(t);
    };
  }, [open]);

  function dismissHint() {
    setHint(false);
    sessionStorage.setItem("elorm-wall-hint", "1");
  }

  function close() {
    setOpen(false);
    setError(null);
    setBusy(false);
  }

  function openAt(point?: { x: number; y: number }) {
    dismissHint();
    setDraft({ ...emptyDraft, name: draft.name, ...point });
    setError(null);
    setOpen(true);
  }

  function onPlasterClick(event: React.MouseEvent<HTMLDivElement>) {
    const bounds = wallRef.current?.getBoundingClientRect();
    if (!bounds) return;
    const x = ((event.clientX - bounds.left) / bounds.width) * 100;
    const y = ((event.clientY - bounds.top) / bounds.height) * 100;
    openAt({ x, y });
  }

  function upsertMark(next: WallMark[], mark: WallMark) {
    const idx = next.findIndex((item) => item.id === mark.id);
    if (idx === -1) return [...next, mark].sort((a, b) => a.createdAt - b.createdAt);
    const copy = [...next];
    copy[idx] = mark;
    return copy;
  }

  async function pressMark(event: React.FormEvent) {
    event.preventDefault();
    if (busy) return;

    const savedDraft = { ...draft };
    const placed = placeMark(
      marks,
      savedDraft.x !== undefined && savedDraft.y !== undefined
        ? { x: savedDraft.x, y: savedDraft.y }
        : undefined
    );
    const optimisticId = crypto.randomUUID();
    const optimisticMark: WallMark = {
      id: optimisticId,
      name: savedDraft.name.trim(),
      note: savedDraft.note.trim(),
      ink: savedDraft.ink,
      hand: savedDraft.hand,
      stamp: savedDraft.stamp,
      x: placed.x,
      y: placed.y,
      rotate: placed.rotate,
      size: markSizeForNote(savedDraft.note),
      createdAt: Date.now(),
    };

    setBusy(true);
    setError(null);
    setMarks((prev) => upsertMark(prev, optimisticMark));
    setFreshId(optimisticId);
    close();

    try {
      const res = await fetch("/api/wall", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: savedDraft.name,
          note: savedDraft.note,
          ink: savedDraft.ink,
          hand: savedDraft.hand,
          stamp: savedDraft.stamp,
          x: savedDraft.x,
          y: savedDraft.y,
          website: "",
        }),
      });
      const data = await res.json();
      if (!res.ok) {
        setMarks((prev) => prev.filter((mark) => mark.id !== optimisticId));
        setFreshId(null);
        setDraft(savedDraft);
        setError(data.error ?? "that didn't stick");
        setOpen(true);
        return;
      }

      setMarks((prev) => {
        const withoutPending = prev.filter((mark) => mark.id !== optimisticId);
        const fromServer = Array.isArray(data.marks) ? data.marks : withoutPending;
        const hasSaved = fromServer.some(
          (mark: WallMark) => mark.id === data.mark.id
        );
        const merged = hasSaved ? fromServer : upsertMark(fromServer, data.mark);
        return merged;
      });
      setFreshId(data.mark.id);
      requestAnimationFrame(() => {
        document
          .querySelector(`[data-mark-id="${data.mark.id}"]`)
          ?.scrollIntoView({ behavior: "smooth", block: "center" });
      });
    } catch {
      setMarks((prev) => prev.filter((mark) => mark.id !== optimisticId));
      setFreshId(null);
      setDraft(savedDraft);
      setError("couldn't reach the wall");
      setOpen(true);
    } finally {
      setBusy(false);
    }
  }

  return (
    <div
      ref={wallRef}
      className="wall-plaster relative w-full overflow-x-hidden"
      style={{ minHeight: `${height}vh` }}
    >
      <div
        aria-hidden
        onClick={onPlasterClick}
        className="absolute inset-0 z-[1] cursor-crosshair"
      />

      {wallDoodles.map((doodle) => (
        <div
          key={doodle.id}
          aria-hidden
          className="wall-doodle pointer-events-none absolute z-[2]"
          style={{
            left: `${doodle.x}%`,
            top: `${doodle.y}%`,
            color: inkHex(doodle.ink),
            width: `clamp(2.4rem, ${4.8 * doodle.size}vw, ${4.2 * doodle.size}rem)`,
            transform: `rotate(${doodle.rotate}deg)`,
            opacity: 0.82,
          }}
        >
          <WallDoodle stamp={doodle.stamp} className="h-auto w-full" />
        </div>
      ))}

      {marks.map((mark) => (
        <Mark key={mark.id} mark={mark} highlight={mark.id === freshId} />
      ))}

      <header className="wall-chrome pointer-events-none absolute left-0 right-0 top-0 z-20 flex items-start justify-between p-4 sm:p-6">
        <Link
          href="/"
          className="wall-home pointer-events-auto text-sm text-[#3a3530]/70 transition-opacity hover:text-[#3a3530] hover:opacity-100"
        >
          elorm
        </Link>
        <p className="text-right text-[11px] leading-relaxed text-[#3a3530]/45">
          the wall
          <br />
          {stamp}
        </p>
      </header>

      <div className="wall-chrome pointer-events-none fixed bottom-0 left-0 right-0 z-20 flex items-end justify-between p-4 sm:p-6">
        <p className="max-w-[10rem] text-[11px] text-[#3a3530]/40">
          {marks.length} marks
        </p>
        <button
          type="button"
          onClick={() => openAt()}
          className="wall-sign wall-tape pointer-events-auto px-4 py-2 text-sm text-[#3a3530] transition-transform hover:-rotate-2 active:scale-95"
        >
          sign the wall
        </button>
      </div>

      <AnimatePresence>
        {hint && !open && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="wall-chrome pointer-events-none fixed bottom-20 left-1/2 z-20 -translate-x-1/2 text-center text-sm text-[#3a3530]/55"
            style={{ fontFamily: HAND_FAMILY.reenie, fontSize: "1.35rem" }}
          >
            tap the plaster
          </motion.p>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {open && (
          <motion.div
            className="fixed inset-0 z-40 flex items-center justify-center px-4"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
          >
            <button
              type="button"
              aria-label="close"
              className="absolute inset-0 bg-[#e8dcc8]/50"
              onClick={close}
            />
            <motion.form
              role="dialog"
              aria-modal="true"
              aria-labelledby="wall-scrap-title"
              onSubmit={pressMark}
              initial={{ opacity: 0, y: 18, rotate: -2 }}
              animate={{ opacity: 1, y: 0, rotate: 1.5 }}
              exit={{ opacity: 0, y: 12 }}
              transition={{ type: "spring", stiffness: 280, damping: 24 }}
              className="wall-scrap relative w-full max-w-[22rem] px-7 pb-7 pt-10"
            >
              <div
                className="wall-tape pointer-events-none absolute -top-3 left-1/2 h-7 w-28 -translate-x-1/2 rotate-[-8deg]"
                aria-hidden
              />
              <h2
                id="wall-scrap-title"
                className="wall-chrome mb-3 text-xs tracking-wide text-[#3a3530]/50"
              >
                a mark
              </h2>

              <label className="sr-only" htmlFor="wall-note">
                your note
              </label>
              <textarea
                id="wall-note"
                ref={noteRef}
                required={draft.stamp === "none"}
                maxLength={NOTE_MAX}
                placeholder="write on the plaster…"
                value={draft.note}
                onChange={(event) =>
                  setDraft((d) => ({ ...d, note: event.target.value }))
                }
                onKeyDown={(event) => {
                  if (event.key === "Enter" && !event.shiftKey) {
                    event.preventDefault();
                    event.currentTarget.form?.requestSubmit();
                  }
                }}
                className="mb-3 text-2xl leading-tight placeholder:text-[#3a3530]/30"
                style={{ fontFamily: HAND_FAMILY[draft.hand], color: inkHex(draft.ink) }}
              />

              <label className="sr-only" htmlFor="wall-name">
                your name
              </label>
              <input
                id="wall-name"
                required
                maxLength={NAME_MAX}
                placeholder="your name"
                value={draft.name}
                onChange={(event) =>
                  setDraft((d) => ({ ...d, name: event.target.value }))
                }
                className="mb-4 border-b border-[#3a3530]/15 pb-1 text-sm text-[#3a3530]/80 placeholder:text-[#3a3530]/30"
                style={{ fontFamily: HAND_FAMILY[draft.hand] }}
              />

              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                className="hidden"
                aria-hidden
              />

              <fieldset className="mb-3">
                <legend className="wall-chrome mb-2 text-[10px] text-[#3a3530]/45">
                  stamp
                </legend>
                <div className="flex flex-wrap gap-2">
                  {WALL_STAMPS.map((stamp) => (
                    <button
                      key={stamp}
                      type="button"
                      aria-label={stamp === "none" ? "no stamp" : stamp}
                      aria-pressed={draft.stamp === stamp}
                      onClick={() => setDraft((d) => ({ ...d, stamp }))}
                      className="wall-stamp-pick flex size-9 items-center justify-center text-[#3a3530]"
                      style={{
                        opacity: draft.stamp === stamp ? 1 : 0.4,
                        boxShadow:
                          draft.stamp === stamp
                            ? "0 0 0 1.5px rgba(58,53,48,0.45)"
                            : "0 0 0 1px rgba(58,53,48,0.12)",
                        color: inkHex(draft.ink),
                      }}
                    >
                      {stamp === "none" ? (
                        <span className="wall-chrome text-[10px] text-[#3a3530]/70">
                          none
                        </span>
                      ) : (
                        <WallDoodle stamp={stamp} className="size-6" />
                      )}
                    </button>
                  ))}
                </div>
              </fieldset>

              <fieldset className="mb-3">
                <legend className="wall-chrome mb-2 text-[10px] text-[#3a3530]/45">
                  ink
                </legend>
                <div className="flex flex-wrap gap-2">
                  {WALL_INKS.map((ink) => (
                    <button
                      key={ink.id}
                      type="button"
                      aria-label={ink.id}
                      aria-pressed={draft.ink === ink.id}
                      onClick={() => setDraft((d) => ({ ...d, ink: ink.id }))}
                      className="wall-ink-swatch size-6 rounded-full"
                      style={{
                        background: ink.hex,
                        boxShadow:
                          draft.ink === ink.id
                            ? `0 0 0 2px #f3ead9, 0 0 0 4px ${ink.hex}`
                            : "0 0 0 1px rgba(58,53,48,0.2)",
                      }}
                    />
                  ))}
                </div>
              </fieldset>

              <fieldset className="mb-5">
                <legend className="wall-chrome mb-2 text-[10px] text-[#3a3530]/45">
                  hand
                </legend>
                <div className="flex flex-wrap gap-2">
                  {WALL_HANDS.map((hand) => (
                    <button
                      key={hand}
                      type="button"
                      onClick={() => setDraft((d) => ({ ...d, hand }))}
                      aria-pressed={draft.hand === hand}
                      className="wall-hand-pick px-1.5 text-[#3a3530]/70"
                      style={{
                        fontFamily: HAND_FAMILY[hand],
                        fontSize: "1.15rem",
                        opacity: draft.hand === hand ? 1 : 0.45,
                      }}
                    >
                      {HAND_LABEL[hand]}
                    </button>
                  ))}
                </div>
              </fieldset>

              {error && (
                <p className="wall-chrome mb-3 text-xs text-[#9a4332]">{error}</p>
              )}

              <div className="flex items-center justify-between gap-3">
                <button
                  type="button"
                  onClick={close}
                  className="wall-close wall-chrome text-xs text-[#3a3530]/50 hover:text-[#3a3530]"
                >
                  never mind
                </button>
                <button
                  type="submit"
                  disabled={busy}
                  className="wall-press wall-chrome text-sm text-[#3a3530] underline decoration-[#3a3530]/30 underline-offset-4 hover:decoration-[#3a3530] disabled:opacity-50"
                >
                  {busy ? "pressing…" : "press it in"}
                </button>
              </div>
            </motion.form>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

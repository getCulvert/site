"use client";

/**
 * The hero "product film": a scripted, code-driven demo of a Culvert session.
 * Everything is derived from a single clock `t` (ms), so it can be paused, seeked
 * via the chapter bar, and frozen for prefers-reduced-motion.
 */

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";
import { LockIcon } from "./icons";

const LOOP = 19000;
const SCENES = [
  { label: "Run one command", start: 0, end: 6000 },
  { label: "Share the URL", start: 6000, end: 12000 },
  { label: "Inspect and replay", start: 12000, end: LOOP },
];

type Req = { at: number; method: "GET" | "POST"; path: string; status: number; ms: number; replay?: boolean };
const REQUESTS: Req[] = [
  { at: 7700, method: "GET", path: "/", status: 200, ms: 18 },
  { at: 7950, method: "GET", path: "/assets/app.css", status: 200, ms: 4 },
  { at: 10350, method: "POST", path: "/api/checkout", status: 200, ms: 42 },
  { at: 12700, method: "POST", path: "/webhooks/stripe", status: 200, ms: 31 },
  { at: 15700, method: "POST", path: "/webhooks/stripe", status: 200, ms: 27, replay: true },
];

const ease = (x: number) => 1 - Math.pow(1 - Math.min(Math.max(x, 0), 1), 3);
const typed = (s: string, start: number, end: number, t: number) =>
  s.slice(0, Math.round(s.length * Math.min(Math.max((t - start) / (end - start), 0), 1)));

function useClock(playing: boolean) {
  const [t, setT] = useState(0);
  const tRef = useRef(0);
  useEffect(() => {
    if (!playing) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      tRef.current = (tRef.current + (now - last)) % LOOP;
      last = now;
      setT(tRef.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [playing]);
  const seek = useCallback((ms: number) => {
    tRef.current = ms;
    setT(ms);
  }, []);
  return { t, seek };
}

export function HeroDemo() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.25 });
  const reduced = useReducedMotion();
  const [paused, setPaused] = useState(false);
  const { t, seek } = useClock(inView && !reduced && !paused);

  // Reduced motion: show each scene's finished state, no autoplay.
  useEffect(() => {
    if (reduced) seek(SCENES[2].end - 1);
  }, [reduced, seek]);

  const scene = t < SCENES[1].start ? 0 : t < SCENES[2].start ? 1 : 2;

  return (
    <div ref={ref} className="relative mx-auto w-full max-w-[1120px]">
      <div className="overflow-hidden rounded-2xl border border-border bg-white shadow-[0_1px_2px_rgba(24,24,27,0.04),0_24px_60px_-24px_rgba(24,24,27,0.18)]">
        {/* Window chrome */}
        <div className="flex h-10 items-center gap-3 border-b border-border px-4">
          <div className="flex gap-1.5" aria-hidden="true">
            <span className="size-3 rounded-full border border-border bg-paper" />
            <span className="size-3 rounded-full border border-border bg-paper" />
            <span className="size-3 rounded-full border border-border bg-paper" />
          </div>
          <div className="flex-1 text-center font-mono text-xs text-muted">culvert — demo</div>
          <button
            type="button"
            onClick={() => setPaused((p) => !p)}
            className="rounded-md px-2 py-0.5 font-mono text-xs text-muted hover:bg-paper"
            aria-label={paused ? "Play demo" : "Pause demo"}
          >
            {reduced ? "" : paused ? "▶ play" : "❚❚ pause"}
          </button>
        </div>

        <div className="grid md:h-[500px] md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)]">
          <Terminal t={t} />
          <div className="relative h-[380px] overflow-hidden bg-paper md:h-auto">
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.div
                key={scene === 2 ? "inspector" : "browser"}
                initial={{ opacity: 0, y: 24, scale: 0.98 }}
                animate={{ opacity: 1, y: 0, scale: 1 }}
                exit={{ opacity: 0, y: -16, scale: 0.98 }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="absolute inset-0 p-4 md:p-6"
              >
                {scene === 2 ? <Inspector t={t} /> : <Browser t={t} scene={scene} />}
              </motion.div>
            </AnimatePresence>
          </div>
        </div>
      </div>

      {/* Chapter bar: acts like a video scrubber */}
      <div className="mt-5 grid grid-cols-3 gap-3 md:gap-6" role="group" aria-label="Demo chapters">
        {SCENES.map((s, i) => {
          const p = Math.min(Math.max((t - s.start) / (s.end - s.start), 0), 1);
          return (
            <button
              key={s.label}
              type="button"
              onClick={() => seek(reduced ? s.end - 1 : s.start)}
              aria-current={scene === i}
              className="group text-left"
            >
              <span className="block h-[3px] overflow-hidden rounded-full bg-border">
                <span className="block h-full origin-left bg-orange" style={{ transform: `scaleX(${p})` }} />
              </span>
              <span
                className={`mt-2 block text-[13px] transition-colors md:text-sm ${scene === i ? "text-ink" : "text-muted group-hover:text-ink"}`}
              >
                <span className="font-mono text-xs">0{i + 1}</span> {s.label}
              </span>
            </button>
          );
        })}
      </div>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Terminal({ t }: { t: number }) {
  const cmd = typed("culvert http 3000", 500, 1800, t);
  const online = t >= 2300;
  const logs = REQUESTS.filter((r) => t >= r.at);
  return (
    <div
      className="relative h-[320px] overflow-hidden bg-code-bg p-5 font-mono text-[12.5px] leading-[1.75] text-paper md:h-auto md:text-[13px]"
      aria-label="Terminal running culvert http 3000"
    >
      <div className="mb-4 flex items-center justify-between">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src="/brand/culvert-typing-on-dark.svg" alt="Culvert" className="h-5 w-auto" />
        <span className="text-[11px] text-paper/50">~/my-shop</span>
      </div>
      <div>
        <span className="text-orange">$</span> {cmd}
        {!online && <span className="cursor-block ml-0.5" />}
      </div>
      <AnimatePresence>
        {online && (
          <motion.div key="online" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}>
            <div className="text-orange">✓ Tunnel online</div>
            <Reveal at={2600} t={t}>
              <div className="whitespace-nowrap pl-4">
                https://cal.culvert.app <span className="text-paper/50">→</span>{" "}
                <span className="text-paper/70">http://localhost:3000</span>
              </div>
            </Reveal>
            <Reveal at={2850} t={t}>
              <div className="pl-4 text-paper/70">Inspector: http://localhost:4040</div>
            </Reveal>
          </motion.div>
        )}
      </AnimatePresence>

      {logs.length > 0 && <div className="mt-4 mb-1 text-[11px] uppercase tracking-wider text-paper/40">Requests</div>}
      <AnimatePresence initial={false}>
        {logs.map((r) => (
          <motion.div
            key={r.at}
            initial={{ opacity: 0, x: -8 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.35 }}
            className="grid grid-cols-[3.2rem_1fr_auto] gap-2 whitespace-nowrap"
          >
            <span className="text-paper/60">{r.method}</span>
            <span className="truncate">
              {r.path}
              {r.replay && <span className="ml-2 text-orange">replay</span>}
            </span>
            <span>
              <span className="text-paper">{r.status}</span> <span className="text-paper/50">{r.ms}ms</span>
            </span>
          </motion.div>
        ))}
      </AnimatePresence>
      {online && (
        <div className="mt-1">
          <span className="text-orange">$</span> <span className="cursor-block" />
        </div>
      )}
    </div>
  );
}

function Reveal({ at, t, children }: { at: number; t: number; children: React.ReactNode }) {
  return (
    <AnimatePresence>
      {t >= at && (
        <motion.div initial={{ opacity: 0, y: 4 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0 }}>
          {children}
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/* ------------------------------------------------------------------ */

function Browser({ t, scene }: { t: number; scene: number }) {
  const publicUrl = "https://cal.culvert.app";
  const url = scene === 0 ? "localhost:3000" : typed(publicUrl, 6200, 7300, t);
  const loading = scene === 1 && t >= 7300 && t < 7900;
  const blank = scene === 1 && t < 7900;
  const loadP = ease((t - 7300) / 600);
  const paid = t >= 10350;
  const clicking = t >= 10150 && t < 10450;
  const cursorP = ease((t - 8900) / 1200);
  const showCursor = scene === 1 && t >= 8800 && t < 11500;

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white">
      <div className="relative flex h-11 items-center gap-2 border-b border-border px-3">
        <div className="flex flex-1 items-center gap-2 rounded-lg bg-paper px-3 py-1.5 font-mono text-[12px]">
          {scene === 1 && <LockIcon className="size-3.5 text-ink" />}
          <span className="truncate">{url}</span>
          {scene === 1 && t < 7300 && <span className="h-3.5 w-px animate-pulse bg-ink" />}
        </div>
        <AnimatePresence>
          {scene === 1 && t >= 8200 && (
            <motion.span
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0 }}
              className="hidden shrink-0 rounded-full border border-border bg-white px-2.5 py-1 text-[11px] font-medium text-ink sm:block"
            >
              No warning page
            </motion.span>
          )}
        </AnimatePresence>
        {loading && (
          <span className="absolute inset-x-0 bottom-0 h-[2px] origin-left bg-orange" style={{ transform: `scaleX(${loadP})` }} />
        )}
      </div>

      <div className="relative flex-1">
        <AnimatePresence>
          {!blank && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
              className="absolute inset-0 flex flex-col p-5 md:p-7"
            >
              <div className="flex items-center justify-between">
                <span className="font-display text-[15px] font-semibold">my-shop</span>
                <span className="rounded-md bg-paper px-2 py-0.5 font-mono text-[11px] text-muted">
                  {scene === 0 ? "running on your laptop" : "served from your laptop"}
                </span>
              </div>

              <div className="mt-5 grid flex-1 gap-4 sm:grid-cols-[1fr_1.1fr]">
                <div className="hidden rounded-lg border border-border bg-paper sm:grid sm:place-items-center">
                  <svg viewBox="0 0 80 80" className="w-20 text-ink/80" aria-hidden="true">
                    <path d="M18 26h38v30a12 12 0 0 1-12 12H30a12 12 0 0 1-12-12V26Z" fill="none" stroke="currentColor" strokeWidth="2.5" />
                    <path d="M56 32h6a8 8 0 0 1 0 16h-6" fill="none" stroke="currentColor" strokeWidth="2.5" />
                  </svg>
                </div>
                <div className="flex flex-col">
                  <div className="text-xs uppercase tracking-wider text-muted">Order summary</div>
                  <div className="mt-3 space-y-2 text-[13px]">
                    <Row a="Ceramic mug × 1" b="$24.00" />
                    <Row a="Shipping" b="$0.00" />
                    <div className="border-t border-border pt-2">
                      <Row a="Total" b="$24.00" bold />
                    </div>
                  </div>
                  <div className="relative mt-auto pt-4">
                    <motion.div
                      animate={{ scale: clicking ? 0.96 : 1 }}
                      className={`flex h-10 items-center justify-center rounded-lg text-[13px] font-medium transition-colors ${
                        paid ? "bg-ink text-paper" : "bg-orange text-ink"
                      }`}
                    >
                      {paid ? "✓ Paid. Thanks!" : "Pay $24.00"}
                    </motion.div>
                    {showCursor && <FakeCursor p={cursorP} from={[-180, -120]} clicking={clicking} />}
                  </div>
                </div>
              </div>

              <AnimatePresence>
                {scene === 0 && t >= 3200 && (
                  <motion.div
                    initial={{ opacity: 0, y: 16 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 8 }}
                    transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                    className="absolute inset-x-5 bottom-5 flex items-center justify-between gap-3 rounded-xl bg-ink px-4 py-3 text-paper md:inset-x-7"
                  >
                    <span className="font-mono text-[12px] md:text-[13px]">https://cal.culvert.app</span>
                    <span className="rounded-md bg-orange px-2 py-0.5 text-[11px] font-medium text-ink">
                      {t >= 4300 ? "Copied" : "Copy link"}
                    </span>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </div>
  );
}

function Row({ a, b, bold }: { a: string; b: string; bold?: boolean }) {
  return (
    <div className={`flex justify-between ${bold ? "font-semibold" : ""}`}>
      <span className={bold ? "" : "text-muted"}>{a}</span>
      <span>{b}</span>
    </div>
  );
}

/** A pointer that travels from `from` (px offset) to the centre of its positioned parent. */
function FakeCursor({ p, from, clicking }: { p: number; from: [number, number]; clicking: boolean }) {
  const x = from[0] * (1 - p);
  const y = from[1] * (1 - p);
  return (
    <div
      className="pointer-events-none absolute left-1/2 top-[calc(50%+8px)] z-10"
      style={{ transform: `translate(${x}px, ${y}px)` }}
      aria-hidden="true"
    >
      {clicking && <span className="absolute -left-3 -top-3 size-6 animate-ping rounded-full bg-ink/20" />}
      <svg width="18" height="22" viewBox="0 0 18 22" className={clicking ? "scale-90" : ""}>
        <path d="M1 1l15 9.5-6.6 1.4L13 20l-3 1.2-3.6-8L1 17z" fill="#18181B" stroke="#FAFAF9" strokeWidth="1.4" />
      </svg>
    </div>
  );
}

/* ------------------------------------------------------------------ */

function Inspector({ t }: { t: number }) {
  const rows = REQUESTS.filter((r) => t >= r.at).reverse();
  const replayed = t >= 15700;
  const clicking = t >= 15200 && t < 15500;
  const cursorP = ease((t - 13900) / 1200);
  const showCursor = t >= 13800 && t < 16800;
  const selected = replayed ? REQUESTS[4] : REQUESTS[3];

  return (
    <div className="flex h-full flex-col overflow-hidden rounded-xl border border-border bg-white">
      <div className="flex h-11 items-center justify-between border-b border-border px-4">
        <div className="flex items-center gap-2">
          <span className="font-display text-[14px] font-semibold">Inspector</span>
          <span className="font-mono text-[12px] text-muted">localhost:4040</span>
        </div>
        <span className="flex items-center gap-1.5 text-[12px] text-muted">
          <span className="size-1.5 rounded-full bg-orange" /> live
        </span>
      </div>
      <div className="grid min-h-0 flex-1 sm:grid-cols-[1fr_1.15fr]">
        <ul className="min-h-0 overflow-hidden border-b border-border sm:border-r sm:border-b-0">
          <AnimatePresence initial={false}>
            {rows.map((r) => {
              const active = r === selected;
              return (
                <motion.li
                  key={r.at}
                  layout
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: "auto" }}
                  transition={{ duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                  className={`border-b border-border px-4 py-2.5 font-mono text-[12px] ${active ? "bg-paper" : ""}`}
                >
                  <div className="flex items-center gap-2">
                    <span className={`w-10 font-medium ${r.method === "POST" ? "text-ink" : "text-muted"}`}>{r.method}</span>
                    <span className="flex-1 truncate">{r.path}</span>
                    <span>{r.status}</span>
                  </div>
                  {r.replay && (
                    <span className="mt-1 inline-block rounded bg-orange px-1.5 text-[10px] font-medium text-ink">replayed</span>
                  )}
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
        <div className="hidden min-h-0 flex-col p-4 sm:flex">
          <div className="flex items-center justify-between">
            <div className="font-mono text-[12px]">
              <span className="font-medium">POST</span> /webhooks/stripe
            </div>
            <div className="relative">
              <motion.button
                type="button"
                tabIndex={-1}
                animate={{ scale: clicking ? 0.94 : 1 }}
                className="rounded-md bg-orange px-3 py-1 text-[12px] font-medium text-ink"
              >
                Replay
              </motion.button>
              {showCursor && <FakeCursor p={cursorP} from={[-160, 140]} clicking={clicking} />}
            </div>
          </div>
          <div className="mt-3 flex gap-4 border-b border-border text-[12px]">
            <span className="border-b-2 border-ink pb-1.5">Body</span>
            <span className="pb-1.5 text-muted">Headers</span>
            <span className="pb-1.5 text-muted">Response</span>
          </div>
          <pre className="mt-3 flex-1 overflow-hidden rounded-lg bg-code-bg p-3 font-mono text-[11.5px] leading-relaxed text-paper">
{`{
  "id": "evt_1Q8xZk…",
  "type": "checkout.session.completed",
  "data": {
    "object": {
      "amount_total": 2400,
      "currency": "usd",
      "status": "complete"
    }
  }
}`}
          </pre>
          <div className="mt-3 flex items-center justify-between font-mono text-[11px] text-muted">
            <span>200 OK · {selected.ms}ms</span>
            <span>{replayed ? "replayed just now" : "from Stripe"}</span>
          </div>
        </div>
      </div>
    </div>
  );
}

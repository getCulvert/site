"use client";

import { AnimatePresence, motion, useInView, useReducedMotion } from "motion/react";
import { useEffect, useRef, useState } from "react";
import { CheckIcon, LockIcon } from "./icons";

/** A ticking counter that only runs while the card is on screen. */
function useTicker(ms: number, n: number) {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { amount: 0.4 });
  const reduced = useReducedMotion();
  const [i, setI] = useState(0);
  useEffect(() => {
    if (!inView || reduced) return;
    const id = setInterval(() => setI((x) => (x + 1) % n), ms);
    return () => clearInterval(id);
  }, [inView, reduced, ms, n]);
  return { ref, i };
}

const Shell = ({ children, innerRef }: { children: React.ReactNode; innerRef?: React.Ref<HTMLDivElement> }) => (
  <div ref={innerRef} className="card-wash relative h-48 overflow-hidden rounded-xl border border-border">
    <div className="dots mask-top-right pointer-events-none absolute inset-0" aria-hidden="true" />
    <div className="relative h-full">{children}</div>
  </div>
);

export function FeatureVisual({ kind }: { kind: string }) {
  switch (kind) {
    case "subdomain":
      return <Subdomain />;
    case "nowarning":
      return <NoWarning />;
    case "https":
      return <Https />;
    case "inspector":
      return <InspectorMini />;
    case "http":
      return <Tcp />;
    default:
      return <OpenSource />;
  }
}

function Subdomain() {
  const { ref, i } = useTicker(1600, 3);
  return (
    <Shell innerRef={ref}>
      <div className="flex h-full flex-col justify-center gap-2 px-5 font-mono text-[12px]">
        {["Mon 09:12", "Tue 14:40", "Fri 08:03"].map((d, k) => (
          <motion.div
            key={d}
            animate={{ opacity: k <= i ? 1 : 0.35, x: k === i ? 4 : 0 }}
            transition={{ duration: 0.5 }}
            className={`flex items-center justify-between rounded-lg border px-3 py-2 ${k === i ? "border-ink bg-white" : "border-border bg-white"}`}
          >
            <span className="text-muted">restart · {d}</span>
            <span>cal.culvert.app</span>
          </motion.div>
        ))}
      </div>
    </Shell>
  );
}

function NoWarning() {
  const { ref, i } = useTicker(2200, 2);
  return (
    <Shell innerRef={ref}>
      <div className="absolute inset-4 overflow-hidden rounded-lg border border-border bg-white">
        <div className="flex h-7 items-center gap-1.5 border-b border-border px-2.5">
          <LockIcon className="size-3" />
          <span className="font-mono text-[10.5px]">cal.culvert.app</span>
        </div>
        <div className="space-y-2 p-3">
          <div className="h-2.5 w-1/3 rounded bg-ink" />
          <div className="h-2 w-3/4 rounded bg-border" />
          <div className="h-2 w-2/3 rounded bg-border" />
          <div className="mt-3 h-6 w-20 rounded bg-orange" />
        </div>
        <AnimatePresence>
          {i === 0 && (
            <motion.div
              initial={{ y: 0 }}
              exit={{ y: "-110%", transition: { duration: 0.7, ease: [0.7, 0, 0.3, 1] } }}
              animate={{ y: 0 }}
              className="absolute inset-x-0 bottom-0 top-7 flex flex-col items-center justify-center gap-2 bg-ink text-paper"
            >
              <span className="text-[12px]">You are about to visit…</span>
              <span className="rounded border border-white/20 px-2 py-0.5 text-[10.5px] line-through decoration-orange decoration-2">
                Visit site
              </span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </Shell>
  );
}

function Https() {
  const { ref, i } = useTicker(1400, 4);
  return (
    <Shell innerRef={ref}>
      <div className="flex h-full items-center justify-center gap-5">
        <motion.div
          animate={{ rotate: i % 2 ? -4 : 4 }}
          transition={{ type: "spring", stiffness: 120, damping: 10 }}
          className="grid size-16 place-items-center rounded-2xl bg-ink text-paper"
        >
          <LockIcon className="size-7" />
        </motion.div>
        <div className="space-y-1.5 font-mono text-[11.5px]">
          {["*.culvert.app", "TLS 1.3", "certificate valid"].map((l, k) => (
            <motion.div
              key={l}
              initial={false}
              animate={{ opacity: k <= i ? 1 : 0.25 }}
              className="flex items-center gap-1.5"
            >
              <CheckIcon className="size-3.5" /> {l}
            </motion.div>
          ))}
        </div>
      </div>
    </Shell>
  );
}

const MINI_ROWS = [
  ["POST", "/webhooks/github", "200"],
  ["GET", "/api/health", "200"],
  ["POST", "/webhooks/stripe", "200"],
  ["GET", "/", "304"],
  ["POST", "/mcp", "200"],
];
function InspectorMini() {
  const { ref, i } = useTicker(1100, 1000);
  const rows = Array.from({ length: 4 }, (_, k) => ({ id: i - k, r: MINI_ROWS[(((i - k) % 5) + 5) % 5] })).filter(
    (x) => x.id >= 0,
  );
  return (
    <Shell innerRef={ref}>
      <ul className="absolute inset-4 overflow-hidden rounded-lg border border-border bg-white font-mono text-[11.5px]">
        <AnimatePresence initial={false}>
          {rows.map(({ id, r }, k) => (
            <motion.li
              key={id}
              layout
              initial={{ opacity: 0, y: -12 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.4 }}
              className={`flex items-center gap-2 border-b border-border px-3 py-2 ${k === 0 ? "bg-paper" : ""}`}
            >
              <span className="w-9 text-muted">{r[0]}</span>
              <span className="flex-1 truncate">{r[1]}</span>
              <span>{r[2]}</span>
              {k === 0 && <span className="rounded bg-orange px-1.5 text-[10px] text-ink">Replay</span>}
            </motion.li>
          ))}
        </AnimatePresence>
      </ul>
    </Shell>
  );
}

function Tcp() {
  const reduced = useReducedMotion();
  const lanes = [
    ["http", "3000", "web app"],
    ["http", "8080", "api"],
    ["http", "5173", "vite"],
  ];
  return (
    <Shell>
      <div className="flex h-full flex-col justify-center gap-3 px-5">
        {lanes.map(([proto, port, what], k) => (
          <div key={port} className="flex items-center gap-3 font-mono text-[11.5px]">
            <span className="w-11 rounded bg-ink px-1.5 py-0.5 text-center text-paper">{proto}</span>
            <div className="relative h-1.5 flex-1 overflow-hidden rounded-full bg-border">
              {!reduced && (
                <motion.span
                  className="absolute top-0 h-full w-6 rounded-full bg-orange"
                  initial={{ left: "-20%" }}
                  animate={{ left: "110%" }}
                  transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut", delay: k * 0.4 }}
                />
              )}
            </div>
            <span className="w-24 text-right">
              :{port} <span className="text-muted">{what}</span>
            </span>
          </div>
        ))}
      </div>
    </Shell>
  );
}

function OpenSource() {
  const { ref, i } = useTicker(700, 7);
  const lines: [string, boolean][] = [
    ["git clone github.com/getCulvert/Culvert", true],
    ["Cloning into 'Culvert'...", false],
    ["done.", false],
    ["head -1 Culvert/LICENSE", true],
    ["MIT License", false],
  ];
  return (
    <Shell innerRef={ref}>
      <div className="absolute inset-4 overflow-hidden rounded-lg bg-code-bg p-3.5 font-mono text-[11.5px] leading-[1.8] text-paper">
        {lines.map(([l, prompt], k) => (
          <motion.div key={k} initial={false} animate={{ opacity: k <= i ? 1 : 0 }} className="truncate">
            {prompt && <span className="text-orange">$ </span>}
            <span className={prompt ? "" : "text-paper/60"}>{l}</span>
          </motion.div>
        ))}
      </div>
    </Shell>
  );
}

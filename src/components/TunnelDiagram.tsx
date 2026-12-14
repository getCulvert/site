"use client";

import { motion, useReducedMotion } from "motion/react";
import { GlobeIcon, LaptopIcon } from "./icons";

/** Visitors → Culvert edge → your laptop, with requests flowing through the "culvert". */
export function TunnelDiagram() {
  const reduced = useReducedMotion();
  const dots = [0, 1, 2, 3];
  return (
    <div className="card-wash relative overflow-hidden rounded-2xl border border-border p-6 md:p-8">
      <div className="dots mask-top-right pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="relative">
      <div className="grid grid-cols-[auto_1fr_auto_1fr_auto] items-center gap-3">
        <Node label="The internet" sub="anyone with the link">
          <GlobeIcon className="size-6" />
        </Node>

        <Pipe reduced={!!reduced} dots={dots} />

        <div className="flex flex-col items-center gap-2">
          <div className="grid size-16 place-items-center rounded-2xl bg-ink">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/culvert-mark-on-dark.svg" alt="" className="h-7 w-auto" />
          </div>
          <div className="text-center">
            <div className="text-[13px] font-medium">Culvert edge</div>
            <div className="font-mono text-[11px] text-muted">*.culvert.app</div>
          </div>
        </div>

        <Pipe reduced={!!reduced} dots={dots} delay={0.6} />

        <Node label="Your laptop" sub="localhost:3000">
          <LaptopIcon className="size-6" />
        </Node>
      </div>
      <div className="mt-6 grid grid-cols-3 gap-3 border-t border-border pt-5 text-center text-[13px] text-muted">
        <span>HTTPS in</span>
        <span>Outbound tunnel</span>
        <span>No ports opened</span>
      </div>
      </div>
    </div>
  );
}

function Node({ label, sub, children }: { label: string; sub: string; children: React.ReactNode }) {
  return (
    <div className="flex flex-col items-center gap-2">
      <div className="grid size-16 place-items-center rounded-2xl border border-border bg-paper text-ink">{children}</div>
      <div className="text-center">
        <div className="text-[13px] font-medium">{label}</div>
        <div className="font-mono text-[11px] text-muted">{sub}</div>
      </div>
    </div>
  );
}

function Pipe({ dots, reduced, delay = 0 }: { dots: number[]; reduced: boolean; delay?: number }) {
  return (
    <div className="relative -mt-10 h-3 overflow-hidden rounded-full border border-border bg-paper">
      {!reduced &&
        dots.map((d) => (
          <motion.span
            key={d}
            className="absolute top-1/2 size-1.5 -translate-y-1/2 rounded-[2px] bg-orange"
            initial={{ left: "-10%" }}
            animate={{ left: "110%" }}
            transition={{ duration: 2.4, repeat: Infinity, ease: "linear", delay: delay + d * 0.6 }}
          />
        ))}
    </div>
  );
}

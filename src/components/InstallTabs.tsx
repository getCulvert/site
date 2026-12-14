"use client";

import { motion } from "motion/react";
import { useState } from "react";
import { install } from "@/lib/site";
import { CheckIcon, CopyIcon } from "./icons";

export function CopyButton({ text, className = "" }: { text: string; className?: string }) {
  const [copied, setCopied] = useState(false);
  return (
    <button
      type="button"
      aria-label={copied ? "Copied" : "Copy command"}
      className={`grid size-8 shrink-0 place-items-center rounded-md text-paper/70 transition-colors hover:bg-white/10 hover:text-paper ${className}`}
      onClick={async () => {
        await navigator.clipboard?.writeText(text).catch(() => {});
        setCopied(true);
        setTimeout(() => setCopied(false), 1400);
      }}
    >
      {copied ? <CheckIcon className="size-4 text-orange" /> : <CopyIcon className="size-4" />}
    </button>
  );
}

export function InstallTabs() {
  const [active, setActive] = useState(install[0].id);
  const cur = install.find((i) => i.id === active)!;
  return (
    <div className="overflow-hidden rounded-2xl bg-code-bg">
      <div role="tablist" aria-label="Install Culvert" className="flex gap-1 overflow-x-auto border-b border-white/10 p-2">
        {install.map((i) => (
          <button
            key={i.id}
            role="tab"
            type="button"
            aria-selected={active === i.id}
            onClick={() => setActive(i.id)}
            className={`relative shrink-0 rounded-lg px-3 py-1.5 text-[13px] transition-colors ${
              active === i.id ? "text-ink" : "text-paper/70 hover:text-paper"
            }`}
          >
            {active === i.id && (
              <motion.span
                layoutId="install-pill"
                className="absolute inset-0 rounded-lg bg-paper"
                transition={{ type: "spring", stiffness: 500, damping: 40 }}
              />
            )}
            <span className="relative">{i.label}</span>
          </button>
        ))}
      </div>
      <div role="tabpanel" className="flex items-center justify-between gap-3 px-5 py-5">
        <motion.code
          key={cur.id}
          initial={{ opacity: 0, x: -6 }}
          animate={{ opacity: 1, x: 0 }}
          className="overflow-x-auto whitespace-nowrap font-mono text-[14px] text-paper"
        >
          <span className="text-orange">$</span> {cur.cmd}
        </motion.code>
        <CopyButton text={cur.cmd} />
      </div>
    </div>
  );
}

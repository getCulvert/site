"use client";

import { useRef, useState } from "react";
import { CheckIcon, CopyIcon } from "./icons";

/** Dark code block with a copy button. Used for every fenced code block in MDX. */
export function CodeBlock(props: React.ComponentProps<"pre">) {
  const ref = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);
  const child = props.children as React.ReactElement<{ className?: string }> | undefined;
  const lang = child?.props?.className?.replace("language-", "");

  return (
    <div className="group relative my-6 overflow-hidden rounded-xl bg-code-bg">
      <div className="flex h-9 items-center justify-between border-b border-white/10 pr-1.5 pl-4">
        <span className="font-mono text-[11px] tracking-wide text-paper/50 uppercase">{lang ?? "text"}</span>
        <button
          type="button"
          aria-label={copied ? "Copied" : "Copy code"}
          className="grid size-7 place-items-center rounded-md text-paper/60 transition-colors hover:bg-white/10 hover:text-paper"
          onClick={async () => {
            await navigator.clipboard?.writeText(ref.current?.innerText.trim() ?? "").catch(() => {});
            setCopied(true);
            setTimeout(() => setCopied(false), 1400);
          }}
        >
          {copied ? <CheckIcon className="size-4 text-orange" /> : <CopyIcon className="size-4" />}
        </button>
      </div>
      <pre
        ref={ref}
        {...props}
        className="overflow-x-auto px-4 py-4 font-mono text-[13.5px] leading-[1.7] text-paper [&_code]:bg-transparent [&_code]:p-0 [&_code]:text-paper"
      />
    </div>
  );
}

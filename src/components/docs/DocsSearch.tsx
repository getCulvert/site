"use client";

import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState } from "react";
import { docs } from "@/lib/docs";
import { guides } from "@/lib/site";

// A small static search over titles, descriptions and keywords.
// TODO for owner: swap for Pagefind once the site is built statically, to search full page text.
const index = [
  ...docs.map((d) => ({ href: `/docs/${d.slug}`, title: d.title, sub: d.description, text: `${d.title} ${d.description} ${d.keywords}`, kind: "Docs" })),
  ...guides.map((g) => ({ href: g.href, title: g.title, sub: "Guide", text: g.title, kind: "Guide" })),
];

export function DocsSearch() {
  const [q, setQ] = useState("");
  const [sel, setSel] = useState(0);
  const router = useRouter();
  const inputRef = useRef<HTMLInputElement>(null);

  const results = useMemo(() => {
    const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
    if (!terms.length) return [];
    return index.filter((i) => terms.every((t) => i.text.toLowerCase().includes(t))).slice(0, 7);
  }, [q]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if ((e.metaKey || e.ctrlKey) && e.key === "k") {
        e.preventDefault();
        inputRef.current?.focus();
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  return (
    <div className="relative">
      <label htmlFor="docs-search" className="sr-only">
        Search docs
      </label>
      <input
        ref={inputRef}
        id="docs-search"
        type="search"
        role="combobox"
        aria-expanded={results.length > 0}
        aria-controls="docs-search-results"
        autoComplete="off"
        placeholder="Search docs"
        value={q}
        onChange={(e) => {
          setQ(e.target.value);
          setSel(0);
        }}
        onKeyDown={(e) => {
          if (e.key === "ArrowDown") setSel((s) => Math.min(s + 1, results.length - 1));
          if (e.key === "ArrowUp") setSel((s) => Math.max(s - 1, 0));
          if (e.key === "Enter" && results[sel]) {
            router.push(results[sel].href);
            setQ("");
          }
          if (e.key === "Escape") setQ("");
        }}
        className="w-full rounded-lg border border-border bg-white py-2.5 pr-12 pl-4 text-[14.5px] outline-none focus:border-ink"
      />
      <kbd className="pointer-events-none absolute top-1/2 right-3 -translate-y-1/2 rounded border border-border bg-paper px-1.5 font-mono text-[11px] text-muted">
        ⌘K
      </kbd>
      {q && (
        <ul
          id="docs-search-results"
          role="listbox"
          className="absolute inset-x-0 top-full z-30 mt-2 overflow-hidden rounded-xl border border-border bg-white shadow-[0_16px_40px_-16px_rgba(24,24,27,0.25)]"
        >
          {results.length === 0 && <li className="px-4 py-3 text-[14px] text-muted">No results for “{q}”</li>}
          {results.map((r, i) => (
            <li key={r.href} role="option" aria-selected={i === sel}>
              <button
                type="button"
                onMouseEnter={() => setSel(i)}
                onClick={() => {
                  router.push(r.href);
                  setQ("");
                }}
                className={`block w-full px-4 py-2.5 text-left ${i === sel ? "bg-paper" : ""}`}
              >
                <span className="block text-[14px] font-medium">{r.title}</span>
                <span className="block text-[12.5px] text-muted">
                  {r.kind} · {r.sub}
                </span>
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}

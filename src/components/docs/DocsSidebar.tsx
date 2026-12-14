"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { docGroups, docs } from "@/lib/docs";
import { DocsSearch } from "./DocsSearch";

export function DocsSidebar() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const current = docs.find((d) => pathname === `/docs/${d.slug}`);

  return (
    <aside className="lg:sticky lg:top-16 lg:h-[calc(100vh-4rem)] lg:overflow-y-auto lg:border-r lg:border-border lg:py-10 lg:pr-6">
      <DocsSearch />
      <button
        type="button"
        className="mt-4 flex w-full items-center justify-between rounded-lg border border-border bg-white px-4 py-2.5 text-[15px] lg:hidden"
        aria-expanded={open}
        onClick={() => setOpen((o) => !o)}
      >
        <span>{current?.title ?? "Docs home"}</span>
        <span className="text-muted">{open ? "Close" : "Menu"}</span>
      </button>
      <nav aria-label="Docs" className={`${open ? "block" : "hidden"} mt-6 lg:block`}>
        <Link
          href="/docs"
          onClick={() => setOpen(false)}
          className={`block rounded-md px-3 py-1.5 text-[14.5px] ${pathname === "/docs" ? "bg-white font-medium text-ink shadow-[inset_2px_0_0_var(--color-orange)]" : "text-muted hover:text-ink"}`}
        >
          Overview
        </Link>
        {docGroups.map((g) => (
          <div key={g} className="mt-6">
            <div className="px-3 font-mono text-[11px] tracking-wider text-muted uppercase">{g}</div>
            <ul className="mt-2 space-y-0.5">
              {docs
                .filter((d) => d.group === g)
                .map((d) => {
                  const active = pathname === `/docs/${d.slug}`;
                  return (
                    <li key={d.slug}>
                      <Link
                        href={`/docs/${d.slug}`}
                        onClick={() => setOpen(false)}
                        aria-current={active ? "page" : undefined}
                        className={`block rounded-md px-3 py-1.5 text-[14.5px] transition-colors ${
                          active
                            ? "bg-white font-medium text-ink shadow-[inset_2px_0_0_var(--color-orange)]"
                            : "text-muted hover:text-ink"
                        }`}
                      >
                        {d.title}
                      </Link>
                    </li>
                  );
                })}
            </ul>
          </div>
        ))}
      </nav>
    </aside>
  );
}

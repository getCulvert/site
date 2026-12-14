"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { guides } from "@/lib/site";

export function GuideNav() {
  const pathname = usePathname();
  return (
    <aside className="lg:sticky lg:top-24 lg:self-start">
      <div className="rounded-2xl border border-border bg-white p-5">
        <div className="font-mono text-[11px] tracking-wider text-muted uppercase">More guides</div>
        <ul className="mt-3 space-y-1">
          {guides.map((g) => (
            <li key={g.href}>
              <Link
                href={g.href}
                aria-current={pathname === g.href ? "page" : undefined}
                className={`block rounded-md px-2 py-1.5 text-[14.5px] ${
                  pathname === g.href ? "bg-paper font-medium text-ink" : "text-muted hover:text-ink"
                }`}
              >
                {g.title}
              </Link>
            </li>
          ))}
        </ul>
        <Link href="/docs/quickstart" className="mt-4 block border-t border-border pt-4 text-[14px] font-medium hover:underline">
          Read the quickstart →
        </Link>
      </div>
    </aside>
  );
}

"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { docs, docsEditBase } from "@/lib/docs";
import { ArrowRight, GitHubIcon } from "../icons";

/** "Edit this page on GitHub" plus previous / next links for a docs page. */
export function DocsFooterNav() {
  const pathname = usePathname();
  const slug = pathname.replace(/^\/docs\/?/, "") || "index";
  const i = docs.findIndex((d) => d.slug === slug);
  const prev = i > 0 ? docs[i - 1] : undefined;
  const next = i >= 0 ? docs[i + 1] : docs[0];

  return (
    <div className="mt-16 border-t border-border pt-8">
      <a
        href={`${docsEditBase}/${slug}.mdx`}
        className="inline-flex items-center gap-2 text-[14px] text-muted hover:text-ink"
      >
        <GitHubIcon className="size-4" /> Edit this page on GitHub
      </a>
      <div className="mt-8 grid gap-4 sm:grid-cols-2">
        {prev ? (
          <Link href={`/docs/${prev.slug}`} className="rounded-xl border border-border bg-white p-4 transition-colors hover:border-ink">
            <span className="text-[12px] text-muted">Previous</span>
            <span className="block font-medium">{prev.title}</span>
          </Link>
        ) : (
          <span />
        )}
        {next && (
          <Link
            href={`/docs/${next.slug}`}
            className="group rounded-xl border border-border bg-white p-4 text-right transition-colors hover:border-ink"
          >
            <span className="text-[12px] text-muted">Next</span>
            <span className="flex items-center justify-end gap-1.5 font-medium">
              {next.title} <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
            </span>
          </Link>
        )}
      </div>
    </div>
  );
}

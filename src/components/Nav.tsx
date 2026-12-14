"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { site } from "@/lib/site";
import { GitHubIcon } from "./icons";

const links = [
  { href: "/docs", label: "Docs" },
  { href: "/pricing", label: "Pricing" },
  { href: "/guides/webhooks", label: "Guides" },
];

export function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 transition-colors duration-300 ${
        scrolled ? "border-b border-border bg-paper/85 backdrop-blur-md" : "border-b border-transparent"
      }`}
    >
      <nav className="mx-auto flex h-16 max-w-[1248px] items-center justify-between px-5 md:px-8" aria-label="Main">
        <Link href="/" className="flex items-center gap-3" aria-label="Culvert home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img src="/brand/culvert-logo.svg" alt="Culvert" width={110} height={30} className="h-[26px] w-auto" />
          <span className="rounded-full bg-orange px-2 py-0.5 font-mono text-[11px] font-medium text-ink">Beta</span>
        </Link>

        <ul className="hidden items-center gap-8 text-[15px] md:flex">
          {links.map((l) => (
            <li key={l.href}>
              <Link href={l.href} className="text-ink/80 transition-colors hover:text-ink">
                {l.label}
              </Link>
            </li>
          ))}
          <li>
            <a
              href={site.github}
              className="flex items-center gap-1.5 text-ink/80 transition-colors hover:text-ink"
              aria-label="Culvert on GitHub"
            >
              <GitHubIcon className="size-[18px]" />
              GitHub
            </a>
          </li>
        </ul>

        <div className="hidden items-center gap-5 md:flex">
          <Link href="/login" className="text-[15px] text-ink/80 hover:text-ink">
            Log in
          </Link>
          <Link
            href="/signup"
            className="rounded-full bg-orange px-4 py-2 text-[15px] font-medium text-ink transition-colors hover:bg-orange-hover"
          >
            Get started
          </Link>
        </div>

        <button
          type="button"
          className="grid size-10 place-items-center rounded-full md:hidden"
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          onClick={() => setOpen((o) => !o)}
        >
          <span className="relative block h-3 w-5">
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 rotate-45" : "top-0"}`}
            />
            <span
              className={`absolute left-0 h-[1.5px] w-5 bg-ink transition-transform duration-300 ${open ? "top-1.5 -rotate-45" : "top-3"}`}
            />
          </span>
        </button>
      </nav>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
            className="overflow-hidden border-t border-border bg-paper md:hidden"
          >
            <ul className="flex flex-col gap-1 px-5 py-4 text-lg">
              {links.map((l) => (
                <li key={l.href}>
                  <Link href={l.href} className="block py-2" onClick={() => setOpen(false)}>
                    {l.label}
                  </Link>
                </li>
              ))}
              <li>
                <a href={site.github} className="block py-2">
                  GitHub
                </a>
              </li>
              <li>
                <Link href="/login" className="block py-2">
                  Log in
                </Link>
              </li>
              <li className="pt-2">
                <Link href="/signup" className="block rounded-full bg-orange px-4 py-3 text-center font-medium text-ink">
                  Get started
                </Link>
              </li>
            </ul>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  );
}

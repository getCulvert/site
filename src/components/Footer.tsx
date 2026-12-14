import Link from "next/link";
import { cacheLife } from "next/cache";
import { guides, site } from "@/lib/site";

const cols = [
  {
    title: "Product",
    links: [
      { href: "/pricing", label: "Pricing" },
      { href: "/docs", label: "Docs" },
      { href: "/changelog", label: "Changelog" },
      { href: site.statusUrl, label: "Status" },
    ],
  },
  { title: "Guides", links: guides.map((g) => ({ href: g.href, label: g.title })) },
  {
    title: "Legal",
    links: [
      { href: "/terms", label: "Terms" },
      { href: "/privacy", label: "Privacy" },
      { href: "/acceptable-use", label: "Acceptable use" },
      { href: "/abuse", label: "Report abuse" },
    ],
  },
  {
    title: "Community",
    links: [
      { href: site.github, label: "GitHub" },
      { href: site.xUrl, label: "X" },
      { href: site.discordUrl, label: "Discord [DISCORD_URL]" },
    ],
  },
];

// Cached at build/revalidate time, so the copyright year rolls over on the next deploy.
async function Year() {
  "use cache";
  cacheLife("days");
  return <>{new Date().getFullYear()}</>;
}

export function Footer() {
  return (
    <footer className="bg-ink text-paper">
      <div className="frame !border-[#2e2e33] px-5 pt-16 pb-10 md:px-10">
        <div className="grid gap-12 md:grid-cols-[1.2fr_repeat(4,1fr)]">
          <div>
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/brand/culvert-logo-on-dark.svg" alt="Culvert" className="h-7 w-auto" />
            <p className="mt-4 max-w-[240px] text-[15px] text-paper/70">Share localhost with the world.</p>
          </div>
          {cols.map((c) => (
            <div key={c.title}>
              <h3 className="text-sm font-semibold">{c.title}</h3>
              <ul className="mt-4 space-y-2.5 text-[14px]">
                {c.links.map((l) => (
                  <li key={l.label}>
                    {l.href.startsWith("/") ? (
                      <Link href={l.href} className="text-paper/70 transition-colors hover:text-paper">
                        {l.label}
                      </Link>
                    ) : (
                      <a href={l.href} className="text-paper/70 transition-colors hover:text-paper">
                        {l.label}
                      </a>
                    )}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
        <div className="mt-16 border-t border-[#2e2e33] pt-6 text-[13px] text-paper/60">
          Built by the Culvert team in Australia. © <Year /> Culvert.
        </div>
      </div>
    </footer>
  );
}

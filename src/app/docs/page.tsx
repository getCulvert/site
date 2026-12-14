import Link from "next/link";
import { docGroups, docs } from "@/lib/docs";
import { ArrowRight } from "@/components/icons";

export const metadata = {
  title: "Docs · Culvert",
  description: "Install the Culvert client, log in, and give your local app a public HTTPS URL.",
};

export default function DocsHome() {
  return (
    <>
      <h1 className="text-[38px] leading-[1.1] font-bold md:text-[48px]">Culvert docs</h1>
      <p className="mt-3 text-[18px] text-muted">Install the client, log in, and give your local app a public HTTPS URL.</p>

      <Link
        href="/docs/quickstart"
        className="card-wash group relative mt-10 block overflow-hidden rounded-2xl border border-border p-7 transition-colors hover:border-ink"
      >
        <div className="dots dots-orange mask-top-right pointer-events-none absolute inset-0" aria-hidden="true" />
        <div className="relative">
          <div className="font-mono text-[12px] text-muted">Start here</div>
          <div className="mt-2 flex items-center gap-2 text-[22px] font-semibold">
            Quickstart <ArrowRight className="size-5 transition-transform group-hover:translate-x-1" />
          </div>
          <code className="mt-4 inline-block rounded-lg bg-code-bg px-3 py-2 font-mono text-[13.5px] text-paper">
            <span className="text-orange">$</span> culvert http 3000
          </code>
        </div>
      </Link>

      {docGroups.map((g) => (
        <section key={g} className="mt-12">
          <h2 className="font-mono text-[12px] tracking-wider text-muted uppercase">{g}</h2>
          <ul className="mt-4 grid gap-3 sm:grid-cols-2">
            {docs
              .filter((d) => d.group === g)
              .map((d) => (
                <li key={d.slug}>
                  <Link
                    href={`/docs/${d.slug}`}
                    className="block h-full rounded-xl border border-border bg-white p-5 transition-colors hover:border-ink"
                  >
                    <span className="block font-semibold">{d.title}</span>
                    <span className="mt-1 block text-[14.5px] text-muted">{d.description}</span>
                  </Link>
                </li>
              ))}
          </ul>
        </section>
      ))}
    </>
  );
}

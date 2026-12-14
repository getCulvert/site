import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { Reveal } from "@/components/Reveal";
import { ArrowRight } from "@/components/icons";

export const metadata = {
  title: "Culvert vs ngrok: free plans compared",
  description: "A factual comparison of Culvert's and ngrok's free plans: bandwidth, tunnels, URL persistence, warning page, and TCP/UDP support.",
  alternates: { canonical: "/vs/ngrok" },
};

// ngrok values were read from https://ngrok.com/pricing on the date below. Re-check before publishing.
const LAST_CHECKED = "15 December 2026";

const rows: { k: string; culvert: string; ngrok: string }[] = [
  { k: "Price", culvert: "$0", ngrok: "$0, with $5 of one-time included usage" },
  { k: "Bandwidth", culvert: "10 GB/month", ngrok: "Up to 1 GB data transfer" },
  { k: "HTTP/S requests", culvert: "No separate request limit", ngrok: "Up to 20k" },
  { k: "Simultaneous tunnels", culvert: "4", ngrok: "Up to 3 online endpoints" },
  { k: "URL persistence", culvert: "Permanent subdomain, the same between restarts", ngrok: "1 assigned development domain per account" },
  { k: "Visitor warning page", culvert: "None", ngrok: "Interstitial page on HTTP/S endpoints" },
  { k: "TCP tunnels", culvert: "Coming soon", ngrok: "Yes, after credit card verification" },
  { k: "UDP tunnels", culvert: "Planned, not available yet", ngrok: "Not listed on the pricing page" },
  { k: "Custom domains on free plan", culvert: "No (planned for Pro)", ngrok: "No (Pay-as-you-go and up)" },
];

export default function VsNgrok() {
  return (
    <>
      <Nav />
      <main>
        <PageHero
          kicker="Comparison"
          title="Culvert vs ngrok"
          sub="How the free plans compare, from each product's published limits. ngrok is the established choice; here's where each one fits."
        />
        <div className="frame px-5 pb-24 md:px-10">
          <Reveal className="mx-auto max-w-[960px]">
            <p className="font-mono text-[13px] text-muted">
              Last checked: {LAST_CHECKED}. Source:{" "}
              <a href="https://ngrok.com/pricing" className="underline underline-offset-4">
                ngrok pricing page
              </a>
              .
            </p>
            <div className="mt-5 overflow-x-auto rounded-2xl border border-border bg-white">
              <table className="w-full min-w-[640px] text-left text-[15px]">
                <caption className="sr-only">Free-plan comparison of Culvert and ngrok</caption>
                <thead>
                  <tr className="border-b border-border bg-paper">
                    <th scope="col" className="w-[28%] px-5 py-4 font-semibold">Free plan</th>
                    <th scope="col" className="px-5 py-4 font-semibold">Culvert</th>
                    <th scope="col" className="px-5 py-4 font-semibold">ngrok</th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map((r) => (
                    <tr key={r.k} className="border-b border-border last:border-0">
                      <th scope="row" className="px-5 py-3.5 font-normal text-muted">{r.k}</th>
                      {[r.culvert, r.ngrok].map((v, i) => (
                        <td key={i} className={`px-5 py-3.5 ${v.startsWith("[") ? "font-mono text-[13px]" : ""}`}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <div className="mx-auto mt-20 grid max-w-[960px] gap-5 md:grid-cols-2">
            <Reveal>
              <div className="h-full rounded-2xl border border-border bg-white p-8">
                <h2 className="text-[22px] font-semibold">Where ngrok is stronger</h2>
                <ul className="mt-5 space-y-3 text-[16px] text-ink/85">
                  <li>A mature product, used in production by many teams for years.</li>
                  <li>Paid plans available today, including custom domains.</li>
                  <li>Enterprise features such as SSO, RBAC and SCIM, with HIPAA add-ons.</li>
                  <li>Wildcard endpoints, mutual TLS and load balancing on paid plans.</li>
                </ul>
              </div>
            </Reveal>
            <Reveal delay={0.1}>
              <div className="card-wash relative h-full overflow-hidden rounded-2xl border border-border p-8">
                <div className="dots dots-orange mask-top-right pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <h2 className="text-[22px] font-semibold">Where Culvert fits</h2>
                  <ul className="mt-5 space-y-3 text-[16px] text-ink/85">
                    <li>No warning page in front of your app on the free plan.</li>
                    <li>A subdomain that stays the same between restarts.</li>
                    <li>An open-source, MIT-licensed client you can read.</li>
                    <li>Built for development, demos, webhooks and homelabs.</li>
                  </ul>
                  <p className="mt-6 text-[14px] text-muted">Culvert is in public beta.</p>
                </div>
              </div>
            </Reveal>
          </div>

          <Reveal className="mt-16 text-center">
            <Link
              href="/signup"
              className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 font-medium text-ink hover:bg-orange-hover"
            >
              Try Culvert free <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}

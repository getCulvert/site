import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { PageHero } from "@/components/PageHero";
import { PricingCards } from "@/components/PricingCards";
import { Faq } from "@/components/Faq";
import { Reveal } from "@/components/Reveal";

export const metadata = {
  title: "Pricing · Culvert",
  description: "Culvert has a free plan with a permanent subdomain and no warning page. Pro is coming soon.",
  alternates: { canonical: "/pricing" },
};

const rows: [string, string, string][] = [
  ["Active tunnels", "4", "50"],
  ["Bandwidth", "10 GB/month", "100 GB/month"],
  ["Reserved subdomains", "2", "15"],
  ["Permanent subdomain", "✓", "✓"],
  ["No visitor warning page", "✓", "✓"],
  ["Automatic HTTPS", "✓", "✓"],
  ["Request inspector", "✓", "✓"],
  ["HTTP tunnels", "✓", "✓"],
  ["TCP tunnels", "Coming soon", "Coming soon"],
  ["Custom domains", "—", "5"],
  ["Open-source client (MIT)", "✓", "✓"],
];

export default function PricingPage() {
  return (
    <>
      <Nav />
      <main>
        <PageHero kicker="Pricing" title="Start free." sub="A permanent subdomain, no warning page and automatic HTTPS on the free plan. Pro adds custom domains and higher limits." />
        <div className="frame px-5 pb-24 md:px-10">
          <div className="-mt-8">
            <PricingCards />
          </div>
          <p className="mt-8 text-center text-[15px] text-muted">
            We&apos;ll give at least 30 days&apos; notice before reducing free-plan limits.
          </p>

          <Reveal className="mx-auto mt-24 max-w-[920px]">
            <h2 className="text-[30px] font-semibold md:text-[36px]">Compare plans</h2>
            <div className="mt-8 overflow-x-auto rounded-2xl border border-border bg-white">
              <table className="w-full min-w-[520px] text-left text-[15px]">
                <thead>
                  <tr className="border-b border-border bg-paper">
                    <th className="px-5 py-4 font-semibold">Feature</th>
                    <th className="px-5 py-4 font-semibold">Free</th>
                    <th className="px-5 py-4 font-semibold">
                      Pro <span className="ml-1 rounded-full bg-ink px-2 py-0.5 text-[11px] font-medium text-paper">Coming soon</span>
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {rows.map(([f, a, b]) => (
                    <tr key={f} className="border-b border-border last:border-0">
                      <td className="px-5 py-3.5 text-muted">{f}</td>
                      {[a, b].map((v, i) => (
                        <td key={i} className={`px-5 py-3.5 ${v.startsWith("[") ? "font-mono text-[13px]" : "font-medium"}`}>
                          {v}
                        </td>
                      ))}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </Reveal>

          <Reveal className="mx-auto mt-24 max-w-[760px]">
            <h2 className="mb-6 text-[30px] font-semibold md:text-[36px]">Questions</h2>
            <Faq
              items={[
                {
                  q: "Do I need a credit card for the free plan?",
                  a: "No. Sign up, install the client and start a tunnel.",
                },
                {
                  q: "Will the free plan limits change?",
                  a: "They might. If we reduce free-plan limits, we'll give at least 30 days' notice first.",
                },
                {
                  q: "When will Pro be available?",
                  a: "Billing isn't live yet. Join the waitlist on the Pro card and we'll email you when it is.",
                },
                {
                  q: "What happens if I hit a limit?",
                  a: (
                    <>
                      See <Link href="/docs/limits" className="underline">Limits and fair use</Link> in the docs.
                    </>
                  ),
                },
              ]}
            />
          </Reveal>
        </div>
      </main>
      <Footer />
    </>
  );
}

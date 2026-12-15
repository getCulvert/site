import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { HeroDemo } from "@/components/HeroDemo";
import { InstallTabs, CopyButton } from "@/components/InstallTabs";
import { TunnelDiagram } from "@/components/TunnelDiagram";
import { FeatureVisual } from "@/components/FeatureVisual";
import { PricingCards } from "@/components/PricingCards";
import { FadeIn, Reveal, WordsIn } from "@/components/Reveal";
import { AgentIcon, ArrowRight, GitHubIcon, ServerIcon, ShareIcon, WebhookIcon } from "@/components/icons";
import { site } from "@/lib/site";

function Divider({ dark }: { dark?: boolean }) {
  return (
    <div className={`divider ${dark ? "divider-dark" : ""}`} aria-hidden="true">
      <div className="frame" />
    </div>
  );
}

function SectionHead({ kicker, title, sub }: { kicker?: string; title: React.ReactNode; sub?: string }) {
  return (
    <Reveal className="mx-auto max-w-[720px] text-center">
      {kicker && <div className="mb-4 font-mono text-[13px] text-muted">{kicker}</div>}
      <h2 className="text-[34px] leading-[1.1] font-semibold md:text-[48px]">{title}</h2>
      {sub && <p className="mt-5 text-[18px] text-muted">{sub}</p>}
    </Reveal>
  );
}

const features = [
  { kind: "subdomain", title: "Permanent subdomain", copy: "Your URL stays the same between restarts, on the free plan too." },
  { kind: "nowarning", title: "No warning page", copy: "Visitors see your app, not an interstitial." },
  { kind: "https", title: "Automatic HTTPS", copy: "Every tunnel gets a valid certificate on *.culvert.app." },
  { kind: "inspector", title: "Request inspector", copy: "See every request at localhost:4040 and replay it with one click." },
  { kind: "http", title: "HTTP tunnels", copy: "Web apps, APIs, webhooks and dev servers, each on its own HTTPS URL." },
  { kind: "oss", title: "Open-source client", copy: "MIT-licensed. Read exactly what runs on your machine." },
];

const useCases = [
  {
    icon: WebhookIcon,
    title: "Test webhooks locally",
    copy: "Point Stripe or GitHub at a stable URL that forwards to your laptop.",
    href: "/guides/webhooks",
    tags: ["Stripe", "GitHub", "Shopify", "Discord", "Twilio"],
  },
  {
    icon: ShareIcon,
    title: "Share your work",
    copy: "Send a client a live link instead of a screen recording.",
    href: "/guides/share-localhost",
    tags: ["Client previews", "Teammates", "QA on a phone"],
  },
  {
    icon: ServerIcon,
    title: "Reach your homelab",
    copy: "Expose a self-hosted app from behind CGNAT without touching your router.",
    href: "/guides/homelab",
    tags: ["CGNAT", "No port forwarding", "Self-hosted"],
  },
  {
    icon: AgentIcon,
    title: "Connect AI agents",
    copy: "Give your local MCP server or API a public URL that AI tools can reach.",
    href: "/guides/mcp",
    tags: ["MCP servers", "Local APIs", "Agents"],
  },
];

const marquee = [
  "Stripe webhooks",
  "GitHub webhooks",
  "Shopify apps",
  "Discord bots",
  "Twilio callbacks",
  "MCP servers",
  "Home servers",
  "Client previews",
];

const jsonLd = {
  "@context": "https://schema.org",
  "@type": "SoftwareApplication",
  name: "Culvert",
  applicationCategory: "DeveloperApplication",
  operatingSystem: "macOS, Windows, Linux",
  description: "Public HTTPS URLs for your local apps. Permanent subdomain, no warning page, open-source client.",
  offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
};

export default function Home() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }} />
      <Nav />
      <main>
        {/* 4.1 Hero */}
        <section className="relative overflow-hidden">
          <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="dots dots-fine mask-hero pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="frame px-5 pt-16 pb-20 md:px-10 md:pt-24">
            <div className="relative mx-auto max-w-[860px] text-center">
              <FadeIn>
                <a
                  href={site.github}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-3 py-1 text-[13px] text-ink/80 transition-colors hover:border-ink/30"
                >
                  <span className="rounded-full bg-orange px-1.5 font-mono text-[11px] font-medium text-ink">Beta</span>
                  Open-source client, MIT licensed
                  <ArrowRight className="size-3.5" />
                </a>
              </FadeIn>
              <h1 className="mt-7 text-[44px] leading-[1.02] font-bold sm:text-[64px] md:text-[80px]">
                <WordsIn text="Share localhost" delay={0.1} />
                <br />
                <WordsIn text="with the world." delay={0.25} />
              </h1>
              <FadeIn delay={0.45}>
                <p className="mx-auto mt-6 max-w-[560px] text-[18px] text-muted md:text-[20px]">
                  Public HTTPS URLs for your local apps. Permanent subdomain, no warning page, open-source client.
                </p>
              </FadeIn>
              <FadeIn delay={0.55} className="mt-9 flex flex-wrap items-center justify-center gap-3">
                <Link
                  href="/signup"
                  className="group inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 text-[16px] font-medium text-ink transition-colors hover:bg-orange-hover"
                >
                  Get started free
                  <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
                </Link>
                <a
                  href={site.github}
                  className="inline-flex items-center gap-2 rounded-full border border-border bg-white px-6 py-3 text-[16px] font-medium transition-colors hover:border-ink/40"
                >
                  <GitHubIcon className="size-4" />
                  View on GitHub
                </a>
              </FadeIn>
              <FadeIn delay={0.65}>
                <p className="mt-5 text-[13px] text-muted">Free plan · No credit card · macOS, Windows, Linux</p>
              </FadeIn>
            </div>

            <FadeIn delay={0.8} className="relative mt-16 md:mt-20">
              <div
                className="dots dots-orange mask-halo pointer-events-none absolute -inset-x-10 -top-20 -bottom-10 md:-inset-x-24"
                aria-hidden="true"
              />
              <HeroDemo />
            </FadeIn>
          </div>
        </section>

        {/* Marquee of what people point at localhost */}
        <Divider />
        <div className="frame overflow-hidden py-6">
          <div className="flex w-max marquee gap-10 pr-10 font-mono text-[14px] text-muted" aria-hidden="true">
            {[...marquee, ...marquee].map((m, i) => (
              <span key={i} className="flex items-center gap-10 whitespace-nowrap">
                {m}
                <span className="size-1.5 bg-border" />
              </span>
            ))}
          </div>
          <p className="sr-only">Use Culvert for {marquee.join(", ")}.</p>
        </div>

        {/* 4.2 Install strip */}
        <Divider />
        <section className="frame px-5 py-24 md:px-10 md:py-32" id="install">
          <div className="grid items-center gap-14 lg:grid-cols-2">
            <Reveal>
              <div className="mb-4 font-mono text-[13px] text-muted">Install</div>
              <h2 className="text-[34px] leading-[1.1] font-semibold md:text-[48px]">
                One command.
                <br />A public URL.
              </h2>
              <p className="mt-5 max-w-[460px] text-[18px] text-muted">
                Install the client, run <code className="font-mono text-[16px] text-ink">culvert http 3000</code>, and
                your local app is on the internet over HTTPS. The client dials out, so there are no ports to open.
              </p>
              <div className="mt-8">
                <InstallTabs />
              </div>
              {/* TODO for owner: confirm every install command and package name before launch. */}
            </Reveal>
            <Reveal delay={0.15}>
              <TunnelDiagram />
            </Reveal>
          </div>
        </section>

        {/* 4.3 Features */}
        <Divider />
        <section className="frame px-5 py-24 md:px-10 md:py-32" id="features">
          <SectionHead
            kicker="Features"
            title={
              <>
                The free plan
                <br />
                developers wanted.
              </>
            }
            sub="A URL that stays put, no page in front of your app, and a client you can read."
          />
          <ul className="mt-16 grid gap-x-6 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
            {features.map((f, i) => (
              <Reveal as="li" key={f.title} delay={(i % 3) * 0.08} className="group">
                <div className="transition-transform duration-500 ease-out-expo group-hover:-translate-y-1">
                  <FeatureVisual kind={f.kind} />
                </div>
                <div className="mt-5 flex items-center gap-2">
                  <h3 className="text-[17px] font-semibold">{f.title}</h3>
                </div>
                <p className="mt-1.5 text-[15.5px] text-muted">{f.copy}</p>
              </Reveal>
            ))}
          </ul>
        </section>

        {/* 4.4 Use cases */}
        <Divider />
        <section className="frame px-5 py-24 md:px-10 md:py-32" id="use-cases">
          <SectionHead kicker="Use cases" title="What people tunnel." />
          <div className="mt-16 grid gap-5 md:grid-cols-2">
            {useCases.map((u, i) => (
              <Reveal key={u.title} delay={(i % 2) * 0.1}>
                <Link
                  href={u.href}
                  className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-border bg-white p-7 transition-colors duration-300 hover:border-ink md:p-9"
                >
                  <div
                    className="dots dots-orange mask-top-right pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
                    aria-hidden="true"
                  />
                  <div className="relative flex items-start justify-between">
                    <div className="grid size-12 place-items-center rounded-xl bg-paper text-ink transition-colors duration-300 group-hover:bg-ink group-hover:text-paper">
                      <u.icon className="size-6" />
                    </div>
                    <ArrowRight className="size-5 -translate-x-2 text-ink opacity-0 transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100" />
                  </div>
                  <h3 className="mt-8 text-[24px] font-semibold">{u.title}</h3>
                  <p className="mt-2 text-[16px] text-muted">{u.copy}</p>
                  <div className="mt-6 flex flex-wrap gap-2">
                    {u.tags.map((t) => (
                      <span key={t} className="rounded-full bg-paper px-3 py-1 font-mono text-[12px] text-muted">
                        {t}
                      </span>
                    ))}
                  </div>
                  <span className="mt-6 text-[14px] font-medium underline-offset-4 group-hover:underline">Read the guide</span>
                </Link>
              </Reveal>
            ))}
          </div>
        </section>

        {/* 4.5 Pricing preview */}
        <Divider />
        <section className="frame px-5 py-24 md:px-10 md:py-32" id="pricing">
          <SectionHead kicker="Pricing" title="Simple pricing." sub="Start on the free plan. Pro adds custom domains and higher limits." />
          <PricingCards />
          <Reveal className="mt-8 text-center">
            <p className="text-[15px] text-muted">
              We&apos;ll give at least 30 days&apos; notice before reducing free-plan limits.
            </p>
            <Link href="/pricing" className="mt-3 inline-flex items-center gap-1.5 text-[15px] font-medium hover:underline">
              Full pricing <ArrowRight className="size-4" />
            </Link>
          </Reveal>
        </section>

        {/* 4.6 Roadmap */}
        <Divider />
        <section className="frame px-5 py-14 md:px-10">
          <Reveal className="flex flex-col items-center gap-5 md:flex-row md:justify-between">
            <div>
              <h2 className="text-[22px] font-semibold">Coming next</h2>
              <p className="text-[14px] text-muted">Planned, not available yet.</p>
            </div>
            <ul className="flex flex-wrap justify-center gap-2">
              {["TCP tunnels", "UDP tunnels", "Custom domains", "Teams", "Private networking"].map((r) => (
                <li
                  key={r}
                  className="rounded-full border border-dashed border-muted/40 px-4 py-1.5 text-[14px] text-muted"
                >
                  {r}
                </li>
              ))}
            </ul>
          </Reveal>
        </section>

        {/* 4.7 Trust */}
        <Divider />
        <section className="frame px-5 py-24 md:px-10 md:py-32" id="trust">
          <div className="grid gap-14 lg:grid-cols-[1fr_1.3fr]">
            <Reveal>
              <div className="mb-4 font-mono text-[13px] text-muted">Trust</div>
              <h2 className="text-[34px] leading-[1.1] font-semibold md:text-[48px]">Built in the open.</h2>
              <p className="mt-5 max-w-[420px] text-[18px] text-muted">
                Built by the Culvert team in Australia.
              </p>
            </Reveal>
            <ul className="grid gap-px overflow-hidden rounded-2xl border border-border bg-border sm:grid-cols-2">
              {[
                {
                  t: "Open-source client",
                  d: "The client is on GitHub under the MIT licence.",
                  link: { href: site.github, label: "getCulvert/Culvert" },
                },
                { t: "Where traffic goes", d: "Edge servers in Sydney, Australia." },
                {
                  t: "What we log",
                  d: "Account details and tunnel metadata, with request logs kept for 7 days for abuse handling.",
                  link: { href: "/privacy", label: "Privacy policy" },
                },
                { t: "Status", d: "Live service status.", link: { href: site.statusUrl, label: "Status page" } },
              ].map((x, i) => (
                <Reveal as="li" key={x.t} delay={i * 0.06} className="bg-white p-7">
                  <h3 className="text-[17px] font-semibold">{x.t}</h3>
                  <p className="mt-2 text-[15.5px] text-muted">{x.d}</p>
                  {x.link && (
                    <a
                      href={x.link.href}
                      className="mt-4 inline-flex items-center gap-1.5 text-[14px] font-medium hover:underline"
                    >
                      {x.link.label} <ArrowRight className="size-3.5" />
                    </a>
                  )}
                </Reveal>
              ))}
            </ul>
          </div>
        </section>

        {/* 4.8 Final CTA */}
        <section className="relative overflow-hidden bg-ink text-paper">
          <div className="cta-wash pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="dots dots-orange mask-bottom pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="frame relative !border-[#2e2e33] px-5 py-28 text-center md:px-10 md:py-36">
            <Reveal>
              <h2 className="mx-auto max-w-[760px] text-[38px] leading-[1.05] font-semibold md:text-[60px]">
                Get your first tunnel in 30 seconds.
              </h2>
            </Reveal>
            <Reveal delay={0.1} className="mx-auto mt-10 flex max-w-[420px] items-center justify-between rounded-xl border border-[#2e2e33] bg-black/20 py-2 pr-2 pl-5">
              <code className="font-mono text-[15px]">
                <span className="text-orange">$</span> npx @getculvert/culvert http 3000
              </code>
              <CopyButton text="npx @getculvert/culvert http 3000" />
            </Reveal>
            <Reveal delay={0.2} className="mt-10">
              <Link
                href="/signup"
                className="group inline-flex items-center gap-2 rounded-full bg-orange px-7 py-3.5 text-[16px] font-medium text-ink transition-colors hover:bg-orange-hover"
              >
                Get started free
                <ArrowRight className="size-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </Reveal>
          </div>
        </section>
        <Divider dark />
      </main>
      <Footer />
    </>
  );
}

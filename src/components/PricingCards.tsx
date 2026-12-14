import Link from "next/link";
import { Reveal } from "./Reveal";
import { WaitlistForm } from "./WaitlistForm";

export function PricingCards() {
  return (
    <div className="mx-auto mt-16 grid max-w-[920px] gap-5 md:grid-cols-2">
      <Reveal>
        <div className="flex h-full flex-col rounded-2xl border border-border bg-white p-8">
          <h3 className="text-[20px] font-semibold">Free</h3>
          <div className="mt-4 font-display text-[48px] font-semibold leading-none">$0</div>
          <div className="mt-1 text-[14px] text-muted">No credit card</div>
          <PlanRows
            rows={[
              ["Active tunnels", "4"],
              ["Bandwidth", "10 GB/month"],
              ["Reserved subdomains", "2"],
              ["Custom domains", "—"],
              ["Request inspector", "✓"],
            ]}
          />
          <Link
            href="/signup"
            className="mt-8 rounded-full bg-orange px-5 py-3 text-center font-medium text-ink transition-colors hover:bg-orange-hover"
          >
            Get started free
          </Link>
        </div>
      </Reveal>
      <Reveal delay={0.1}>
        <div className="card-wash relative flex h-full flex-col overflow-hidden rounded-2xl border border-ink p-8">
          <div className="dots dots-orange mask-top-right pointer-events-none absolute inset-0" aria-hidden="true" />
          <div className="relative flex h-full flex-col">
          <div className="flex items-center justify-between">
            <h3 className="text-[20px] font-semibold">Pro</h3>
            <span className="rounded-full bg-ink px-2.5 py-0.5 text-[12px] font-medium text-paper">Coming soon</span>
          </div>
          <div className="mt-4 font-display text-[48px] font-semibold leading-none">
            $8<span className="text-[16px] font-normal text-muted"> USD/month</span>
          </div>
          <div className="mt-1 text-[14px] text-muted">billing isn&apos;t live yet</div>
          <PlanRows
            rows={[
              ["Active tunnels", "50"],
              ["Bandwidth", "100 GB/month"],
              ["Reserved subdomains", "15"],
              ["Custom domains", "5"],
              ["Request inspector", "✓"],
            ]}
          />
          <div className="mt-8">
            <WaitlistForm />
          </div>
          </div>
        </div>
      </Reveal>
    </div>
  );
}

function PlanRows({ rows }: { rows: [string, string][] }) {
  return (
    <dl className="mt-8 divide-y divide-border border-y border-border text-[15px]">
      {rows.map(([k, v]) => (
        <div key={k} className="flex justify-between gap-4 py-3">
          <dt className="text-muted">{k}</dt>
          <dd className={v.startsWith("[") ? "font-mono text-[13px]" : "font-medium"}>{v}</dd>
        </div>
      ))}
    </dl>
  );
}

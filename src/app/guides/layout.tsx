import Link from "next/link";
import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { GuideNav } from "@/components/GuideNav";
import { ArrowRight } from "@/components/icons";

export default function GuideLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <div className="relative overflow-hidden">
        <div className="hero-wash pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden="true" />
        <div className="dots dots-fine mask-hero pointer-events-none absolute inset-x-0 top-0 h-[420px]" aria-hidden="true" />
        <div className="frame relative px-5 pt-14 pb-24 md:px-10 md:pt-20">
          <div className="grid gap-12 lg:grid-cols-[minmax(0,1fr)_260px]">
            <article className="min-w-0 max-w-[760px]">
              <div className="font-mono text-[13px] text-muted">Guide</div>
              <div className="mt-4">{children}</div>

              <div className="relative mt-16 overflow-hidden rounded-2xl bg-ink p-8 text-paper md:p-10">
                <div className="cta-wash pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="dots dots-orange mask-bottom pointer-events-none absolute inset-0" aria-hidden="true" />
                <div className="relative">
                  <h2 className="text-[28px] font-semibold">Get your first tunnel in 30 seconds.</h2>
                  <code className="mt-5 inline-block font-mono text-[14px]">
                    <span className="text-orange">$</span> npx @getculvert/culvert http 3000
                  </code>
                  <div className="mt-6">
                    <Link
                      href="/signup"
                      className="inline-flex items-center gap-2 rounded-full bg-orange px-6 py-3 font-medium text-ink hover:bg-orange-hover"
                    >
                      Get started free <ArrowRight className="size-4" />
                    </Link>
                  </div>
                </div>
              </div>
            </article>
            <GuideNav />
          </div>
        </div>
      </div>
      <Footer />
    </>
  );
}

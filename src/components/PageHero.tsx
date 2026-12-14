import { FadeIn, WordsIn } from "./Reveal";

/** Gradient + dotted header used at the top of inner pages. */
export function PageHero({ kicker, title, sub, children }: { kicker?: string; title: string; sub?: string; children?: React.ReactNode }) {
  return (
    <section className="relative overflow-hidden">
      <div className="hero-wash pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="dots dots-fine mask-hero pointer-events-none absolute inset-0" aria-hidden="true" />
      <div className="frame relative px-5 pt-20 pb-16 text-center md:px-10 md:pt-28">
        {kicker && (
          <FadeIn>
            <div className="font-mono text-[13px] text-muted">{kicker}</div>
          </FadeIn>
        )}
        <h1 className="mx-auto mt-4 max-w-[860px] text-[42px] leading-[1.05] font-bold md:text-[64px]">
          <WordsIn text={title} />
        </h1>
        {sub && (
          <FadeIn delay={0.3}>
            <p className="mx-auto mt-6 max-w-[600px] text-[18px] text-muted md:text-[19px]">{sub}</p>
          </FadeIn>
        )}
        {children}
      </div>
    </section>
  );
}

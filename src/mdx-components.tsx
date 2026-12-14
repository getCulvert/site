import type { MDXComponents } from "mdx/types";
import Link from "next/link";
import { CodeBlock } from "@/components/CodeBlock";

function slugify(children: React.ReactNode): string {
  const text = typeof children === "string" ? children : Array.isArray(children) ? children.join("") : "";
  return text
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/(^-|-$)/g, "");
}

const components: MDXComponents = {
  h1: (p) => <h1 className="text-[38px] leading-[1.1] font-bold md:text-[48px]" {...p} />,
  h2: ({ children, ...p }) => (
    <h2 id={slugify(children)} className="mt-14 mb-4 scroll-mt-24 text-[26px] leading-tight font-semibold" {...p}>
      {children}
    </h2>
  ),
  h3: ({ children, ...p }) => (
    <h3 id={slugify(children)} className="mt-10 mb-3 scroll-mt-24 text-[19px] font-semibold" {...p}>
      {children}
    </h3>
  ),
  p: (p) => <p className="my-4 text-[16.5px] leading-[1.7] text-ink/85" {...p} />,
  a: ({ href = "", ...p }) =>
    href.startsWith("/") || href.startsWith("#") ? (
      <Link href={href} className="font-medium underline decoration-orange decoration-2 underline-offset-4 hover:decoration-ink" {...p} />
    ) : (
      <a href={href} className="font-medium underline decoration-orange decoration-2 underline-offset-4 hover:decoration-ink" {...p} />
    ),
  ul: (p) => <ul className="my-4 list-disc space-y-2 pl-6 text-[16.5px] text-ink/85 marker:text-muted" {...p} />,
  ol: (p) => <ol className="my-4 list-decimal space-y-2 pl-6 text-[16.5px] text-ink/85 marker:text-muted" {...p} />,
  li: (p) => <li className="pl-1 leading-[1.7]" {...p} />,
  strong: (p) => <strong className="font-semibold text-ink" {...p} />,
  hr: () => <hr className="my-12 border-border" />,
  code: (p) => <code className="rounded-md border border-border bg-white px-1.5 py-0.5 font-mono text-[0.88em]" {...p} />,
  pre: (p) => <CodeBlock {...p} />,
  blockquote: (p) => (
    <blockquote
      className="card-wash my-6 rounded-xl border border-border px-5 py-1 text-[15.5px] [&_p]:my-3 [&_p]:text-ink/80"
      {...p}
    />
  ),
  table: (p) => (
    <div className="my-6 overflow-x-auto rounded-xl border border-border bg-white">
      <table className="w-full min-w-[520px] border-collapse text-left text-[14.5px]" {...p} />
    </div>
  ),
  th: (p) => <th className="border-b border-border bg-paper px-4 py-3 font-semibold" {...p} />,
  td: (p) => <td className="border-b border-border px-4 py-3 align-top text-ink/85" {...p} />,
};

export function useMDXComponents(): MDXComponents {
  return components;
}

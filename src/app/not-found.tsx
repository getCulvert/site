import Link from "next/link";
import { ProseShell } from "@/components/ProseShell";

export default function NotFound() {
  return (
    <ProseShell>
      <div className="py-16 text-center">
        <div className="font-mono text-[14px] text-muted">
          <span className="text-orange">$</span> curl -I this-page → 404
        </div>
        <h1 className="mt-6 text-[44px] font-bold md:text-[60px]">Nothing at this URL.</h1>
        <p className="mt-4 text-[18px] text-muted">The page moved or never existed.</p>
        <Link href="/" className="mt-8 inline-block rounded-full bg-orange px-6 py-3 font-medium text-ink hover:bg-orange-hover">
          Back home
        </Link>
      </div>
    </ProseShell>
  );
}

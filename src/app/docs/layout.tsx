import { Nav } from "@/components/Nav";
import { Footer } from "@/components/Footer";
import { DocsSidebar } from "@/components/docs/DocsSidebar";
import { DocsFooterNav } from "@/components/docs/DocsFooterNav";

export default function DocsLayout({ children }: { children: React.ReactNode }) {
  return (
    <>
      <Nav />
      <div className="frame px-5 md:px-10">
        <div className="grid gap-8 pt-8 lg:grid-cols-[250px_minmax(0,1fr)] lg:gap-14 lg:pt-0">
          <DocsSidebar />
          <article className="min-w-0 max-w-[760px] pb-24 lg:pt-12">
            {/* TODO for owner: remove once every command, flag and path is checked against the real CLI. */}
            <div className="mb-8 rounded-lg border border-dashed border-muted/50 bg-white px-4 py-2.5 font-mono text-[12.5px] text-muted">
              Draft: commands and flags describe the intended interface. Confirm against the real CLI before launch.
            </div>
            {children}
            <DocsFooterNav />
          </article>
        </div>
      </div>
      <Footer />
    </>
  );
}

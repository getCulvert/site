import { Nav } from "./Nav";
import { Footer } from "./Footer";

export function ProseShell({ children, template }: { children: React.ReactNode; template?: boolean }) {
  return (
    <>
      <Nav />
      <div className="relative overflow-hidden">
        <div className="hero-wash pointer-events-none absolute inset-x-0 top-0 h-[360px]" aria-hidden="true" />
        <div className="dots dots-fine mask-hero pointer-events-none absolute inset-x-0 top-0 h-[360px]" aria-hidden="true" />
        <main className="frame relative px-5 pt-16 pb-24 md:px-10 md:pt-24">
          <div className="mx-auto max-w-[760px]">
            {template && (
              <div className="mb-10 rounded-lg border border-dashed border-muted/50 bg-white px-4 py-3 text-[14px] text-muted">
                Template — to be reviewed before launch.
              </div>
            )}
            {children}
          </div>
        </main>
      </div>
      <Footer />
    </>
  );
}

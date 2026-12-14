import { ProseShell } from "@/components/ProseShell";

export default function LegalLayout({ children }: { children: React.ReactNode }) {
  return <ProseShell template>{children}</ProseShell>;
}

import { SiteFooter, TopNav } from "@/components/ui/landing-page";

// Inner pages share the homepage's menu bar, footer and light style.
export default function PagesLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex min-h-screen flex-col" style={{ background: "#f0f2f5", color: "#0d1117" }}>
      <TopNav />
      <main className="flex-1">{children}</main>
      <SiteFooter />
    </div>
  );
}

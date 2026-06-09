import { ReactNode } from "react";
import { SiteFooter } from "@/components/site/footer";
import { SiteHeader } from "@/components/site/header";
import { getSettings } from "@/lib/data";

export async function PageShell({ children }: { children: ReactNode }) {
  const settings = await getSettings();

  return (
    <div className="min-h-screen bg-background text-foreground">
      <SiteHeader settings={settings} />
      {children}
      <SiteFooter settings={settings} />
    </div>
  );
}

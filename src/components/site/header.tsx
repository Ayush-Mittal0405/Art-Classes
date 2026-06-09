import Link from "next/link";
import { Palette } from "lucide-react";
import { Button } from "@/components/ui/button";
import type { Settings } from "@/lib/types";

const nav = [
  ["Art Classes", "/art-classes"],
  ["Workshops", "/workshops"],
  ["Gallery", "/gallery"],
  ["About", "/about"],
  ["Contact", "/contact"],
];

export function SiteHeader({ settings }: { settings: Settings }) {
  return (
    <header className="sticky top-0 z-40 border-b border-border/70 bg-background/90 backdrop-blur">
      <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        <Link href="/" className="flex items-center gap-2 font-semibold">
          <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
            <Palette data-icon="inline-start" />
          </span>
          <span>{settings.institute_name}</span>
        </Link>
        <nav className="hidden items-center gap-6 text-sm font-medium text-muted-foreground md:flex">
          {nav.map(([label, href]) => (
            <Link key={href} href={href} className="transition hover:text-foreground">
              {label}
            </Link>
          ))}
        </nav>
        <Button asChild size="sm">
          <Link href="/art-classes">Book Demo</Link>
        </Button>
      </div>
    </header>
  );
}

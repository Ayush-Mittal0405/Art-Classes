import Link from "next/link";
import type { Settings } from "@/lib/types";

export function SiteFooter({ settings }: { settings: Settings }) {
  return (
    <footer className="border-t border-border bg-secondary/30">
      <div className="mx-auto grid max-w-7xl gap-8 px-4 py-10 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr] lg:px-8">
        <div className="flex flex-col gap-3">
          <h2 className="text-lg font-semibold">{settings.institute_name}</h2>
          <p className="max-w-md text-sm leading-6 text-muted-foreground">{settings.tagline}</p>
          <p className="text-sm text-muted-foreground">{settings.address}</p>
        </div>
        <div className="flex flex-col gap-2 text-sm">
          <Link href="/art-classes">Art Classes</Link>
          <Link href="/workshops">Workshops</Link>
          <Link href="/gallery">Gallery</Link>
          <Link href="/admin/login">Admin Login</Link>
        </div>
        <div className="flex flex-col gap-2 text-sm text-muted-foreground">
          <span>{settings.phone}</span>
          <span>{settings.email}</span>
          <Link href="/contact" className="text-foreground">
            Send inquiry
          </Link>
        </div>
      </div>
    </footer>
  );
}

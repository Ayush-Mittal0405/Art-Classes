import Link from "next/link";
import { ReactNode } from "react";
import { BarChart3, BookOpen, ImageIcon, Inbox, LogOut, MessageSquare, Palette, Settings, Users } from "lucide-react";
import { logoutAdmin } from "@/lib/auth-actions";
import { Button } from "@/components/ui/button";

const links = [
  ["Dashboard", "/admin", BarChart3],
  ["Classes", "/admin/classes", Palette],
  ["Workshops", "/admin/workshops", BookOpen],
  ["Gallery", "/admin/gallery", ImageIcon],
  ["Testimonials", "/admin/testimonials", MessageSquare],
  ["Inquiries", "/admin/inquiries", Inbox],
  ["Demo Requests", "/admin/demo-requests", Users],
  ["Workshop Registrations", "/admin/workshop-registrations", Users],
  ["Settings", "/admin/settings", Settings],
];

export function AdminShell({ children, email, demoMode }: { children: ReactNode; email: string; demoMode: boolean }) {
  return (
    <div className="min-h-screen bg-secondary/50">
      <aside className="fixed inset-y-0 left-0 hidden w-72 border-r border-border bg-card p-4 lg:block">
        <Link href="/admin" className="mb-6 flex items-center gap-2 text-lg font-semibold">
          <span className="grid size-9 place-items-center rounded-full bg-primary text-primary-foreground">
            <Palette data-icon="inline-start" />
          </span>
          Admin Studio
        </Link>
        <nav className="flex flex-col gap-1">
          {links.map(([label, href, Icon]) => (
            <Link key={href as string} href={href as string} className="flex items-center gap-3 rounded-md px-3 py-2 text-sm font-medium text-muted-foreground transition hover:bg-secondary hover:text-foreground">
              <Icon data-icon="inline-start" />
              {label as string}
            </Link>
          ))}
        </nav>
      </aside>
      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-border bg-background/90 px-4 py-3 backdrop-blur sm:px-6">
          <div className="flex items-center justify-between gap-4">
            <div>
              <p className="text-sm font-semibold">{email}</p>
              {demoMode ? <p className="text-xs text-muted-foreground">Demo mode: configure Supabase env vars to enforce auth.</p> : null}
            </div>
            <form action={logoutAdmin}>
              <Button variant="outline" size="sm">
                <LogOut data-icon="inline-start" />
                Logout
              </Button>
            </form>
          </div>
        </header>
        <main className="p-4 sm:p-6">{children}</main>
      </div>
    </div>
  );
}

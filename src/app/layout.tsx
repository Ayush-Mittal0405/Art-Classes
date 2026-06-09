import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "sonner";

export const metadata: Metadata = {
  metadataBase: new URL(process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000"),
  title: {
    default: "Artistry Institute | Art Classes & Workshops",
    template: "%s | Artistry Institute",
  },
  description:
    "Premium art classes and hands-on creative workshops with demo booking, WhatsApp follow-up, and workshop payment proof registration.",
  openGraph: {
    title: "Artistry Institute",
    description: "Create with confidence through guided art classes and focused workshops.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="flex min-h-full flex-col">
        {children}
        <Toaster richColors position="top-right" />
      </body>
    </html>
  );
}

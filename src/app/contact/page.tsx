import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageShell } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Contact Us",
  description: "Contact the institute for art classes, demo slots, and workshops.",
};

export default async function ContactPage() {
  const settings = await getSettings();

  return (
    <PageShell>
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading title="Contact us" description="Ask about classes, workshop seats, demo slots, timings, or materials." />
          <div className="mt-10 grid gap-8 lg:grid-cols-[0.9fr_1.1fr]">
            <Card>
              <CardHeader>
                <CardTitle>Institute details</CardTitle>
                <CardDescription>All details are editable from admin settings.</CardDescription>
              </CardHeader>
              <CardContent className="flex flex-col gap-3 text-sm text-muted-foreground">
                <span>{settings.phone}</span>
                <span>{settings.email}</span>
                <span>{settings.address}</span>
                <span>WhatsApp: +{settings.whatsapp_number}</span>
              </CardContent>
            </Card>
            <Card>
              <CardHeader>
                <CardTitle>Send inquiry</CardTitle>
                <CardDescription>We will reply with the best class or workshop option.</CardDescription>
              </CardHeader>
              <CardContent>
                <InquiryForm />
              </CardContent>
            </Card>
          </div>
          <div className="mt-8 overflow-hidden rounded-lg border border-border">
            <iframe
              src={settings.maps_embed_url}
              title="Institute location"
              className="h-80 w-full"
              loading="lazy"
            />
          </div>
        </div>
      </main>
    </PageShell>
  );
}

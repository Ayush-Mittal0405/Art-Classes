import Image from "next/image";
import { PageShell } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { getGallery, getSettings } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "About Us",
  description: "Learn about the institute, teaching style, and creative learning approach.",
};

export default async function AboutPage() {
  const [settings, gallery] = await Promise.all([getSettings(), getGallery()]);

  return (
    <PageShell>
      <main>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-10 lg:grid-cols-[0.95fr_1.05fr]">
            <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-border">
              <Image src={gallery[2]?.image_url ?? gallery[0]?.image_url} alt="Creative studio" fill className="object-cover" />
            </div>
            <div className="flex flex-col justify-center gap-6">
              <SectionHeading title={`About ${settings.institute_name}`} description={settings.tagline} />
              <p className="text-base leading-8 text-muted-foreground">
                We focus on compact, clear learning journeys. Before a student joins a demo class or a workshop,
                they can understand the art form, materials, session flow, instructor, timing, seats, and next
                step. Admins can update all of this from Supabase without changing code.
              </p>
              <div className="grid gap-4 md:grid-cols-3">
                {["Small batches", "Practical outcomes", "Clear guidance"].map((item) => (
                  <Card key={item}>
                    <CardHeader>
                      <CardTitle className="text-base">{item}</CardTitle>
                    </CardHeader>
                    <CardContent className="text-sm text-muted-foreground">
                      Designed for confident learning and simple follow-up.
                    </CardContent>
                  </Card>
                ))}
              </div>
            </div>
          </div>
        </section>
      </main>
    </PageShell>
  );
}

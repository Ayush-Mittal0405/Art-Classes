import Image from "next/image";
import { CheckCircle2, Clock, Users } from "lucide-react";
import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { PageShell } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { getArtClasses, getBatches } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Art Classes",
  description: "Explore art class types, learning outcomes, batches, and book a demo class.",
};

export default async function ArtClassesPage() {
  const [artClasses, batches] = await Promise.all([getArtClasses(), getBatches()]);

  return (
    <PageShell>
      <main>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title="Art classes that explain the craft first"
              description="Each program shows what students will learn, what materials are used, and how the demo class works before you submit details."
            />
            <div className="mt-10 grid gap-6">
              {artClasses.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative min-h-72">
                      <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="mb-4 flex flex-wrap gap-2">
                        <Badge>{item.art_type}</Badge>
                        <Badge>{item.skill_level}</Badge>
                        <Badge>{item.age_group}</Badge>
                      </div>
                      <CardTitle className="text-2xl">{item.title}</CardTitle>
                      <CardDescription className="mt-3 text-base">{item.short_intro}</CardDescription>
                      <div className="mt-6 grid gap-4 md:grid-cols-3">
                        <div className="flex items-center gap-2 text-sm">
                          <Clock data-icon="inline-start" />
                          {item.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users data-icon="inline-start" />
                          {item.seats} seats
                        </div>
                        <div className="text-sm font-medium">{item.fees_label}</div>
                      </div>
                      <div className="mt-6 grid gap-5 md:grid-cols-2">
                        <div>
                          <p className="font-semibold">What students learn</p>
                          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                            {item.learning_outcomes.map((outcome) => (
                              <li key={outcome} className="flex gap-2">
                                <CheckCircle2 data-icon="inline-start" className="text-primary" />
                                {outcome}
                              </li>
                            ))}
                          </ul>
                        </div>
                        <div>
                          <p className="font-semibold">Materials used</p>
                          <ul className="mt-3 flex flex-col gap-2 text-sm text-muted-foreground">
                            {item.materials.map((material) => (
                              <li key={material}>{material}</li>
                            ))}
                          </ul>
                        </div>
                      </div>
                      <p className="mt-6 text-sm text-muted-foreground">Instructor: {item.instructor}</p>
                    </div>
                  </div>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary/60 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-5xl">
            <DemoRequestForm artClasses={artClasses} batches={batches} />
          </div>
        </section>
      </main>
    </PageShell>
  );
}

import Image from "next/image";
import { CalendarDays, CheckCircle2, Clock, IndianRupee, Users } from "lucide-react";
import { WorkshopRegistrationForm } from "@/components/forms/workshop-registration-form";
import { PageShell } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Card, CardDescription, CardTitle } from "@/components/ui/card";
import { getSettings, getWorkshops } from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Workshops",
  description: "View upcoming art workshops, payment instructions, and register with payment proof.",
};

export default async function WorkshopsPage() {
  const [settings, workshops] = await Promise.all([getSettings(), getWorkshops()]);

  return (
    <PageShell>
      <main>
        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title="Workshops with clear steps before registration"
              description="Read what will happen in the session, pay by UPI, upload the screenshot, and continue to WhatsApp after submission."
            />
            <div className="mt-10 grid gap-6">
              {workshops.map((item) => (
                <Card key={item.id} className="overflow-hidden">
                  <div className="grid gap-0 lg:grid-cols-[0.9fr_1.1fr]">
                    <div className="relative min-h-72">
                      <Image src={item.image_url} alt={item.title} fill className="object-cover" />
                    </div>
                    <div className="p-6">
                      <div className="mb-4 flex flex-wrap gap-2">
                        <Badge>{formatDate(item.date)}</Badge>
                        <Badge>{formatCurrency(item.fees)}</Badge>
                        <Badge>{item.seats} seats</Badge>
                      </div>
                      <CardTitle className="text-2xl">{item.title}</CardTitle>
                      <CardDescription className="mt-3 text-base">{item.description}</CardDescription>
                      <div className="mt-6 grid gap-4 md:grid-cols-4">
                        <div className="flex items-center gap-2 text-sm">
                          <CalendarDays data-icon="inline-start" />
                          {formatDate(item.date)}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Clock data-icon="inline-start" />
                          {item.duration}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <IndianRupee data-icon="inline-start" />
                          {item.fees}
                        </div>
                        <div className="flex items-center gap-2 text-sm">
                          <Users data-icon="inline-start" />
                          {item.seats} seats
                        </div>
                      </div>
                      <div className="mt-6">
                        <p className="font-semibold">How the workshop will happen</p>
                        <ul className="mt-3 grid gap-2 text-sm text-muted-foreground md:grid-cols-2">
                          {item.what_to_expect.map((step) => (
                            <li key={step} className="flex gap-2">
                              <CheckCircle2 data-icon="inline-start" className="text-primary" />
                              {step}
                            </li>
                          ))}
                        </ul>
                      </div>
                      <div className="mt-6 rounded-lg bg-secondary p-4 text-sm text-muted-foreground">
                        <p className="font-semibold text-foreground">Payment before registration</p>
                        <p className="mt-1">{item.payment_instructions}</p>
                        <p className="mt-2 font-medium text-foreground">UPI ID: {item.upi_id}</p>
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
            <WorkshopRegistrationForm workshops={workshops} settings={settings} />
          </div>
        </section>
      </main>
    </PageShell>
  );
}

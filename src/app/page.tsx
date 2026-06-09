import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Award,
  Brush,
  CalendarDays,
  MessageCircle,
  Sparkles,
  Users,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { DemoRequestForm } from "@/components/forms/demo-request-form";
import { InquiryForm } from "@/components/forms/inquiry-form";
import { PageShell } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import {
  getArtClasses,
  getBatches,
  getGallery,
  getSettings,
  getTestimonials,
  getWorkshops,
} from "@/lib/data";
import { formatCurrency, formatDate } from "@/lib/utils";

export const dynamic = "force-dynamic";

const reasons: Array<[string, string, LucideIcon]> = [
  ["Experienced mentors", "Small batches led by artists who teach technique and creative thinking.", Users],
  ["Creative learning", "Students understand the art form before they start making final work.", Sparkles],
  ["Practical sessions", "Every program includes guided practice, feedback, and a visible outcome.", Brush],
  ["Certification", "Workshop learners receive participation certificates after completion.", Award],
];

export default async function Home() {
  const [settings, artClasses, workshops, batches, gallery, testimonials] = await Promise.all([
    getSettings(),
    getArtClasses(),
    getWorkshops(),
    getBatches(),
    getGallery(),
    getTestimonials(),
  ]);

  return (
    <PageShell>
      <main>
        <section className="relative overflow-hidden">
          <div className="mx-auto grid max-w-7xl gap-10 px-4 py-16 sm:px-6 md:grid-cols-[1fr_0.9fr] md:py-24 lg:px-8">
            <div className="flex flex-col justify-center gap-7">
              <h1 className="max-w-3xl text-5xl font-semibold tracking-tight text-balance md:text-7xl">
                {settings.institute_name}
              </h1>
              <p className="max-w-2xl text-xl leading-8 text-muted-foreground">{settings.tagline}</p>
              <div className="flex flex-col gap-3 sm:flex-row">
                <Button asChild size="lg">
                  <Link href="/art-classes">
                    Explore Art Classes
                    <ArrowRight data-icon="inline-end" />
                  </Link>
                </Button>
                <Button asChild variant="outline" size="lg">
                  <Link href="/workshops">Book a Workshop</Link>
                </Button>
              </div>
              <div className="grid max-w-xl grid-cols-3 gap-3">
                {["Demo first", "UPI proof", "WhatsApp follow-up"].map((item) => (
                  <div key={item} className="rounded-lg border border-border bg-card p-3 text-sm font-medium">
                    {item}
                  </div>
                ))}
              </div>
            </div>
            <div className="relative min-h-[420px] overflow-hidden rounded-lg border border-border bg-secondary">
              <Image
                src={artClasses[0]?.image_url ?? gallery[0]?.image_url}
                alt="Students learning art in a creative studio"
                fill
                priority
                className="object-cover"
              />
              <div className="absolute inset-x-4 bottom-4 rounded-lg border border-white/40 bg-white/80 p-4 shadow-xl backdrop-blur">
                <div className="flex items-center justify-between gap-4">
                  <div>
                    <p className="text-sm font-semibold">Next demo batch</p>
                    <p className="text-sm text-muted-foreground">{batches[0]?.timing}</p>
                  </div>
                  <Badge>{batches[0]?.seats_available} seats</Badge>
                </div>
              </div>
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              title="Understand the art before you enroll"
              description="Each class and workshop explains the art form, process, outcome, materials, timing, and next step clearly before any submission."
            />
            <div className="mt-10 grid gap-5 md:grid-cols-2">
              <Card>
                <CardHeader>
                  <CardTitle>Art Classes</CardTitle>
                  <CardDescription>
                    Recurring learning programs with a free demo request and WhatsApp confirmation.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {artClasses.slice(0, 3).map((item) => (
                    <Link key={item.id} href="/art-classes" className="rounded-lg bg-secondary p-4 transition hover:bg-secondary/70">
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">{item.short_intro}</p>
                    </Link>
                  ))}
                </CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle>Workshops</CardTitle>
                  <CardDescription>
                    One-day practical sessions with UPI payment proof upload and WhatsApp follow-up.
                  </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col gap-3">
                  {workshops.slice(0, 3).map((item) => (
                    <Link key={item.id} href="/workshops" className="rounded-lg bg-secondary p-4 transition hover:bg-secondary/70">
                      <p className="font-semibold">{item.title}</p>
                      <p className="mt-1 text-sm text-muted-foreground">
                        {formatDate(item.date)} · {formatCurrency(item.fees)}
                      </p>
                    </Link>
                  ))}
                </CardContent>
              </Card>
            </div>
          </div>
        </section>

        <section className="bg-secondary/60 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Why choose us" />
            <div className="mt-10 grid gap-4 md:grid-cols-4">
              {reasons.map(([title, description, Icon]) => (
                <Card key={title as string}>
                  <CardHeader>
                    <Icon data-icon="inline-start" className="text-primary" />
                    <CardTitle className="text-lg">{title}</CardTitle>
                    <CardDescription>{description}</CardDescription>
                  </CardHeader>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Upcoming batches" description="Pick a demo-friendly batch and submit your details." />
            <div className="mt-8 grid gap-4 md:grid-cols-3">
              {batches.map((batch) => (
                <Card key={batch.id}>
                  <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-lg">
                      <CalendarDays data-icon="inline-start" />
                      {batch.title}
                    </CardTitle>
                    <CardDescription>{batch.timing}</CardDescription>
                  </CardHeader>
                  <CardContent className="flex items-center justify-between">
                    <span className="text-sm text-muted-foreground">{formatDate(batch.starts_at)}</span>
                    <Badge>{batch.seats_available} seats left</Badge>
                  </CardContent>
                </Card>
              ))}
            </div>
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto max-w-7xl">
            <SectionHeading title="Studio gallery" />
            <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {gallery.slice(0, 4).map((item) => (
                <div key={item.id} className="relative aspect-[4/5] overflow-hidden rounded-lg border border-border">
                  <Image src={item.image_url} alt={item.alt_text} fill className="object-cover transition duration-500 hover:scale-105" />
                </div>
              ))}
            </div>
          </div>
        </section>

        <section className="bg-secondary/60 px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-[0.8fr_1.2fr]">
            <div className="flex flex-col gap-4">
              <SectionHeading title="What learners say" />
              {testimonials.map((item) => (
                <Card key={item.id}>
                  <CardHeader>
                    <CardTitle className="text-base">{item.name}</CardTitle>
                    <CardDescription>{item.role}</CardDescription>
                  </CardHeader>
                  <CardContent className="text-sm leading-6 text-muted-foreground">"{item.quote}"</CardContent>
                </Card>
              ))}
            </div>
            <DemoRequestForm artClasses={artClasses} batches={batches} />
          </div>
        </section>

        <section className="px-4 py-16 sm:px-6 lg:px-8">
          <div className="mx-auto grid max-w-7xl gap-8 lg:grid-cols-2">
            <div className="flex flex-col justify-center gap-4">
              <h2 className="text-3xl font-semibold">Have a question?</h2>
              <p className="text-muted-foreground">{settings.phone} · {settings.email}</p>
              <p className="text-muted-foreground">{settings.address}</p>
              <div className="flex items-center gap-2 text-sm font-medium text-primary">
                <MessageCircle data-icon="inline-start" />
                WhatsApp follow-up is built into every demo and workshop submission.
              </div>
            </div>
            <Card>
              <CardHeader>
                <CardTitle>Contact us</CardTitle>
                <CardDescription>Send a general inquiry to the institute team.</CardDescription>
              </CardHeader>
              <CardContent>
                <InquiryForm />
              </CardContent>
            </Card>
          </div>
        </section>
      </main>
    </PageShell>
  );
}

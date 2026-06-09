import Image from "next/image";
import { PageShell } from "@/components/site/page-shell";
import { SectionHeading } from "@/components/site/section-heading";
import { Badge } from "@/components/ui/badge";
import { getGallery } from "@/lib/data";

export const dynamic = "force-dynamic";
export const metadata = {
  title: "Gallery",
  description: "Browse institute art class and workshop gallery images.",
};

export default async function GalleryPage() {
  const gallery = await getGallery();
  const categories = Array.from(new Set(gallery.map((item) => item.category)));

  return (
    <PageShell>
      <main className="px-4 py-16 sm:px-6 lg:px-8">
        <div className="mx-auto max-w-7xl">
          <SectionHeading
            title="Gallery"
            description="A responsive image grid sourced from Supabase Storage in production, with category labels for quick scanning."
          />
          <div className="mt-8 flex flex-wrap justify-center gap-2">
            {categories.map((category) => (
              <Badge key={category}>{category}</Badge>
            ))}
          </div>
          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {gallery.map((item) => (
              <figure key={item.id} className="group overflow-hidden rounded-lg border border-border bg-card">
                <div className="relative aspect-[4/3]">
                  <Image src={item.image_url} alt={item.alt_text} fill className="object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <figcaption className="flex items-center justify-between gap-4 p-4">
                  <span className="font-medium">{item.title}</span>
                  <Badge>{item.category}</Badge>
                </figcaption>
              </figure>
            ))}
          </div>
        </div>
      </main>
    </PageShell>
  );
}

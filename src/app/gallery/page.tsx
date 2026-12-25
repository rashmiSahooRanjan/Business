import type { Metadata } from "next";
import { getCategories, getGalleryItems } from "@/lib/data";
import { Breadcrumb } from "@/components/Breadcrumb";
import { GalleryClient } from "@/components/GalleryClient";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse interior concepts, plywood and laminate finishes, WPC doors, aluminium works, electricals, plumbing pipes, and CCTV references from Sahoo Interior Solution.",
  alternates: { canonical: "/gallery" },
};

export default async function GalleryPage() {
  const [items, categories] = await Promise.all([
    getGalleryItems(),
    getCategories(false),
  ]);

  return (
    <div className="bg-ivory">
      <section className="bg-parchment border-b border-sand py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumb items={[{ label: "Gallery" }]} />
          <p className="section-eyebrow pt-2">Visual Showcase</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal tracking-tight">
            Project &amp; Material Gallery
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted max-w-2xl leading-relaxed">
            Filter by product or service category and click any image to inspect in full-screen
            lightbox view.
          </p>
        </div>
      </section>

      <section className="py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <GalleryClient
            items={items}
            categories={categories.map((c) => ({ slug: c.slug, name: c.name }))}
          />
        </div>
      </section>
    </div>
  );
}

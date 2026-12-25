import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, MessageCircle } from "lucide-react";
import { getBusinessSettings, getCategories, getProducts } from "@/lib/data";
import {
  buildCategoryWhatsAppMessage,
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { Breadcrumb } from "@/components/Breadcrumb";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Products & Services",
  description:
    "Browse all 12 product and service categories at Sahoo Interior Solution: interior solutions, colours & paints, plywood, laminates, decorative materials, melamine polish, WPC doors, aluminium works, electricals, plumbing pipes, CCTV, and Civil Work (exterior house construction, boundary walls, gates, roofing, plastering, painting, flooring, drainage, waterproofing, front elevation, parking, and terrace work).",
  alternates: { canonical: "/products" },
};

export default async function ProductsPage() {
  const [settings, categories, civilProducts] = await Promise.all([
    getBusinessSettings(),
    getCategories(false),
    getProducts({ categorySlug: "civil-work" }),
  ]);

  return (
    <div className="bg-ivory">
      <section className="bg-parchment border-b border-sand py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumb items={[{ label: "Products & Services" }]} />
          <p className="section-eyebrow pt-2">Complete Material &amp; Service Catalog</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal tracking-tight">
            Products &amp; Services
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted max-w-2xl leading-relaxed">
            Explore our core interior, home improvement, and exterior Civil Work categories.
            Click any category to view product details, specifications, and direct WhatsApp
            enquiry options.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
            {categories.map((cat) => {
              const waUrl = buildWhatsAppUrl(
                settings.whatsappNumber,
                buildCategoryWhatsAppMessage(cat.name, cat.whatsappMessage)
              );
              const visibleHighlights =
                cat.slug === "civil-work"
                  ? cat.highlights.slice(0, 4)
                  : cat.highlights.slice(0, 3);
              const remainingCount = cat.highlights.length - visibleHighlights.length;

              return (
                <article
                  key={cat.slug}
                  className="bg-white border border-sand rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col"
                >
                  <Link
                    href={`/products/${cat.slug}`}
                    className="block relative aspect-[4/3] bg-parchment overflow-hidden group"
                  >
                    <img
                      src={cat.image}
                      alt={cat.name}
                      loading="lazy"
                      decoding="async"
                      className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                  </Link>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h2 className="font-serif text-2xl font-semibold text-charcoal">
                        <Link
                          href={`/products/${cat.slug}`}
                          className="hover:text-wood-dark transition-colors"
                        >
                          {cat.name}
                        </Link>
                      </h2>
                      <p className="text-sm text-charcoal-muted leading-relaxed mt-2.5">
                        {cat.shortDescription}
                      </p>
                      {visibleHighlights.length > 0 && (
                        <ul className="mt-4 space-y-1.5 text-xs text-charcoal-soft border-t border-sand/70 pt-3">
                          {visibleHighlights.map((h) => (
                            <li key={h} className="flex items-start gap-2">
                              <span className="mt-1.5 h-1.5 w-1.5 rounded-full bg-gold shrink-0" />
                              <span>{h}</span>
                            </li>
                          ))}
                          {remainingCount > 0 && (
                            <li className="text-[11px] font-medium text-wood-dark pt-1">
                              + {remainingCount} more services listed below
                            </li>
                          )}
                        </ul>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={`/products/${cat.slug}`}
                        className="btn-primary py-2.5 px-4 text-xs sm:text-sm flex-1"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={waUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp py-2.5 px-4 text-xs sm:text-sm"
                        aria-label={`Enquire about ${cat.name} on WhatsApp`}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* Dedicated Civil Work Subcategories Showcase */}
      {civilProducts.length > 0 && (
        <section
          id="civil-work-services"
          className="py-14 lg:py-20 bg-parchment border-t border-sand"
        >
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
              <div className="max-w-2xl">
                <p className="section-eyebrow mb-2">Outside Residential Houses</p>
                <h2 className="section-heading">Civil Work Subcategories</h2>
                <p className="text-sm sm:text-base text-charcoal-muted mt-2 leading-relaxed">
                  Construction, renovation, and finishing work outside residential houses —
                  covering every exterior civil requirement below.
                </p>
              </div>
              <Link href="/products/civil-work" className="btn-secondary py-2.5 text-sm shrink-0">
                <span>View Full Civil Work Page</span>
                <ArrowRight className="h-4 w-4" aria-hidden="true" />
              </Link>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
              {civilProducts.map((item) => {
                const detailHref = `/products/civil-work/${item.slug}`;
                const itemWaUrl = buildWhatsAppUrl(
                  settings.whatsappNumber,
                  buildProductWhatsAppMessage(item.name, "Civil Work")
                );
                return (
                  <article
                    key={item.id}
                    className="bg-white border border-sand rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col justify-between"
                  >
                    <div>
                      <Link
                        href={detailHref}
                        className="block relative aspect-[4/3] bg-parchment overflow-hidden group"
                      >
                        <img
                          src={item.images[0] || "/images/cat-civil-work.svg"}
                          alt={item.name}
                          loading="lazy"
                          decoding="async"
                          className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        />
                        {item.isIllustrative && (
                          <span className="absolute top-3 left-3 rounded-full bg-charcoal/80 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-ivory">
                            Illustrative Visual
                          </span>
                        )}
                      </Link>
                      <div className="p-6 pb-2">
                        <h3 className="font-serif text-xl font-semibold text-charcoal leading-snug">
                          <Link
                            href={detailHref}
                            className="hover:text-wood-dark transition-colors"
                          >
                            {item.name}
                          </Link>
                        </h3>
                        <p className="text-sm text-charcoal-muted leading-relaxed mt-2">
                          {item.shortDescription}
                        </p>
                      </div>
                    </div>

                    <div className="px-6 pb-6 pt-4 flex flex-wrap items-center gap-2.5">
                      <Link
                        href={detailHref}
                        className="btn-primary py-2.5 px-4 text-xs sm:text-sm flex-1"
                      >
                        <span>View Details</span>
                        <ArrowRight className="h-4 w-4" aria-hidden="true" />
                      </Link>
                      <a
                        href={itemWaUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp py-2.5 px-4 text-xs sm:text-sm"
                        aria-label={`Enquire about ${item.name} on WhatsApp`}
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>WhatsApp</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

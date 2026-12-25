import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, CheckCircle2, FileText, MessageCircle } from "lucide-react";
import {
  getBusinessSettings,
  getCategories,
  getCategoryBySlug,
  getProducts,
} from "@/lib/data";
import {
  buildCategoryWhatsAppMessage,
  buildProductWhatsAppMessage,
  buildWhatsAppUrl,
} from "@/lib/whatsapp";
import { Breadcrumb } from "@/components/Breadcrumb";
import { JsonLd } from "@/components/StructuredData";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const categories = await getCategories(false);
  return categories.map((c) => ({ slug: c.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const category = await getCategoryBySlug(slug);
  if (!category) {
    return { title: "Category Not Found" };
  }
  return {
    title: category.name,
    description: `${category.shortDescription} Available at Sahoo Interior Solution, Mahanga, Cuttack, Odisha.`,
    alternates: { canonical: `/products/${category.slug}` },
    openGraph: {
      title: `${category.name} | Sahoo Interior Solution`,
      description: category.shortDescription,
      images: [category.image],
    },
  };
}

export default async function CategoryDetailPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const [settings, category, allCategories, products] = await Promise.all([
    getBusinessSettings(),
    getCategoryBySlug(slug),
    getCategories(false),
    getProducts({ categorySlug: slug }),
  ]);

  if (!category) {
    notFound();
  }

  const categoryWaUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildCategoryWhatsAppMessage(category.name, category.whatsappMessage)
  );
  const siteUrl = process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000";

  const breadcrumbSchema = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: siteUrl },
      { "@type": "ListItem", position: 2, name: "Products & Services", item: `${siteUrl}/products` },
      {
        "@type": "ListItem",
        position: 3,
        name: category.name,
        item: `${siteUrl}/products/${category.slug}`,
      },
    ],
  };

  const otherCategories = allCategories.filter((c) => c.slug !== category.slug).slice(0, 4);

  return (
    <div className="bg-ivory">
      <JsonLd data={breadcrumbSchema} />

      <section className="bg-parchment border-b border-sand py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Products & Services", href: "/products" },
              { label: category.name },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="section-eyebrow">Product &amp; Service Category</p>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal tracking-tight leading-[1.15]">
                {category.name}
              </h1>
              <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
                {category.description}
              </p>

              {category.highlights.length > 0 && (
                <ul className="space-y-2 pt-2">
                  {category.highlights.map((h) => (
                    <li key={h} className="flex items-start gap-2.5 text-sm text-charcoal-soft">
                      <CheckCircle2
                        className="h-4 w-4 text-gold-dark shrink-0 mt-0.5"
                        aria-hidden="true"
                      />
                      <span>{h}</span>
                    </li>
                  ))}
                </ul>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-3">
                <a
                  href={categoryWaUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Enquire on WhatsApp</span>
                </a>
                <Link
                  href={`/quote?category=${encodeURIComponent(category.name)}`}
                  className="btn-primary"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Request Quotation</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-stone-250 shadow-elevated bg-white">
                <img
                  src={category.image}
                  alt={category.name}
                  className="h-full w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Products in this category */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="section-eyebrow mb-2">Available Options</p>
              <h2 className="section-heading">Featured Items in {category.name}</h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-muted hover:text-wood-dark"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>All categories</span>
            </Link>
          </div>

          {products.length === 0 ? (
            <div className="rounded-xl border border-sand bg-white p-10 text-center space-y-4">
              <p className="text-charcoal-muted">
                Specific items in this category are available on enquiry. Contact us for current
                brands, stock options, and pricing.
              </p>
              <a
                href={categoryWaUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>Ask on WhatsApp</span>
              </a>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 gap-7">
              {products.map((prod) => (
                <article
                  key={prod.id}
                  className="bg-white border border-sand rounded-xl overflow-hidden shadow-card flex flex-col"
                >
                  <div className="relative aspect-[16/10] bg-parchment overflow-hidden">
                    <img
                      src={prod.images[0] || category.image}
                      alt={prod.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                    {prod.isIllustrative && (
                      <span className="absolute top-3 left-3 rounded-full bg-charcoal/80 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-ivory">
                        Illustrative Visual
                      </span>
                    )}
                  </div>
                  <div className="p-6 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-2xl font-semibold text-charcoal">
                        {prod.name}
                      </h3>
                      <p className="text-sm text-charcoal-muted leading-relaxed mt-2">
                        {prod.description}
                      </p>

                      {prod.specifications.length > 0 && (
                        <dl className="mt-5 border-t border-sand divide-y divide-sand/70 text-sm">
                          {prod.specifications.map((spec) => (
                            <div
                              key={spec.label}
                              className="py-2.5 flex justify-between gap-4"
                            >
                              <dt className="text-charcoal-muted font-medium">{spec.label}</dt>
                              <dd className="text-charcoal text-right">{spec.value}</dd>
                            </div>
                          ))}
                        </dl>
                      )}
                    </div>

                    <div className="mt-6 flex flex-wrap gap-3">
                      <a
                        href={buildWhatsAppUrl(
                          settings.whatsappNumber,
                          buildProductWhatsAppMessage(prod.name, category.name)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="btn-whatsapp py-2.5 px-4 text-xs sm:text-sm"
                      >
                        <MessageCircle className="h-4 w-4" aria-hidden="true" />
                        <span>Ask Price on WhatsApp</span>
                      </a>
                      <Link
                        href={`/quote?category=${encodeURIComponent(category.name)}`}
                        className="btn-secondary py-2.5 px-4 text-xs sm:text-sm"
                      >
                        Get Quote
                      </Link>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Internal links to related categories (SEO + discovery) */}
      <section className="py-12 bg-parchment border-t border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">
            Explore More Categories
          </h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
            {otherCategories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="bg-white border border-sand rounded-lg p-4 hover:border-wood transition-colors"
              >
                <p className="font-serif text-lg font-semibold text-charcoal">
                  {cat.name}
                </p>
                <p className="text-xs text-charcoal-muted mt-1 line-clamp-2">
                  {cat.shortDescription}
                </p>
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

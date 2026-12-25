import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FileText, MessageCircle } from "lucide-react";
import {
  getBusinessSettings,
  getProductBySlug,
  getProducts,
} from "@/lib/data";
import { buildProductWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Breadcrumb } from "@/components/Breadcrumb";

export const revalidate = 60;
export const dynamicParams = true;

export async function generateStaticParams() {
  const products = await getProducts({ categorySlug: "civil-work" });
  return products.map((p) => ({ item: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ item: string }>;
}): Promise<Metadata> {
  const { item } = await params;
  const product = await getProductBySlug("civil-work", item);
  if (!product) {
    return { title: "Service Not Found" };
  }
  return {
    title: `${product.name} | Civil Work`,
    description: `${product.shortDescription} Available at Sahoo Interior Solution, Mahanga, Cuttack, Odisha.`,
    alternates: { canonical: `/products/civil-work/${product.slug}` },
    openGraph: {
      title: `${product.name} | Civil Work | Sahoo Interior Solution`,
      description: product.shortDescription,
      images: [product.images[0] || "/images/cat-civil-work.svg"],
    },
  };
}

export default async function CivilWorkSubcategoryPage({
  params,
}: {
  params: Promise<{ item: string }>;
}) {
  const { item } = await params;
  const [settings, product, allCivil] = await Promise.all([
    getBusinessSettings(),
    getProductBySlug("civil-work", item),
    getProducts({ categorySlug: "civil-work" }),
  ]);

  if (!product) {
    notFound();
  }

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    buildProductWhatsAppMessage(product.name, "Civil Work")
  );
  const related = allCivil.filter((p) => p.slug !== product.slug).slice(0, 4);

  return (
    <div className="bg-ivory">
      <section className="bg-parchment border-b border-sand py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Breadcrumb
            items={[
              { label: "Products & Services", href: "/products" },
              { label: "Civil Work", href: "/products/civil-work" },
              { label: product.name },
            ]}
          />

          <div className="mt-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
            <div className="lg:col-span-6 space-y-5">
              <p className="section-eyebrow">Civil Work · Outside Residential Houses</p>
              <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal tracking-tight leading-[1.15]">
                {product.name}
              </h1>
              <p className="text-base sm:text-lg text-charcoal-muted leading-relaxed">
                {product.description}
              </p>

              {product.specifications.length > 0 && (
                <dl className="mt-4 border-t border-sand divide-y divide-sand/80 text-sm">
                  {product.specifications.map((spec) => (
                    <div key={spec.label} className="py-3 flex justify-between gap-4">
                      <dt className="font-medium text-charcoal-muted">{spec.label}</dt>
                      <dd className="text-charcoal text-right">{spec.value}</dd>
                    </div>
                  ))}
                </dl>
              )}

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp</span>
                </a>
                <Link
                  href={`/quote?category=${encodeURIComponent(`Civil Work - ${product.name}`)}`}
                  className="btn-primary"
                >
                  <FileText className="h-4 w-4" aria-hidden="true" />
                  <span>Request Quotation</span>
                </Link>
              </div>

              <div className="pt-2">
                <Link
                  href="/products#civil-work-services"
                  className="inline-flex items-center gap-1.5 text-sm font-medium text-charcoal-muted hover:text-wood-dark"
                >
                  <ArrowLeft className="h-4 w-4" aria-hidden="true" />
                  <span>Back to all Civil Work services</span>
                </Link>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden border border-stone-250 shadow-elevated bg-white">
                <img
                  src={product.images[0] || "/images/cat-civil-work.svg"}
                  alt={product.name}
                  className="h-full w-full object-cover"
                />
                {product.isIllustrative && (
                  <span className="absolute top-3 left-3 rounded-full bg-charcoal/80 px-2.5 py-0.5 text-[10px] uppercase tracking-wider text-ivory">
                    Illustrative Visual
                  </span>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>

      {related.length > 0 && (
        <section className="py-12 bg-ivory">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">
              Other Civil Work Services
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
              {related.map((rel) => (
                <Link
                  key={rel.slug}
                  href={`/products/civil-work/${rel.slug}`}
                  className="bg-white border border-sand rounded-xl overflow-hidden shadow-card hover:border-wood transition-colors"
                >
                  <div className="aspect-[4/3] bg-parchment overflow-hidden">
                    <img
                      src={rel.images[0] || "/images/cat-civil-work.svg"}
                      alt={rel.name}
                      loading="lazy"
                      className="h-full w-full object-cover"
                    />
                  </div>
                  <div className="p-4">
                    <p className="font-serif text-base font-semibold text-charcoal leading-snug">
                      {rel.name}
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}
    </div>
  );
}

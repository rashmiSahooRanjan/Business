import Link from "next/link";
import {
  ArrowRight,
  CheckCircle2,
  Mail,
  MapPin,
  MessageCircle,
  Phone,
} from "lucide-react";
import { getBusinessSettings, getCategories } from "@/lib/data";
import { buildCategoryWhatsAppMessage, buildWhatsAppUrl } from "@/lib/whatsapp";
import { Reveal } from "@/components/Reveal";

export const revalidate = 60;

export default async function HomePage() {
  const [settings, categories] = await Promise.all([
    getBusinessSettings(),
    getCategories(false),
  ]);

  const heroWhatsAppUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Sahoo Interior Solution, I would like to explore your interior and home improvement products. Please share details."
  );

  return (
    <div>
      {/* 1. HERO SECTION */}
      <section className="relative overflow-hidden bg-parchment border-b border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
            <div className="lg:col-span-6 space-y-6">
              <p className="section-eyebrow">
                {settings.businessName} · Cuttack, Odisha
              </p>
              <h1 className="font-serif text-4xl sm:text-5xl lg:text-[3.3rem] font-semibold tracking-tight text-charcoal leading-[1.12]">
                Complete Interior &amp; Home Improvement Solutions Under One Roof
              </h1>
              <p className="text-base sm:text-lg leading-relaxed text-charcoal-muted max-w-xl">
                Discover quality plywood, laminates, colours, WPC doors and windows,
                aluminium works, electrical products, plumbing materials, CCTV solutions,
                and exterior civil work at Sahoo Interior Solution.
              </p>
              <div className="flex flex-wrap items-center gap-3.5 pt-2">
                <Link href="/products" className="btn-primary">
                  <span>Explore Our Products</span>
                  <ArrowRight className="h-4 w-4" aria-hidden="true" />
                </Link>
                <a
                  href={heroWhatsAppUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Contact Us on WhatsApp</span>
                </a>
              </div>
              <div className="pt-4 flex flex-wrap items-center gap-x-6 gap-y-2 text-xs sm:text-sm text-charcoal-muted border-t border-sand/90">
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  {categories.length} Product &amp; Service Categories
                </span>
                <span className="inline-flex items-center gap-1.5">
                  <CheckCircle2 className="h-4 w-4 text-gold-dark" aria-hidden="true" />
                  Direct Quotation Support
                </span>
              </div>
            </div>

            <div className="lg:col-span-6">
              <div className="relative rounded-2xl overflow-hidden shadow-elevated border border-stone-250 bg-sand aspect-[16/10]">
                <img
                  src="/images/hero-interior.jpg"
                  alt="Modern living room showcasing warm wood paneling, laminated cabinetry, beige flooring, and charcoal aluminium windows"
                  fetchPriority="high"
                  decoding="async"
                  className="h-full w-full object-cover"
                />
                <div className="absolute bottom-3 left-3 right-3 sm:right-auto rounded-lg bg-charcoal/80 backdrop-blur-sm px-3.5 py-2 text-[11px] text-ivory/90">
                  Illustrative interior showcase · Actual project photos available via showroom enquiry
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. BUSINESS INTRODUCTION */}
      <section className="py-16 lg:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <Reveal>
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 items-start">
              <div className="lg:col-span-5">
                <p className="section-eyebrow mb-3">About Our Business</p>
                <h2 className="section-heading">
                  Practical building and interior materials for homes, offices, and renovations.
                </h2>
              </div>
              <div className="lg:col-span-7 space-y-4 text-charcoal-muted leading-relaxed">
                <p>
                  Located at Mahanga, Cuttack, Odisha,{" "}
                  <strong className="font-semibold text-charcoal">
                    Sahoo Interior Solution
                  </strong>{" "}
                  brings together essential interior finishes, structural wood sheets, decorative
                  surfaces, hardware, doors, aluminium fabrication, electrical goods, plumbing
                  materials, security camera systems, and exterior residential civil work.
                </p>
                <p>
                  Whether you are building a new home, renovating a kitchen or bedroom, or
                  sourcing materials for a local commercial space, our focus is on helpful
                  guidance, dependable availability, and straightforward communication.
                </p>
                <div className="pt-2 flex flex-wrap gap-4">
                  <Link
                    href="/about"
                    className="inline-flex items-center gap-1.5 text-sm font-semibold text-wood-dark hover:text-charcoal transition-colors"
                  >
                    <span>Read more about us &amp; meet the owners</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>

      {/* 3. SHOP OUR PRODUCTS / CATEGORIES */}
      <section className="py-16 lg:py-24 bg-parchment border-y border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-12">
            <div>
              <p className="section-eyebrow mb-2">Shop Our Products</p>
              <h2 className="section-heading">Explore Our Categories</h2>
            </div>
            <Link
              href="/products"
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-wood-dark hover:text-charcoal transition-colors"
            >
              <span>View all categories</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {categories.map((cat, idx) => (
              <Reveal key={cat.slug} delay={Math.min(idx * 0.04, 0.25)}>
                <article className="h-full bg-white border border-sand rounded-xl overflow-hidden shadow-card hover:shadow-elevated transition-all duration-300 flex flex-col">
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
                  <div className="p-5 flex-1 flex flex-col justify-between">
                    <div>
                      <h3 className="font-serif text-xl font-semibold text-charcoal">
                        <Link
                          href={`/products/${cat.slug}`}
                          className="hover:text-wood-dark transition-colors"
                        >
                          {cat.name}
                        </Link>
                      </h3>
                      <p className="text-sm text-charcoal-muted leading-relaxed mt-2">
                        {cat.shortDescription}
                      </p>
                    </div>
                    <div className="mt-5 pt-4 border-t border-sand/80 flex items-center justify-between gap-2">
                      <Link
                        href={`/products/${cat.slug}`}
                        className="inline-flex items-center gap-1 text-sm font-medium text-charcoal hover:text-wood-dark transition-colors"
                      >
                        <span>View details</span>
                        <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                      </Link>
                      <a
                        href={buildWhatsAppUrl(
                          settings.whatsappNumber,
                          buildCategoryWhatsAppMessage(cat.name, cat.whatsappMessage)
                        )}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#1F7A4D] hover:underline"
                      >
                        <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Enquire</span>
                      </a>
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* 4. VISIT OUR LOCATION */}
      <section className="py-14 lg:py-20 bg-ivory">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="bg-parchment border border-sand rounded-2xl p-6 sm:p-8 lg:p-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="space-y-4 max-w-2xl">
              <p className="section-eyebrow">Visit Our Location</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal">
                {settings.businessName}
              </h2>
              <ul className="space-y-3 text-sm text-charcoal-soft">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-wood shrink-0 mt-0.5" aria-hidden="true" />
                  <span className="leading-relaxed">{settings.address}</span>
                </li>
                {settings.phonePrimary && (
                  <li className="flex items-start gap-3">
                    <Phone className="h-5 w-5 text-wood shrink-0 mt-0.5" aria-hidden="true" />
                    <div className="flex flex-wrap gap-x-4 gap-y-1">
                      <a
                        href={`tel:${settings.phonePrimary}`}
                        className="font-medium hover:text-wood-dark"
                      >
                        +91 {settings.phonePrimary}
                      </a>
                      {settings.phoneSecondary && (
                        <a
                          href={`tel:${settings.phoneSecondary}`}
                          className="hover:text-wood-dark"
                        >
                          +91 {settings.phoneSecondary}
                        </a>
                      )}
                    </div>
                  </li>
                )}
                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-wood shrink-0 mt-0.5" aria-hidden="true" />
                  {settings.email ? (
                    <a
                      href={`mailto:${settings.email}`}
                      className="font-medium hover:text-wood-dark break-all"
                    >
                      {settings.email}
                    </a>
                  ) : (
                    <span className="italic text-charcoal-muted">
                      [Email address — update in Admin Settings]
                    </span>
                  )}
                </li>
              </ul>
            </div>

            <div className="flex flex-wrap gap-3 shrink-0">
              <a
                href={heroWhatsAppUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-whatsapp py-2.5 text-sm"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Us</span>
              </a>
              <Link href="/quote" className="btn-primary py-2.5 text-sm">
                Get a Quote
              </Link>
              {settings.googleMapsDirectionsUrl && (
                <a
                  href={settings.googleMapsDirectionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-secondary py-2.5 text-sm"
                >
                  <MapPin className="h-4 w-4" aria-hidden="true" />
                  <span>Directions</span>
                </a>
              )}
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

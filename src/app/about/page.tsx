import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Compass, HeartHandshake, Target } from "lucide-react";
import { getBusinessSettings, getCategories } from "@/lib/data";
import { Breadcrumb } from "@/components/Breadcrumb";
import { OwnerCards } from "@/components/OwnerCards";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Sahoo Interior Solution in Mahanga, Cuttack, Odisha — our mission, vision, product categories, customer commitment, and leadership.",
  alternates: { canonical: "/about" },
};

export default async function AboutPage() {
  const [settings, categories] = await Promise.all([
    getBusinessSettings(),
    getCategories(false),
  ]);

  return (
    <div className="bg-ivory">
      {/* Header Banner */}
      <section className="bg-parchment border-b border-sand py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumb items={[{ label: "About Us" }]} />
          <p className="section-eyebrow pt-2">Our Story &amp; Purpose</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal tracking-tight max-w-3xl leading-[1.15]">
            About {settings.businessName}
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted max-w-2xl leading-relaxed">
            A dedicated destination for interior materials, woodwork finishes, doors,
            aluminium fabrication, electrical supplies, plumbing materials, and CCTV
            solutions in Mahanga, Cuttack, Odisha.
          </p>
        </div>
      </section>

      {/* Introduction */}
      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10 items-center">
          <div className="lg:col-span-6 space-y-5 text-charcoal-muted leading-relaxed">
            <h2 className="section-heading">
              Practical materials brought together for everyday living spaces.
            </h2>
            <p>
              Planning a home build, renovation, or shop setup often requires coordinating
              multiple vendors for plywood, laminates, paints, doors, electrical hardware,
              and plumbing. At Sahoo Interior Solution, we simplify that process by offering
              essential interior and home improvement categories from a single place.
            </p>
            <p>
              We work closely with homeowners, local carpenters, contractors, and business
              owners to help match materials to real-world usage — focusing on clarity,
              durability, and honest communication.
            </p>
            {(settings.gstNumber || settings.panNumber) && (
              <div className="rounded-lg border border-sand bg-parchment/70 px-4 py-3 text-xs text-charcoal-soft inline-flex flex-wrap gap-x-6 gap-y-1">
                {settings.gstNumber && (
                  <span>
                    <strong className="text-charcoal">GST No:</strong> {settings.gstNumber}
                  </span>
                )}
                {settings.panNumber && (
                  <span>
                    <strong className="text-charcoal">PAN:</strong> {settings.panNumber}
                  </span>
                )}
              </div>
            )}
          </div>
          <div className="lg:col-span-6">
            <div className="aspect-[4/3] rounded-2xl overflow-hidden border border-sand shadow-card bg-parchment">
              <img
                src="/images/cat-interior-solutions.jpg"
                alt="Interior solutions showroom inspiration featuring teak cabinetry and warm architectural lighting"
                className="h-full w-full object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Vision, Commitment */}
      <section className="py-14 lg:py-20 bg-parchment border-y border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-white border border-sand rounded-xl p-7 shadow-card space-y-3">
            <Target className="h-6 w-6 text-gold-dark" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-charcoal">Our Mission</h3>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              To supply dependable interior and building materials with clear product
              information, responsive service, and fair guidance for every project scale.
            </p>
          </div>
          <div className="bg-white border border-sand rounded-xl p-7 shadow-card space-y-3">
            <Compass className="h-6 w-6 text-gold-dark" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-charcoal">Our Vision</h3>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              To be a trusted long-term resource for families, builders, and artisans across
              Cuttack and surrounding areas looking for thoughtful home improvement solutions.
            </p>
          </div>
          <div className="bg-white border border-sand rounded-xl p-7 shadow-card space-y-3">
            <HeartHandshake className="h-6 w-6 text-gold-dark" aria-hidden="true" />
            <h3 className="font-serif text-xl font-semibold text-charcoal">
              Our Commitment
            </h3>
            <p className="text-sm text-charcoal-muted leading-relaxed">
              We commit to transparent pricing discussions, genuine product representation,
              and accessible support by phone, WhatsApp, and showroom visits.
            </p>
          </div>
        </div>
      </section>

      {/* Two Owner Profile Sections */}
      <section className="py-16 lg:py-24">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="max-w-2xl mb-10">
            <p className="section-eyebrow mb-2">Business Leadership</p>
            <h2 className="section-heading">Meet the Owners</h2>
            <p className="text-sm text-charcoal-muted mt-2">
              Real owner photographs, designations, and biographies can be updated securely
              inside the Admin Dashboard. No generated or stock portraits are used.
            </p>
          </div>
          <OwnerCards owners={settings.ownerProfiles} />
        </div>
      </section>

      {/* Services Summary */}
      <section className="py-14 lg:py-20 bg-parchment border-t border-sand">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-10">
            <div>
              <p className="section-eyebrow mb-2">What We Supply</p>
              <h2 className="section-heading">Our Product &amp; Service Categories</h2>
            </div>
            <Link href="/products" className="btn-primary py-2.5 text-sm">
              <span>Explore Catalog</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {categories.map((cat) => (
              <Link
                key={cat.slug}
                href={`/products/${cat.slug}`}
                className="group bg-white border border-sand rounded-lg px-5 py-4 hover:border-wood transition-colors flex items-center justify-between gap-3"
              >
                <span className="font-medium text-charcoal group-hover:text-wood-dark">
                  {cat.name}
                </span>
                <ArrowRight
                  className="h-4 w-4 text-charcoal-muted group-hover:text-wood-dark shrink-0"
                  aria-hidden="true"
                />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}

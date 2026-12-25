import type { Metadata } from "next";
import { CheckCircle2, Mail, MessageCircle, Phone } from "lucide-react";
import { getBusinessSettings, getCategories } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { Breadcrumb } from "@/components/Breadcrumb";
import { QuoteForm } from "@/components/QuoteForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Get a Quote",
  description:
    "Request a tailored quotation for plywood, laminates, paints, WPC doors & windows, aluminium works, electricals, PVC plumbing pipes, or CCTV installation at Sahoo Interior Solution.",
  alternates: { canonical: "/quote" },
};

export default async function QuotePage({
  searchParams,
}: {
  searchParams: Promise<{ category?: string }>;
}) {
  const [{ category: initialCategory }, settings, categories] = await Promise.all([
    searchParams,
    getBusinessSettings(),
    getCategories(false),
  ]);

  const categoryNames = categories.map((c) => c.name);
  const matchedCategory =
    initialCategory && categoryNames.includes(initialCategory)
      ? initialCategory
      : categoryNames[0] || "";

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Sahoo Interior Solution, I would like to request a quotation for my upcoming interior/material requirement."
  );

  return (
    <div className="bg-ivory">
      <section className="bg-parchment border-b border-sand py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumb items={[{ label: "Get a Quote" }]} />
          <p className="section-eyebrow pt-2">Project Estimation</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal tracking-tight">
            Request a Quotation
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted max-w-2xl leading-relaxed">
            Share your product list, approximate quantity, and project location. We save your
            request securely and offer instant WhatsApp or email follow-up.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          <div className="lg:col-span-8">
            <div className="bg-white border border-sand rounded-2xl p-6 sm:p-9 shadow-card">
              <h2 className="font-serif text-2xl font-semibold text-charcoal mb-6">
                Quotation Request Form
              </h2>
              <QuoteForm
                categories={categoryNames}
                defaultCategory={matchedCategory}
                contactEmail={settings.email}
              />
            </div>
          </div>

          <div className="lg:col-span-4 space-y-6">
            <div className="bg-parchment border border-sand rounded-2xl p-6 space-y-4">
              <h3 className="font-serif text-xl font-semibold text-charcoal">
                Helpful Details to Include
              </h3>
              <ul className="space-y-2.5 text-sm text-charcoal-soft">
                {[
                  "Approximate sheet counts, sizes, or room dimensions",
                  "Preferred thickness, finish, or colour tone",
                  "Whether you need material supply only or installation support",
                  "Delivery area or landmark around Cuttack / Odisha",
                ].map((item) => (
                  <li key={item} className="flex items-start gap-2.5">
                    <CheckCircle2
                      className="h-4 w-4 text-gold-dark shrink-0 mt-0.5"
                      aria-hidden="true"
                    />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="bg-charcoal text-ivory rounded-2xl p-6 space-y-4">
              <h3 className="font-serif text-xl font-semibold">
                Prefer Direct Contact?
              </h3>
              <p className="text-sm text-ivory/75">
                Send your material list or carpenter slip directly via WhatsApp or call us.
              </p>
              <div className="flex flex-col gap-2.5 pt-1">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp w-full py-2.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Send List on WhatsApp</span>
                </a>
                {settings.phonePrimary && (
                  <a
                    href={`tel:${settings.phonePrimary}`}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-ivory/25 px-4 py-2.5 text-sm font-medium text-ivory hover:bg-ivory/10 transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>+91 {settings.phonePrimary}</span>
                  </a>
                )}
                {settings.phoneSecondary && (
                  <a
                    href={`tel:${settings.phoneSecondary}`}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-ivory/25 px-4 py-2.5 text-sm font-medium text-ivory hover:bg-ivory/10 transition-colors"
                  >
                    <Phone className="h-4 w-4" aria-hidden="true" />
                    <span>+91 {settings.phoneSecondary}</span>
                  </a>
                )}
                {settings.email && (
                  <a
                    href={`mailto:${settings.email}`}
                    className="inline-flex items-center justify-center gap-2 rounded-md border border-ivory/25 px-4 py-2.5 text-sm font-medium text-ivory hover:bg-ivory/10 transition-colors"
                  >
                    <Mail className="h-4 w-4" aria-hidden="true" />
                    <span>Email Requirement</span>
                  </a>
                )}
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

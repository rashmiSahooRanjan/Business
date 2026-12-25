import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { getBusinessSettings, getCategories } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";
import { toGoogleMapsEmbedUrl } from "@/lib/maps";
import { Breadcrumb } from "@/components/Breadcrumb";
import { EnquiryForm } from "@/components/EnquiryForm";

export const revalidate = 60;

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Contact Sahoo Interior Solution at Mahanga, Cuttack, Odisha for plywood, laminates, paints, WPC doors, aluminium works, electricals, plumbing materials, and CCTV installation.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const [settings, categories] = await Promise.all([
    getBusinessSettings(),
    getCategories(false),
  ]);

  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Sahoo Interior Solution, I would like to speak with your team regarding my requirement."
  );

  const embedSrc = toGoogleMapsEmbedUrl(
    settings.googleMapsEmbedUrl || settings.googleMapsDirectionsUrl,
    settings.address
  );

  return (
    <div className="bg-ivory">
      <section className="bg-parchment border-b border-sand py-12 lg:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 space-y-4">
          <Breadcrumb items={[{ label: "Contact Us" }]} />
          <p className="section-eyebrow pt-2">Reach Out Directly</p>
          <h1 className="font-serif text-3xl sm:text-5xl font-semibold text-charcoal tracking-tight">
            Contact {settings.businessName}
          </h1>
          <p className="text-base sm:text-lg text-charcoal-muted max-w-2xl leading-relaxed">
            Visit us in Mahanga, Cuttack, call directly, message on WhatsApp, or submit an
            enquiry below.
          </p>
        </div>
      </section>

      <section className="py-14 lg:py-20">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-10">
          {/* Contact Details */}
          <div className="lg:col-span-5 space-y-6">
            <div className="bg-white border border-sand rounded-2xl p-6 sm:p-7 shadow-card space-y-5">
              <h2 className="font-serif text-2xl font-semibold text-charcoal">
                Business Details
              </h2>

              <ul className="space-y-4 text-sm text-charcoal-soft">
                <li className="flex items-start gap-3">
                  <MapPin className="h-5 w-5 text-wood shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Address</p>
                    <p className="leading-relaxed">{settings.address}</p>
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Phone className="h-5 w-5 text-wood shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Phone / Mobile</p>
                    {settings.phonePrimary ? (
                      <div className="space-y-1">
                        <a
                          href={`tel:${settings.phonePrimary}`}
                          className="block hover:text-wood-dark"
                        >
                          +91 {settings.phonePrimary}
                        </a>
                        {settings.phoneSecondary && (
                          <a
                            href={`tel:${settings.phoneSecondary}`}
                            className="block hover:text-wood-dark"
                          >
                            +91 {settings.phoneSecondary}
                          </a>
                        )}
                      </div>
                    ) : (
                      <p className="italic text-charcoal-muted">[Add phone in Admin Settings]</p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Mail className="h-5 w-5 text-wood shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Email Address</p>
                    {settings.email ? (
                      <a
                        href={`mailto:${settings.email}`}
                        className="hover:text-wood-dark break-all"
                      >
                        {settings.email}
                      </a>
                    ) : (
                      <p className="italic text-charcoal-muted">
                        [Email address — update in Admin Settings]
                      </p>
                    )}
                  </div>
                </li>

                <li className="flex items-start gap-3">
                  <Clock className="h-5 w-5 text-wood shrink-0 mt-0.5" aria-hidden="true" />
                  <div>
                    <p className="font-semibold text-charcoal mb-0.5">Business Hours</p>
                    <p className="text-charcoal-muted">{settings.businessHours}</p>
                  </div>
                </li>
              </ul>

              <div className="pt-2 flex flex-wrap gap-3">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-whatsapp py-2.5 text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>WhatsApp Us</span>
                </a>
                {settings.googleMapsDirectionsUrl && (
                  <a
                    href={settings.googleMapsDirectionsUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-secondary py-2.5 text-sm"
                  >
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                    <span>Open in Maps</span>
                  </a>
                )}
              </div>
            </div>

            {/* Embedded Map */}
            <div className="rounded-2xl overflow-hidden border border-sand shadow-card bg-parchment">
              <iframe
                title={`${settings.businessName} location map`}
                src={embedSrc}
                width="100%"
                height="280"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="w-full h-72 border-0"
              />
            </div>
          </div>

          {/* Contact Form */}
          <div className="lg:col-span-7">
            <div className="bg-white border border-sand rounded-2xl p-6 sm:p-9 shadow-card">
              <p className="section-eyebrow mb-2">Enquiry Form</p>
              <h2 className="font-serif text-2xl sm:text-3xl font-semibold text-charcoal mb-2">
                Send Us a Message
              </h2>
              <p className="text-sm text-charcoal-muted mb-7">
                Share the product or service you are looking for and our team will respond
                as soon as possible.
              </p>
              <EnquiryForm categories={categories.map((c) => c.name)} />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

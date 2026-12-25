import Link from "next/link";
import { Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import type { BusinessSettingsDTO, CategoryDTO } from "@/lib/data";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface FooterProps {
  settings: BusinessSettingsDTO;
  categories: CategoryDTO[];
}

export function Footer({ settings, categories }: FooterProps) {
  const year = new Date().getFullYear();
  const waUrl = buildWhatsAppUrl(
    settings.whatsappNumber,
    "Hello Sahoo Interior Solution, I would like to connect with your team regarding interior materials."
  );

  return (
    <footer className="bg-charcoal text-ivory/85 border-t border-wood-dark/40">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 py-14 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Brand Column */}
          <div className="space-y-4">
            <Link href="/" className="inline-block focus:outline-none">
              <BrandLogo variant="light" showSubtitle />
            </Link>
            <p className="text-sm leading-relaxed text-ivory/75 max-w-xs">
              Interior materials, plywood, laminates, paints, WPC doors, aluminium works,
              electricals, plumbing pipes, and CCTV solutions under one roof in Cuttack, Odisha.
            </p>
            {(settings.gstNumber || settings.panNumber) && (
              <div className="pt-2 text-xs text-ivory/60 space-y-1 border-t border-ivory/10">
                {settings.gstNumber && <p>GSTIN: {settings.gstNumber}</p>}
                {settings.panNumber && <p>PAN: {settings.panNumber}</p>}
              </div>
            )}
          </div>

          {/* Quick Links */}
          <div>
            <h3 className="font-serif text-base font-semibold text-ivory tracking-wide mb-4">
              Quick Links
            </h3>
            <ul className="space-y-2.5 text-sm">
              {[
                { href: "/", label: "Home" },
                { href: "/about", label: "About Us & Owners" },
                { href: "/products", label: "Products & Services" },
                { href: "/gallery", label: "Project & Material Gallery" },
                { href: "/quote", label: "Request a Quotation" },
                { href: "/contact", label: "Contact Us" },
              ].map((link) => (
                <li key={link.href}>
                  <Link
                    href={link.href}
                    className="text-ivory/75 hover:text-gold-light transition-colors"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Categories */}
          <div>
            <h3 className="font-serif text-base font-semibold text-ivory tracking-wide mb-4">
              Categories
            </h3>
            <ul className="space-y-2.5 text-sm">
              {categories.slice(0, 8).map((cat) => (
                <li key={cat.slug}>
                  <Link
                    href={`/products/${cat.slug}`}
                    className="text-ivory/75 hover:text-gold-light transition-colors"
                  >
                    {cat.name}
                  </Link>
                </li>
              ))}
              {categories.length > 8 && (
                <li>
                  <Link
                    href="/products"
                    className="text-gold-light hover:text-white font-medium transition-colors"
                  >
                    View all {categories.length} categories →
                  </Link>
                </li>
              )}
            </ul>
          </div>

          {/* Contact Column */}
          <div>
            <h3 className="font-serif text-base font-semibold text-ivory tracking-wide mb-4">
              Contact Information
            </h3>
            <ul className="space-y-3.5 text-sm text-ivory/80">
              <li className="flex items-start gap-2.5">
                <MapPin className="h-4 w-4 text-gold-light shrink-0 mt-1" aria-hidden="true" />
                <span className="leading-relaxed">{settings.address}</span>
              </li>
              {settings.phonePrimary && (
                <li className="flex items-start gap-2.5">
                  <Phone className="h-4 w-4 text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
                  <div className="space-y-1">
                    <a
                      href={`tel:${settings.phonePrimary}`}
                      className="block hover:text-gold-light transition-colors"
                    >
                      +91 {settings.phonePrimary}
                    </a>
                    {settings.phoneSecondary && (
                      <a
                        href={`tel:${settings.phoneSecondary}`}
                        className="block hover:text-gold-light transition-colors"
                      >
                        +91 {settings.phoneSecondary}
                      </a>
                    )}
                  </div>
                </li>
              )}
              <li className="flex items-start gap-2.5">
                <Mail className="h-4 w-4 text-gold-light shrink-0 mt-0.5" aria-hidden="true" />
                {settings.email ? (
                  <a
                    href={`mailto:${settings.email}`}
                    className="hover:text-gold-light transition-colors break-all"
                  >
                    {settings.email}
                  </a>
                ) : (
                  <span className="text-ivory/55 italic">
                    [Email — update in Admin Settings]
                  </span>
                )}
              </li>
              <li className="pt-2">
                <a
                  href={waUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-md bg-[#1F7A4D] px-4 py-2 text-sm font-medium text-white hover:bg-[#196640] transition-colors"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Chat on WhatsApp</span>
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 pt-8 border-t border-ivory/10 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-ivory/60">
          <p>
            © {year} {settings.businessName}. All rights reserved.
          </p>
          <div className="flex items-center gap-5">
            <Link href="/contact" className="hover:text-ivory transition-colors">
              Enquiry
            </Link>
            <Link href="/quote" className="hover:text-ivory transition-colors">
              Quotation
            </Link>
            <Link href="/admin" className="hover:text-ivory transition-colors">
              Admin Portal
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}

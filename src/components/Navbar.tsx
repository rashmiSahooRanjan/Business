"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { Menu, MessageCircle, Phone, X } from "lucide-react";
import { BrandLogo } from "./BrandLogo";
import { buildWhatsAppUrl } from "@/lib/whatsapp";

interface NavbarProps {
  whatsappNumber: string;
  phonePrimary: string;
  phoneSecondary?: string;
}

const navLinks = [
  { href: "/", label: "Home" },
  { href: "/about", label: "About Us" },
  { href: "/products", label: "Products & Services" },
  { href: "/gallery", label: "Gallery" },
  { href: "/contact", label: "Contact" },
];

export function Navbar({ whatsappNumber, phonePrimary, phoneSecondary }: NavbarProps) {
  const pathname = usePathname();
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 12);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  useEffect(() => {
    setMenuOpen(false);
  }, [pathname]);

  const waUrl = buildWhatsAppUrl(
    whatsappNumber,
    "Hello Sahoo Interior Solution, I would like to enquire about your products and services."
  );

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-all duration-200 ${
        scrolled
          ? "bg-ivory/95 backdrop-blur-md border-b border-sand shadow-sm"
          : "bg-ivory border-b border-sand/70"
      }`}
    >
      {/* Subtle Top Utility Strip */}
      <div className="hidden md:block bg-charcoal text-ivory/85 text-xs">
        <div className="mx-auto max-w-7xl px-6 lg:px-8 h-9 flex items-center justify-between">
          <span className="tracking-wide">
            Plot No-2355, Jalasarapur, Kuanpal, Mahanga, Cuttack, Odisha - 754204
          </span>
          <div className="flex items-center gap-5">
            {phonePrimary && (
              <a
                href={`tel:${phonePrimary}`}
                className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+91 {phonePrimary}</span>
              </a>
            )}
            {phoneSecondary && (
              <a
                href={`tel:${phoneSecondary}`}
                className="inline-flex items-center gap-1.5 hover:text-gold-light transition-colors"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>+91 {phoneSecondary}</span>
              </a>
            )}
            <a
              href={waUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1.5 text-gold-light hover:text-white transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp Enquiry</span>
            </a>
          </div>
        </div>
      </div>

      {/* Main Navigation Row */}
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8 h-20 flex items-center justify-between gap-4">
        <Link
          href="/"
          className="focus:outline-none focus:ring-2 focus:ring-gold rounded-md"
          aria-label="Sahoo Interior Solution Home"
        >
          <BrandLogo variant="dark" compact />
        </Link>

        <nav
          aria-label="Primary navigation"
          className="hidden lg:flex items-center gap-1"
        >
          {navLinks.map((link) => {
            const active =
              link.href === "/"
                ? pathname === "/"
                : pathname.startsWith(link.href);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`px-3.5 py-2 text-sm font-medium rounded-md transition-colors focus:outline-none focus:ring-2 focus:ring-gold ${
                  active
                    ? "text-wood-dark bg-parchment"
                    : "text-charcoal-soft hover:text-wood-dark hover:bg-parchment/70"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        <div className="hidden lg:flex items-center gap-3">
          <Link
            href="/quote"
            className="inline-flex items-center justify-center rounded-md bg-charcoal px-5 py-2.5 text-sm font-medium text-ivory hover:bg-wood-dark transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gold"
          >
            Get a Quote
          </Link>
        </div>

        {/* Mobile menu trigger */}
        <button
          type="button"
          onClick={() => setMenuOpen((prev) => !prev)}
          aria-expanded={menuOpen}
          aria-controls="mobile-nav"
          aria-label={menuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="lg:hidden inline-flex items-center justify-center rounded-md p-2 text-charcoal hover:bg-parchment focus:outline-none focus:ring-2 focus:ring-gold"
        >
          {menuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
        </button>
      </div>

      {/* Mobile Drawer */}
      {menuOpen && (
        <div
          id="mobile-nav"
          className="lg:hidden border-t border-sand bg-ivory px-4 pb-6 pt-3 shadow-elevated"
        >
          <nav aria-label="Mobile navigation" className="flex flex-col gap-1">
            {navLinks.map((link) => {
              const active =
                link.href === "/"
                  ? pathname === "/"
                  : pathname.startsWith(link.href);
              return (
                <Link
                  key={link.href}
                  href={link.href}
                  className={`rounded-md px-3.5 py-3 text-base font-medium transition-colors ${
                    active
                      ? "bg-parchment text-wood-dark"
                      : "text-charcoal hover:bg-parchment/70"
                  }`}
                >
                  {link.label}
                </Link>
              );
            })}
            <div className="mt-4 pt-4 border-t border-sand flex flex-col gap-2.5">
              <Link
                href="/quote"
                className="w-full inline-flex items-center justify-center rounded-md bg-charcoal px-4 py-3 text-sm font-medium text-ivory hover:bg-wood-dark transition-colors"
              >
                Get a Quote
              </Link>
              <a
                href={waUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="w-full inline-flex items-center justify-center gap-2 rounded-md bg-[#1F7A4D] px-4 py-3 text-sm font-medium text-white hover:bg-[#196640] transition-colors"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp Enquiry</span>
              </a>
              {phonePrimary && (
                <a
                  href={`tel:${phonePrimary}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-stone-250 px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-parchment transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call +91 {phonePrimary}</span>
                </a>
              )}
              {phoneSecondary && (
                <a
                  href={`tel:${phoneSecondary}`}
                  className="w-full inline-flex items-center justify-center gap-2 rounded-md border border-stone-250 px-4 py-2.5 text-sm font-medium text-charcoal hover:bg-parchment transition-colors"
                >
                  <Phone className="h-4 w-4" aria-hidden="true" />
                  <span>Call +91 {phoneSecondary}</span>
                </a>
              )}
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}

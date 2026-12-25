import type { BusinessSettingsDTO } from "@/lib/data";

interface StructuredDataProps {
  data: Record<string, unknown>;
}

export function JsonLd({ data }: StructuredDataProps) {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

export function buildLocalBusinessSchema(
  settings: BusinessSettingsDTO,
  siteUrl: string
) {
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: settings.businessName,
    description: settings.seo.defaultDescription,
    url: siteUrl,
    logo: `${siteUrl}/images/logo-mark.svg`,
    image: `${siteUrl}${settings.seo.ogImage || "/images/hero-interior.jpg"}`,
    address: {
      "@type": "PostalAddress",
      streetAddress: settings.address,
      addressLocality: settings.city,
      addressRegion: settings.state,
      postalCode: settings.postalCode,
      addressCountry: "IN",
    },
    areaServed: [settings.city, settings.state],
  };

  if (settings.phonePrimary) {
    schema.telephone = `+91-${settings.phonePrimary}`;
  }
  if (settings.email) {
    schema.email = settings.email;
  }

  const sameAs = Object.values(settings.socialLinks).filter(Boolean);
  if (sameAs.length > 0) {
    schema.sameAs = sameAs;
  }

  return schema;
}

import { siteConfig } from "@/config/siteConfig";

function Script({ data }: { data: object }) {
  return <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\u003c") }} />;
}

export function LocalBusinessJsonLd() {
  const c = siteConfig.contact;
  return (
    <Script
      data={{
        "@context": "https://schema.org",
        "@type": "Store",
        name: siteConfig.name,
        description: siteConfig.description,
        url: siteConfig.url,
        logo: `${siteConfig.url}/logo.svg`,
        telephone: `+${c.mobileIntl}`,
        email: c.email,
        address: {
          "@type": "PostalAddress",
          streetAddress: c.address.street,
          addressLocality: c.address.city,
          addressRegion: c.address.region,
          postalCode: c.address.postalCode,
          addressCountry: c.address.country,
        },
        areaServed: siteConfig.serviceArea,
        sameAs: Object.values(siteConfig.social).filter(Boolean),
      }}
    />
  );
}

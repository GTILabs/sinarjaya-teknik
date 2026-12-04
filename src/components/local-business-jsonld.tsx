import { getServices } from "@/lib/data";
import { site } from "@/lib/site";

export async function LocalBusinessJsonLd() {
  const services = await getServices();
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phoneTel,
    image: `${site.url}/images/ss.jpg`,
    logo: `${site.url}/images/lst.png`,
    areaServed: [
      { "@type": "City", name: "Bandung" },
      { "@type": "City", name: "Cimahi" },
    ],
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: "Layanan Service",
      itemListElement: services.map((s) => ({
        "@type": "Offer",
        itemOffered: { "@type": "Service", name: s.name, description: s.short },
      })),
    },
  };
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data).replace(/</g, "\\u003c") }}
    />
  );
}

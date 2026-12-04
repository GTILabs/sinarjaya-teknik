import { getServices, getSettings } from "@/lib/data";
import { parseCoords } from "@/lib/settings";
import { site } from "@/lib/site";

export async function LocalBusinessJsonLd() {
  const [services, settings] = await Promise.all([getServices(), getSettings()]);
  const coords = parseCoords(settings.mapQuery);
  const data = {
    "@context": "https://schema.org",
    "@type": "HomeAndConstructionBusiness",
    name: site.name,
    description: site.description,
    url: site.url,
    telephone: site.phoneTel,
    image: `${site.url}/images/ss.jpg`,
    logo: `${site.url}/images/lst.png`,
    ...(settings.address
      ? { address: { "@type": "PostalAddress", streetAddress: settings.address, addressCountry: "ID" } }
      : {}),
    ...(coords ? { geo: { "@type": "GeoCoordinates", latitude: coords.lat, longitude: coords.lng } } : {}),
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

import { siteConfig } from "@/config/site";
import { siteContent } from "@/content/site";

/** Schema.org Event for Google rich results & AI understanding */
export function EventJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Event",
    name: siteConfig.eventName,
    description: siteConfig.description,
    startDate: siteConfig.event.startDate,
    endDate: siteConfig.event.endDate,
    eventStatus: "https://schema.org/EventScheduled",
    eventAttendanceMode: "https://schema.org/OfflineEventAttendanceMode",
    location: {
      "@type": "Place",
      name: `${siteContent.brand.event.venue}, ${siteContent.brand.event.cityCountry}`,
      address: {
        "@type": "PostalAddress",
        addressLocality: "Kharagpur",
        addressRegion: "WB",
        addressCountry: "IN",
      },
      geo: {
        "@type": "GeoCoordinates",
        latitude: 22.3149,
        longitude: 87.3105,
      },
    },
    organizer: {
      "@type": "Organization",
      name: "Entrepreneurship Cell, IIT Kharagpur",
      url: siteConfig.url,
    },
    offers: {
      "@type": "Offer",
      url: `${siteConfig.url}/#tickets`,
      availability: "https://schema.org/InStock",
      priceCurrency: "INR",
    },
    image: `${siteConfig.url}/opengraph-image`,
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

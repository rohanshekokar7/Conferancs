import { siteConfig } from "@/config/site";
import { siteContent } from "@/content/site";

export function OrganizationJsonLd() {
  const data = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: "Entrepreneurship Cell, IIT Kharagpur",
    url: siteConfig.url,
    description: siteConfig.description,
    sameAs: [
      siteContent.brand.social.facebook,
      siteContent.brand.social.linkedin,
      siteContent.brand.social.instagram,
      siteContent.brand.social.website,
    ],
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(data) }}
    />
  );
}

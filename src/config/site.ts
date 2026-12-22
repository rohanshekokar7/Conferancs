import { siteContent } from "@/content/site";

/**
 * Central SEO / branding config. Override NEXT_PUBLIC_SITE_URL when you use your own domain.
 */
export const siteConfig = {
  name: siteContent.brand.name,
  eventName: siteContent.brand.eventName,
  titleTemplate: `%s | ${siteContent.brand.eventName}`,
  defaultTitle: `${siteContent.brand.eventName} — ${siteContent.brand.tagline}`,
  description: siteContent.brand.description,
  /** Canonical site origin — no trailing slash */
  url: siteContent.brand.url,
  locale: siteContent.brand.locale,
  keywords: [...siteContent.brand.keywords],
  twitter: {
    site: "@ecell_iitkgp",
    creator: "@ecell_iitkgp",
  },
  /** Geo hints for search & rich results */
  geo: siteContent.brand.geo,
  event: {
    startDate: siteContent.brand.event.startDate,
    endDate: siteContent.brand.event.endDate,
    timeZone: siteContent.brand.event.timeZone,
  },
} as const;

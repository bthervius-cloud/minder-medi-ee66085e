import { businessConfig } from "./business";
import { servicesConfig } from "./services";
import { areasConfig } from "./areas";

/**
 * Centralized SEO configuration.
 *
 * The production domain is the single source of truth for all canonical / OG
 * URLs. Update `businessConfig.website` when cloning for a new client and the
 * canonical URLs, sitemap and robots.txt will follow automatically.
 */

export interface SeoPageMeta {
  title: string;
  description: string;
  /** Path relative to the site root, e.g. "/services/roof-repair". Omit for homepage. */
  path?: string;
  /** When true, search engines are asked not to index the page. Default false. */
  noindex?: boolean;
  /** Optional override for the Open Graph / social preview image. */
  ogImage?: string;
}

const SITE_URL = (businessConfig.website || "").replace(/\/+$/, "");

/**
 * Default social preview image for the whole site.
 * Driven by config so no previous client's image can ship in the template.
 */
export const defaultOgImage = businessConfig.ogImageUrl || "/og-image.png";

export const seoConfig = {
  siteUrl: SITE_URL,
  defaultImage: defaultOgImage,
  homepage: {
    title: `${businessConfig.businessName} | ${businessConfig.primaryServiceCategory}`,
    description: `${businessConfig.businessName} provides professional ${businessConfig.primaryServiceCategory.toLowerCase()} services in ${businessConfig.city}, ${businessConfig.state} and surrounding areas. Request a free quote today.`,
  },
  about: {
    title: `About Us | ${businessConfig.businessName}`,
    description: `Learn about ${businessConfig.businessName}, providing trusted ${businessConfig.primaryServiceCategory.toLowerCase()} services in ${businessConfig.city}, ${businessConfig.state} since ${businessConfig.establishedYear}.`,
  },
  contact: {
    title: `Contact Us | ${businessConfig.businessName}`,
    description: `Get in touch with ${businessConfig.businessName} today to schedule a service or request more information.`,
  },
  quote: {
    title: `Get a Free Quote | ${businessConfig.businessName}`,
    description: `Request a free, no-obligation quote from ${businessConfig.businessName} for your next project.`,
  },
  terms: {
    title: `Terms of Service | ${businessConfig.businessName}`,
    description: `Read the Terms of Service for ${businessConfig.businessName} SMS messaging services, including consent, opt-out instructions, data rates, and contact information.`,
  },
  privacy: {
    title: `Privacy Policy | ${businessConfig.businessName}`,
    description: `Read the Privacy Policy for ${businessConfig.businessName}, including how personal data may be collected, used, shared, retained, and protected.`,
  },
  notFound: {
    title: `Page Not Found | ${businessConfig.businessName}`,
    description: `The page you were looking for could not be found.`,
  },
};

/** Build an absolute URL from a path relative to the site root. */
export function buildUrl(path?: string): string {
  if (path && /^https?:\/\//i.test(path)) return path;
  if (!path || path === "/") return SITE_URL || "/";
  const clean = path.startsWith("/") ? path : `/${path}`;
  return SITE_URL ? `${SITE_URL}${clean}` : clean;
}

/**
 * Build the full set of SEO meta for a page. Public pages default to
 * "index, follow" unless explicitly overridden with `noindex: true`.
 */
export function buildPageMeta(meta: SeoPageMeta) {
  const url = buildUrl(meta.path);
  const image = meta.ogImage
    ? meta.ogImage.startsWith("http")
      ? meta.ogImage
      : buildUrl(meta.ogImage)
    : buildUrl(defaultOgImage);
  const robots = meta.noindex ? "noindex, nofollow" : "index, follow";
  return {
    title: meta.title,
    description: meta.description,
    canonical: url,
    robots,
    og: {
      title: meta.title,
      description: meta.description,
      url,
      image,
      type: "website",
    },
    twitter: {
      card: "summary_large_image",
      title: meta.title,
      description: meta.description,
      image,
    },
  };
}

/* ------------------------------------------------------------------ */
/* Structured data (JSON-LD)                                          */
/* ------------------------------------------------------------------ */

/**
 * LocalBusiness / Organization schema generated from config.
 * Does NOT fabricate reviews, ratings, prices or coordinates — those are only
 * emitted when real values are provided in businessConfig.
 */
export function buildLocalBusinessSchema() {
  if (!businessConfig.publishBusinessSchema) return null;
  const schema: Record<string, unknown> = {
    "@context": "https://schema.org",
    "@type": "LocalBusiness",
    name: businessConfig.businessName,
    url: SITE_URL,
    telephone: businessConfig.phone,
    email: businessConfig.email,
    address: {
      "@type": "PostalAddress",
      streetAddress: businessConfig.address,
      addressLocality: businessConfig.city,
      addressRegion: businessConfig.state,
      postalCode: businessConfig.zip,
      addressCountry: "US",
    },
  };

  if (businessConfig.serviceRadius) {
    schema["areaServed"] =
      `${businessConfig.city}, ${businessConfig.state} and surrounding areas (within ${businessConfig.serviceRadius})`;
  }

  if (businessConfig.businessHours?.length) {
    schema["openingHoursSpecification"] = businessConfig.businessHours
      .filter((h) => h.hours && h.hours.toLowerCase() !== "closed")
      .map((h) => ({
        "@type": "OpeningHoursSpecification",
        dayOfWeek: h.days,
        description: h.hours,
      }));
  }

  if (businessConfig.socialLinks) {
    const sameAs = [
      businessConfig.socialLinks.facebook,
      businessConfig.socialLinks.instagram,
      businessConfig.socialLinks.linkedin,
      businessConfig.socialLinks.twitter,
      businessConfig.googleBusinessProfileUrl,
    ].filter(Boolean);
    if (sameAs.length) schema["sameAs"] = sameAs;
  } else if (businessConfig.googleBusinessProfileUrl) {
    schema["sameAs"] = [businessConfig.googleBusinessProfileUrl];
  }

  return schema;
}

/** WebSite schema (sitelinks search box friendly). */
export function buildWebSiteSchema() {
  return {
    "@context": "https://schema.org",
    "@type": "WebSite",
    name: businessConfig.businessName,
    url: SITE_URL,
  };
}

/** Service schema for an individual service page. */
export function buildServiceSchema(serviceSlug: string) {
  const service = servicesConfig.find((s) => s.slug === serviceSlug);
  if (!service || !businessConfig.publishBusinessSchema) return null;
  return {
    "@context": "https://schema.org",
    "@type": service.schemaServiceType || "Service",
    name: service.name,
    description: service.shortDescription,
    provider: {
      "@type": "LocalBusiness",
      name: businessConfig.businessName,
      url: SITE_URL,
      telephone: businessConfig.phone,
    },
    areaServed: {
      "@type": "City",
      name: `${businessConfig.city}, ${businessConfig.state}`,
    },
    url: buildUrl(`/services/${service.slug}`),
  };
}

/**
 * Resolve the SEO title for a service page.
 * Falls back to a config-driven title so cloning never leaves a stale
 * "Your Business Name" string in the page <title>.
 */
export function getServiceSeoTitle(service: { name: string; seoTitle?: string }): string {
  if (service.seoTitle && !service.seoTitle.includes("Your Business Name")) {
    return service.seoTitle;
  }
  return `${service.name} | ${businessConfig.businessName}`;
}

/**
 * Resolve the SEO description for a service page.
 * Falls back to a config-driven description when the placeholder text is
 * still present.
 */
export function getServiceSeoDescription(service: {
  name: string;
  shortDescription: string;
  seoDescription?: string;
}): string {
  if (service.seoDescription && !service.seoDescription.includes("Your Business Name")) {
    return service.seoDescription;
  }
  return `Professional ${service.name.toLowerCase()} services in ${businessConfig.city}, ${businessConfig.state} from ${businessConfig.businessName}. Request a free quote today.`;
}

/** Resolve the SEO title for an area page (config-driven fallback). */
export function getAreaSeoTitle(area: { city: string; state: string; seoTitle?: string }): string {
  if (area.seoTitle && !area.seoTitle.includes("Your Business Name")) {
    return area.seoTitle;
  }
  return `${businessConfig.primaryServiceCategory} in ${area.city}, ${area.state} | ${businessConfig.businessName}`;
}

/** Resolve the SEO description for an area page (config-driven fallback). */
export function getAreaSeoDescription(area: {
  city: string;
  state: string;
  seoDescription?: string;
}): string {
  if (area.seoDescription && !area.seoDescription.includes("Your Business Name")) {
    return area.seoDescription;
  }
  return `Trusted ${businessConfig.primaryServiceCategory.toLowerCase()} services for homes and businesses in ${area.city}, ${area.state}. Contact ${businessConfig.businessName} for a free quote.`;
}

/** FAQPage schema for any page that has FAQs. */
export function buildFaqSchema(faqs: { question: string; answer: string }[]) {
  if (!faqs?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

/** BreadcrumbList schema from an ordered list of label/path pairs. */
export function buildBreadcrumbSchema(crumbs: { name: string; path: string }[]) {
  if (!crumbs?.length) return null;
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: crumbs.map((c, i) => ({
      "@type": "ListItem",
      position: i + 1,
      name: c.name,
      item: buildUrl(c.path),
    })),
  };
}

/* ------------------------------------------------------------------ */
/* Sitemap generation                                                 */
/* ------------------------------------------------------------------ */

export interface SitemapEntry {
  path: string;
  /** Optional last-modified ISO date. */
  lastmod?: string;
}

/**
 * Returns the list of public, indexable routes generated from config.
 * Intentionally noindexed pages are excluded.
 */
export function buildSitemapEntries(): SitemapEntry[] {
  const entries: SitemapEntry[] = [
    { path: "/" },
    { path: "/about" },
    { path: "/contact" },
    { path: "/get-free-quote" },
  ];

  servicesConfig.forEach((service) => {
    entries.push({ path: `/services/${service.slug}` });
  });

  areasConfig.forEach((area) => {
    entries.push({ path: `/areas/${area.slug}` });
  });

  return entries;
}

export function buildSitemapXml(): string {
  const entries = buildSitemapEntries();
  const urls = entries
    .map((e) => {
      const loc = buildUrl(e.path).replace(/&/g, "&amp;");
      const lastmod = e.lastmod ? `<lastmod>${e.lastmod}</lastmod>` : "";
      return `  <url>\n    <loc>${loc}</loc>${lastmod}\n  </url>`;
    })
    .join("\n");
  return `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n${urls}\n</urlset>`;
}

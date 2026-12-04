const SITE_NAME = "Arrowhead Research";
const DEFAULT_DESCRIPTION =
  "Arrowhead Research empowers military servicemembers with hands-on engineering experience, mentorship, and real-world technical challenges. Build. Break. Hack. Repeat.";

export interface PageMetadata {
  title: string;
  description: string;
  ogImage?: string;
  type?: "website" | "article";
}

export function createPageMetadata(metadata: PageMetadata): PageMetadata {
  return {
    ...metadata,
    title: `${metadata.title} | ${SITE_NAME}`,
  };
}

export function getOrganizationJsonLd(site: URL): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: SITE_NAME,
    url: site.origin,
    logo: new URL("/images/arrowhead-wordmark-horizontal-fullcolor.svg", site)
      .href,
    description: DEFAULT_DESCRIPTION,
    email: "info@arrowheadresearch.org",
    sameAs: ["https://donorbox.org/arrowhead-research-inc"],
  };
}

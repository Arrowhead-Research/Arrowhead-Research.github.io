export const SITE_NAME = "Arrowhead Research";
const DEFAULT_DESCRIPTION =
  "Arrowhead Research empowers military servicemembers with hands-on engineering experience, mentorship, and real-world technical challenges. Build. Break. Hack. Repeat.";

export const DEFAULT_SOCIAL_IMAGE =
  "/images/arrowhead-social-share-1200x630.png";
export const ORGANIZATION_ID = "https://arrowheadresearch.org/#org";

export function getOrganizationJsonLd(site: URL): Record<string, unknown> {
  return {
    "@context": "https://schema.org",
    "@type": "Organization",
    "@id": ORGANIZATION_ID,
    nonprofitStatus: "https://schema.org/Nonprofit501c3",
    name: SITE_NAME,
    url: site.origin,
    logo: new URL("/images/arrowhead-wordmark-horizontal-fullcolor.svg", site)
      .href,
    description: DEFAULT_DESCRIPTION,
    email: "info@arrowheadresearch.org",
    sameAs: ["https://donorbox.org/arrowhead-research-inc"],
  };
}

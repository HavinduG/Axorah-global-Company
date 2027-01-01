import { SITE_URL } from "@/config/seo";
import { getSocialLinks } from "@/config/social";
import type { AcfData } from "@/lib/types";

function JsonLd({ data }: { data: object }) {
  return (
    <script
      type="application/ld+json"
      // "<" is escaped so CMS text can never close the script tag.
      dangerouslySetInnerHTML={{
        __html: JSON.stringify({ "@context": "https://schema.org", ...data }).replace(/</g, "\\u003c"),
      }}
    />
  );
}

/** Contact details and logo come from the CMS; anything blank there is left out. */
export function OrganizationJsonLd({ acf, description }: { acf: AcfData; description: string }) {
  const contact = (word: string) =>
    acf.contact_details
      ?.find((c) => c.contact_detail_title?.toLowerCase().includes(word))
      ?.contact_details_?.trim() || undefined;
  const logo = typeof acf.header_logo === "object" ? acf.header_logo.url : acf.header_logo;
  const profiles = getSocialLinks(acf).map((s) => s.url);

  return (
    <JsonLd
      data={{
        "@type": "Organization",
        "@id": `${SITE_URL}/#organization`,
        name: "ZenonTec",
        url: `${SITE_URL}/`,
        logo: logo || undefined,
        description,
        email: contact("mail"),
        telephone: contact("phone"),
        address: contact("address"),
        sameAs: profiles.length ? profiles : undefined,
      }}
    />
  );
}

/** Home is added automatically; list the remaining levels, ending with the current page. */
export function BreadcrumbJsonLd({ items }: { items: { name: string; path: string }[] }) {
  return (
    <JsonLd
      data={{
        "@type": "BreadcrumbList",
        itemListElement: [{ name: "Home", path: "/" }, ...items].map(({ name, path }, i) => ({
          "@type": "ListItem",
          position: i + 1,
          name,
          item: SITE_URL + path,
        })),
      }}
    />
  );
}

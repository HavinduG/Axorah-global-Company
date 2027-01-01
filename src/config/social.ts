import type { AcfData } from "@/lib/types";

/**
 * Official ZenonTec profiles, keyed by the CMS icon name ("facebook",
 * "instagram", "linkedin"). Used when the CMS link is blank.
 * Add only profiles the business has confirmed: anything missing stays hidden.
 */
const OFFICIAL_PROFILES: Partial<Record<string, string>> = {};

const LABELS: Partial<Record<string, string>> = {
  facebook: "Facebook",
  instagram: "Instagram",
  linkedin: "LinkedIn",
};

/** Social links that have a real destination; the rest are left out. */
export function getSocialLinks(acf?: AcfData) {
  return (acf?.social_media || []).flatMap(({ social_media_icon: icon, social_media_link }) => {
    const name = icon?.name?.toLowerCase() ?? "";
    const url = social_media_link || OFFICIAL_PROFILES[name];
    return /^https?:\/\//.test(url ?? "")
      ? [{ url: url!, iconUrl: icon?.url, label: `ZenonTec on ${LABELS[name] ?? "social media"}` }]
      : [];
  });
}

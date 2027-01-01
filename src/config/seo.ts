export const SITE_URL = "https://www.zenontec.com";

export interface PageSeo {
  title: string;
  description: string;
}

export interface ProjectSeo extends PageSeo {
  /** "concept" is a ZenonTec design demo, never presented as completed client work. */
  kind: "client" | "concept";
}

export const ABOUT_SEO: PageSeo = {
  title: "About ZenonTec | IT and Digital Marketing in Sri Lanka",
  description:
    "ZenonTec is a Sri Lanka-based IT solutions and digital marketing company building websites, software and campaigns for startups, SMEs and growing brands.",
};

/**
 * Keyed by WordPress project slug. Projects not listed here fall back to their
 * WordPress title, description and image (see src/lib/seo.ts).
 */
export const PROJECT_SEO: Partial<Record<string, ProjectSeo>> = {
  "100px-lk-professional-portrait-photography-website-in-sri-lanka": {
    kind: "client",
    title: "100px.lk Portrait Photography Website | ZenonTec",
    description:
      "100px.lk is a portrait photography studio website in Sri Lanka with package pages, galleries and online booking, designed and built by ZenonTec.",
  },
  "agani-fine-art-weddings-wedding-website-digital-marketing-project": {
    kind: "client",
    title: "AGANI Fine Art Weddings Website | ZenonTec",
    description:
      "Website for AGANI Fine Art Weddings, a wedding photography and cinematography brand in Sri Lanka, with SEO, social media and Meta ads by ZenonTec.",
  },
  "asi-cargo-cargo-website-digital-marketingproject": {
    kind: "client",
    title: "ASI Cargo Website and Quote Requests | ZenonTec",
    description:
      "ASI Cargo ships from the UAE to Sri Lanka. ZenonTec built its website for quotation requests and WhatsApp enquiries, with SEO and Meta ad campaigns.",
  },
  "aziyon-business-setup-website-seo-and-digitalmarketing-project": {
    kind: "client",
    title: "Aziyon Business Setup Website and SEO | ZenonTec",
    description:
      "Website management, SEO, content updates and Zoho support for Aziyon, a UAE business setup and corporate services company, delivered by ZenonTec.",
  },
  "blush-e-commerce-website-and-full-digitalmarketing-project": {
    kind: "client",
    title: "Blush E-Commerce Website and Marketing | ZenonTec",
    description:
      "Online store for Blush, a baby and kids clothing brand in Sri Lanka, with product collections, WhatsApp ordering, branding and Meta ads by ZenonTec.",
  },
  "ceylon-wedding-planners-by-savika-weddingplanning-seo-and-digital-marketing-project": {
    kind: "client",
    title: "Ceylon Wedding Planners by Savika SEO | ZenonTec",
    description:
      "SEO, website content and digital marketing for Ceylon Wedding Planners by Savika, reaching couples in Sri Lanka and overseas Sri Lankan communities.",
  },
  "shizora-luxury-beauty-e-commerce-digitalmarketing-project": {
    kind: "client",
    title: "Shizora Beauty E-Commerce Website | ZenonTec",
    description:
      "E-commerce website for Shizora, a Japanese beauty and skincare brand in the UAE, with product listings, SEO, branding and marketing by ZenonTec.",
  },
  "suraksha-life-healthcare-website-digitalmarketing-project": {
    kind: "client",
    title: "Suraksha Life Healthcare Website | ZenonTec",
    description:
      "Healthcare and cancer awareness website for Suraksha Life in Sri Lanka, with service information, WhatsApp appointment enquiries and SEO by ZenonTec.",
  },
  "3d-interactive-experience": {
    kind: "concept",
    title: "3D Animation Studio Website Concept | ZenonTec",
    description:
      "Website concept by ZenonTec for a 3D animation studio, with scroll-driven transitions, layered 3D visuals and responsive layouts. A demo, not client work.",
  },
  "axorahglobal-dynamic-web-concept": {
    kind: "concept",
    title: "AxorahGlobal Interactive Website Concept | ZenonTec",
    description:
      "AxorahGlobal is a ZenonTec design concept for an AI and software brand, exploring interactive motion, clear visual hierarchy and fast responsive pages.",
  },
  "motion-driven-landing-experience": {
    kind: "concept",
    title: "Motion Design for an Agency Landing Page | ZenonTec",
    description:
      "Landing page concept by ZenonTec for a creative agency, with scroll choreography, fluid section transitions and responsive layouts for every screen.",
  },
};

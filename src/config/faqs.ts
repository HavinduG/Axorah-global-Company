export interface Faq {
  title: string;
  description: string;
  link?: { href: string; label: string };
}

/**
 * Shown on /services after the main FAQs, in this order. A question that is
 * already in the main list is skipped. Answers restate published content
 * (services page, terms): get business approval before adding new commitments.
 */
export const ADDITIONAL_FAQS: Faq[] = [
  {
    title: "What factors affect the cost of website development?",
    description:
      "The main factors are the deliverables, milestones, revisions and support your project needs. Advertising spend, domains, hosting and licences are separate unless your quotation includes them. We ask for your approval before adding any extra cost.",
    link: { href: "/contact", label: "Request a quotation" },
  },
  {
    title: "What are the typical stages of website development?",
    description:
      "We work in five stages: understand your business and goals, plan the scope and timeline, build the website, test and launch it, then support its growth with ongoing improvements. You review each milestone against the agreed requirements.",
    link: { href: "/work", label: "See our projects" },
  },
  {
    title: "What information and materials does the client need to provide?",
    description:
      "To start, send us your business details, goals, required service, timeline and budget. During the project we need accurate instructions, suitable content that you have permission to use, and authorised access where required. Late material or approvals may affect delivery dates.",
    link: { href: "/contact", label: "Send your project details" },
  },
  {
    title: "What is included in monthly website maintenance and support?",
    description:
      "Monthly support can cover website updates, SEO, social media management, paid ads, campaign optimization, reporting and inquiry improvement. Your support plan defines exactly what is included. New features and additional revisions are estimated separately.",
    link: { href: "/contact", label: "Ask about monthly support" },
  },
  {
    title: "How can international clients work with ZenonTec?",
    description:
      "Contact us through the website form or WhatsApp with your requirements. We work from Sri Lanka with clients in the UAE and worldwide. Your written quotation sets the currency, milestone fees and payment dates before work starts.",
    link: {
      href: "/project/aziyon-business-setup-website-seo-and-digitalmarketing-project",
      label: "See our work for Aziyon in the UAE",
    },
  },
];

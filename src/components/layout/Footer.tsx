"use client";

import React from "react";
import Link from "next/link";
import { motion } from "framer-motion";
import {
  Facebook,
  Instagram,
  Linkedin,
  MapPin,
  Mail,
  Phone,
  ExternalLink,
} from "lucide-react";
import { AcfData } from "@/lib/types";

const contactDetails = [
  {
    title: "Address",
    text: "233/3 Magammana ,Homagama ,10200 , Sri Lanka",
    icon: MapPin,
  },
  { title: "mail", text: "havindugayan@gmail.com", icon: Mail },
  { title: "phone number", text: "0704721009", icon: Phone },
];

const socialMediaLinks = [
  {
    name: "Facebook",
    url: "https://web.facebook.com/profile.php?id=100074296403446",
    icon: Facebook,
  },
  {
    name: "Instagram",
    url: "https://www.instagram.com/havindu.gayan",
    icon: Instagram,
  },
  {
    name: "LinkedIn",
    url: "https://www.linkedin.com/in/havindu-ranathunga",
    icon: Linkedin,
  },
];

const footerPageLinks = [
  { page_name: "Home", page_link: "/" },
  { page_name: "Services", page_link: "/services" },
  { page_name: "About", page_link: "/about" },
  { page_name: "Work", page_link: "/work" },
  { page_name: "Contact", page_link: "/contact" },
];

const supportLinksFallback = [
  { support_link_name: "Privacy policy", support_link_url: "/privacy-policy" },
  { support_link_name: "Refund policy", support_link_url: "/refund-policy" },
  { support_link_name: "Terms & Conditions", support_link_url: "/terms-and-conditions" },
];

interface FooterProps {
  acfData?: AcfData;
}

export const Footer = ({ acfData }: FooterProps) => {
  // Use dynamic data with fallbacks
  const contacts =
    acfData?.contact_details ||
    contactDetails.map((c) => ({
      acf_fc_layout: "contact",
      contact_detail_title: c.title,
      contact_image: { url: "" },
      contact_details_: c.text,
    }));

  // Links left blank in the CMS use the matching route above, or are hidden.
  const socials = (
    acfData?.social_media ||
    socialMediaLinks.map((s) => ({
      acf_fc_layout: "social_media",
      social_media_icon: { url: "" },
      social_media_link: s.url,
    }))
  ).filter((s) => s.social_media_link);

  const exploreLinks = (acfData?.footer_page_links || footerPageLinks)
    .map(({ page_name, page_link }) => ({
      page_name,
      page_link:
        page_link ||
        footerPageLinks.find((l) => l.page_name === page_name)?.page_link,
    }))
    .filter((l) => l.page_link);
  const legalLinks = (acfData?.support_links || supportLinksFallback)
    .map(({ support_link_name, support_link_url }) => ({
      support_link_name,
      support_link_url:
        support_link_url ||
        supportLinksFallback.find(
          (l) => l.support_link_name === support_link_name,
        )?.support_link_url,
    }))
    .filter((l) => l.support_link_url);
  return (
    <footer className="bg-black text-white pt-12 md:pt-16 pb-8 border-t border-white/10 relative overflow-hidden">
      {/* Subtle top glow */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-3/4 h-[1px] bg-gradient-to-r from-transparent via-blue-900/50 to-transparent" />

      <div className="max-w-[1400px] mx-auto px-6 lg:px-12">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-x-6 gap-y-10 md:gap-12 lg:gap-8 mb-12 md:mb-20">
          {/* Brand & Contact Column */}
          <div className="col-span-2 flex flex-col items-start justify-start">
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="lg:-mt-2"
            >
              <Link href="/" className="mb-4 block inline-block">
                {acfData?.footer_logo ? (
                  // eslint-disable-next-line @next/next/no-img-element
                  <imgloading="lazy"decoding="async"
                    src={
                      typeof acfData.footer_logo === "string"
                        ? acfData.footer_logo
                        : acfData.footer_logo.url
                    }
                    alt="Footer Logo"
                    className="h-10 md:h-12 lg:h-14 w-auto object-contain object-left-top"
                  />
                ) : (
                  <span className="text-4xl md:text-5xl font-bold tracking-tighter">
                    ZenonTec.
                  </span>
                )}
              </Link>
              <p className="text-gray-400 text-sm leading-relaxed mb-8 max-w-sm">
                <b>ZenonTec </b>
                <br />
                Sri Lanka based IT solutions and digital marketing company
                helping businesses worldwide build websites, software systems,
                e-commerce platforms, SEO strategies, paid campaigns, and
                digital growth solutions.
              </p>

              {/* Contact Details beneath brand */}
              <ul className="space-y-4">
                {contacts.map((contact, idx) => {
                  // Determine if it's an email, phone, or regular text based on the title
                  const titleStr = (
                    contact.contact_detail_title || ""
                  ).toLowerCase();

                  let href = "";
                  let isLink = false;
                  let IconComponent = MapPin;

                  if (titleStr.includes("mail") || titleStr.includes("email")) {
                    href = `mailto:${contact.contact_details_}`;
                    isLink = true;
                    IconComponent = Mail;
                  } else if (
                    titleStr.includes("phone") ||
                    titleStr.includes("call")
                  ) {
                    href = `tel:${contact.contact_details_}`;
                    isLink = true;
                    IconComponent = Phone;
                  }

                  return (
                    <li key={idx}>
                      {isLink ? (
                        <Link
                          href={href}
                          className="flex items-center gap-3 text-gray-400 hover:text-white transition-colors group w-fit"
                        >
                          {contact.contact_image?.url ? (
                            <imgloading="lazy"decoding="async"
                              src={contact.contact_image.url}
                              alt={contact.contact_detail_title}
                              className="w-5 h-5 object-contain invert opacity-70 group-hover:opacity-100 group-hover:scale-110 transition-all flex-shrink-0"
                            />
                          ) : (
                            <IconComponent
                              size={18}
                              className="group-hover:scale-110 transition-transform"
                            />
                          )}
                          <span className="text-sm break-all sm:break-normal group-hover:underline decoration-white/30 underline-offset-4">
                            {contact.contact_details_}
                          </span>
                        </Link>
                      ) : (
                        <div className="flex items-center gap-3 text-gray-400">
                          {contact.contact_image?.url ? (
                            <imgloading="lazy"decoding="async"
                              src={contact.contact_image.url}
                              alt={contact.contact_detail_title}
                              className="w-5 h-5 object-contain invert opacity-70 flex-shrink-0"
                            />
                          ) : (
                            <MapPin size={18} />
                          )}
                          <span className="text-sm">
                            {contact.contact_details_}
                          </span>
                        </div>
                      )}
                    </li>
                  );
                })}
              </ul>
            </motion.div>
          </div>

          {/* Page Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex flex-col"
          >
            <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-6">
              Explore
            </h3>
            <ul className="space-y-4">
              {exploreLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.page_link || "/"}
                    className="text-gray-300 hover:text-white transition-colors text-sm hover:underline decoration-white/30 underline-offset-4"
                  >
                    {link.page_name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>

          {/* Support Links Column */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.3 }}
            className="flex flex-col"
          >
            <h3 className="text-sm font-semibold tracking-wider text-gray-500 uppercase mb-6">
              Legal
            </h3>
            <ul className="space-y-4">
              {legalLinks.map((link, idx) => (
                <li key={idx}>
                  <Link
                    href={link.support_link_url || "/"}
                    className="text-gray-300 hover:text-white transition-colors text-sm"
                  >
                    {link.support_link_name}
                  </Link>
                </li>
              ))}
            </ul>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="pt-8 border-t border-white/10 flex flex-col-reverse md:flex-row items-center justify-between gap-5 md:gap-4 text-xs text-gray-500 text-center"
        >
          <p>
            © {new Date().getFullYear()} ZenonTec. All rights reserved.
          </p>
          <div className="flex items-center gap-6">
            {socials.map((social, idx) => {
              return (
                <Link
                  key={idx}
                  href={social.social_media_link || "#"}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-400 hover:text-white transition-colors flex items-center justify-center gap-2 group w-10 h-10 rounded-full border border-white/10 hover:border-white/30 hover:bg-white/5"
                  aria-label="Social Link"
                >
                  {social.social_media_icon?.url ? (
                    <imgloading="lazy"decoding="async"
                      src={social.social_media_icon.url}
                      alt="Social media"
                      className="w-5 h-5 object-contain group-hover:scale-110 transition-transform invert"
                    />
                  ) : (
                    <ExternalLink
                      size={20}
                      className="group-hover:scale-110 transition-transform"
                    />
                  )}
                </Link>
              );
            })}
          </div>
        </motion.div>
      </div>
    </footer>
  );
};

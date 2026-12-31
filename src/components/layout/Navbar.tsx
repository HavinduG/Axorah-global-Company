"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { ArrowUpRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { AcfNavBarItem } from "@/lib/types";
import { Button } from "@/components/ui/button";

interface NavbarProps {
  navItems: AcfNavBarItem[];
  logo?: false | string | { url: string; alt?: string; [key: string]: unknown };
}

const WA_PATH =
  "M11.99 2C6.47 2 2 6.48 2 12c0 1.76.45 3.42 1.25 4.88L2 22l5.31-1.18c1.42.74 3.03 1.18 4.68 1.18 5.52 0 10-4.48 10-10S17.51 2 11.99 2zm0 18.06c-1.46 0-2.88-.38-4.14-1.09l-.3-.17-3.08.68.69-3.03-.2-.31A8.044 8.044 0 014 12c0-4.41 3.59-8 8-8s8 3.59 8 8-3.59 8.06-8.01 8.06zm4.39-5.96c-.24-.12-1.41-.7-1.63-.78-.22-.08-.38-.12-.54.12-.16.24-.62.78-.76.94-.14.16-.28.18-.52.06-.24-.12-1.01-.37-1.92-1.04-.7-.52-1.17-1.16-1.31-1.4-.14-.24-.01-.37.11-.49.11-.11.24-.28.36-.42.12-.14.16-.24.24-.4.08-.16.04-.3-.02-.42-.06-.12-.54-1.3-.74-1.78-.2-.47-.4-.41-.54-.42h-.46c-.16 0-.42.06-.64.3-.22.24-.84.82-.84 2s.86 2.34.98 2.5c.12.16 1.7 2.6 4.12 3.6.58.24 1.03.38 1.38.49.58.18 1.11.16 1.53.1.47-.07 1.41-.58 1.61-1.14.2-.56.2-1.04.14-1.14-.06-.1-.22-.16-.46-.28z";

const FALLBACK_LOGO =
  "https://web.zenontec.com/wp-content/uploads/2026/07/Axorah-Global-logo-1-copy.png";

function WhatsAppIcon({ size = 16 }: { size?: number }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      width={size}
      height={size}
      viewBox="0 0 24 24"
      fill="currentColor"
      aria-hidden
    >
      <path d={WA_PATH} />
    </svg>
  );
}

function resolveItem(item: AcfNavBarItem, pathname: string | null) {
  const isHome = item.menu_page_name.trim().toLowerCase() === "home";
  const href =
    item.page_link ||
    (isHome ? "/" : `/${item.menu_page_name.trim().toLowerCase()}`);
  let pathToCheck = href;
  try {
    if (pathToCheck.startsWith("http")) {
      pathToCheck = new URL(pathToCheck).pathname;
    }
  } catch {}
  // Vercel re-renders the cached home page as "/index"; the browser says "/".
  const currentPath = !pathname || pathname === "/index" ? "/" : pathname;
  const isActive =
    (isHome && currentPath === "/") ||
    (pathToCheck === "/"
      ? currentPath === "/"
      : currentPath.startsWith(pathToCheck));
  return { href, isActive };
}

export function Navbar({ navItems, logo }: NavbarProps) {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isHidden, setIsHidden] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const lastY = useRef(0);

  useEffect(() => {
    const handleScroll = () => {
      const y = window.scrollY;
      setIsScrolled(y > 20);
      // Hide while scrolling down past the hero, reveal when scrolling up
      if (y > 400 && y > lastY.current + 4) setIsHidden(true);
      else if (y < lastY.current - 4 || y < 400) setIsHidden(false);
      lastY.current = y;
    };

    handleScroll();
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Lock page scroll while the mobile menu is open
  useEffect(() => {
    document.body.style.overflow = isMobileMenuOpen ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [isMobileMenuOpen]);

  const toggleMobileMenu = () => setIsMobileMenuOpen((o) => !o);

  let logoUrl = FALLBACK_LOGO;
  if (typeof logo === "string" && logo.trim() !== "") {
    logoUrl = logo;
  } else if (typeof logo === "object" && logo?.url) {
    logoUrl = logo.url;
  }

  return (
    <motion.nav
      // Entrance runs in CSS (nav-drop) so it starts with the first paint, not after hydration
      initial={false}
      animate={{ y: isHidden && !isMobileMenuOpen ? -120 : 0 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className={`nav-drop fixed top-0 left-0 right-0 z-50 transition-[background-color,padding,box-shadow] duration-300 ${
        isMobileMenuOpen
          ? "bg-transparent py-2" // no backdrop-filter here: it would trap the fixed menu sheet
          : isScrolled
            ? "bg-black/70 backdrop-blur-xl shadow-[0_1px_0_rgba(255,255,255,0.06)] py-2"
            : "bg-transparent py-3 md:py-4"
      }`}
    >
      <div className="container mx-auto px-4 sm:px-6 flex items-center justify-between relative z-10">
        {/* Logo / Brand */}
        <Link href="/" className="flex items-center shrink-0" aria-label="Home">
          {/* eslint-disable-next-line @next/next/no-img-element */}
          <img
            src={logoUrl}
            alt={
              typeof logo === "object" && logo?.alt ? logo.alt : "ZenonTec"
            }
            className="h-10 sm:h-12 md:h-16 lg:h-20 w-auto object-contain transform scale-125 md:scale-150 origin-left"
          />
        </Link>

        {/* Desktop Menu */}
        <div className="hidden md:flex items-center gap-1 rounded-full border border-white/10 bg-white/[0.03] backdrop-blur-md px-1.5 py-1">
          {navItems.map((item, index) => {
            const { href, isActive } = resolveItem(item, pathname);
            return (
              <Link
                key={index}
                href={href}
                className={`relative px-3 lg:px-4 py-2 text-[15px] font-medium transition-colors rounded-full ${
                  isActive ? "text-white" : "text-white/60 hover:text-white"
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="nav-active-pill"
                    className="absolute inset-0 rounded-full bg-white/10 border border-white/10"
                    transition={{ type: "spring", stiffness: 380, damping: 30 }}
                  />
                )}
                <span className="relative">{item.menu_page_name}</span>
              </Link>
            );
          })}
        </div>

        {/* Right Side Actions */}
        <div className="hidden md:flex items-center gap-5">
          <a
            href="https://wa.me/94775053300"
            target="_blank"
            rel="noopener noreferrer"
            className="hidden lg:flex text-white/80 hover:text-white text-[15px] font-medium items-center gap-2 transition-colors"
          >
            <WhatsAppIcon />
            Let&apos;s Talk
          </a>
          <Link href="/contact">
            <Button className="btn-shine bg-white text-black hover:bg-white/90 rounded-full px-6 text-[15px] font-medium">
              Start
              <span className="sr-only"> a project: contact us</span>
            </Button>
          </Link>
        </div>

        {/* Mobile Menu Toggle (animated hamburger) */}
        <button
          className="md:hidden relative w-11 h-11 -mr-2 flex items-center justify-center text-white focus:outline-none rounded-full"
          onClick={toggleMobileMenu}
          aria-label={isMobileMenuOpen ? "Close menu" : "Open menu"}
          aria-expanded={isMobileMenuOpen}
        >
          <span
            className={`absolute h-[2px] w-6 bg-white rounded-full transition-all duration-300 ${
              isMobileMenuOpen ? "rotate-45" : "-translate-y-[7px]"
            }`}
          />
          <span
            className={`absolute h-[2px] w-6 bg-white rounded-full transition-all duration-300 ${
              isMobileMenuOpen ? "opacity-0 scale-x-0" : "opacity-100"
            }`}
          />
          <span
            className={`absolute h-[2px] w-6 bg-white rounded-full transition-all duration-300 ${
              isMobileMenuOpen ? "-rotate-45" : "translate-y-[7px]"
            }`}
          />
        </button>
      </div>

      {/* Mobile Menu — full-screen sheet */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div
            initial={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2rem)" }}
            animate={{ clipPath: "circle(150% at calc(100% - 2.5rem) 2rem)" }}
            exit={{ clipPath: "circle(0% at calc(100% - 2.5rem) 2rem)" }}
            transition={{ duration: 0.55, ease: [0.65, 0, 0.35, 1] }}
            className="fixed inset-0 h-[100dvh] bg-black md:hidden flex flex-col px-6 pt-28 pb-10 overflow-y-auto"
          >
            <div className="pointer-events-none absolute -top-20 -right-20 w-72 h-72 rounded-full bg-indigo-600/25 blur-[90px] animate-blob" />
            <div className="pointer-events-none absolute bottom-10 -left-20 w-72 h-72 rounded-full bg-purple-600/20 blur-[90px] animate-blob-slow" />

            <div className="relative flex flex-col gap-1">
              {navItems.map((item, index) => {
                const { href, isActive } = resolveItem(item, pathname);
                return (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      delay: 0.15 + index * 0.06,
                      duration: 0.45,
                      ease: [0.22, 1, 0.36, 1],
                    }}
                  >
                    <Link
                      href={href}
                      onClick={() => setIsMobileMenuOpen(false)}
                      className={`group flex items-center justify-between py-3.5 border-b border-white/10 text-3xl font-semibold tracking-tight transition-colors ${
                        isActive ? "text-white" : "text-white/50 hover:text-white"
                      }`}
                    >
                      <span className="flex items-baseline gap-3">
                        <span className="text-xs font-mono text-white/30">
                          0{index + 1}
                        </span>
                        {item.menu_page_name}
                      </span>
                      <ArrowUpRight
                        className={`w-6 h-6 transition-transform group-hover:translate-x-1 group-hover:-translate-y-1 ${
                          isActive ? "text-white" : "text-white/30"
                        }`}
                      />
                    </Link>
                  </motion.div>
                );
              })}
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.2 + navItems.length * 0.06, duration: 0.4 }}
              className="relative mt-auto pt-10 flex flex-col gap-3"
            >
              <a
                href="https://wa.me/94775053300"
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center justify-center gap-2 rounded-full border border-white/15 bg-white/5 py-3.5 text-white font-medium"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <WhatsAppIcon size={18} />
                Let&apos;s Talk on WhatsApp
              </a>
              <Link href="/contact" onClick={() => setIsMobileMenuOpen(false)}>
                <Button className="btn-shine bg-white text-black hover:bg-white/90 rounded-full w-full h-12 text-base font-semibold">
                  Start a Project
                </Button>
              </Link>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

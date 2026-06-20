"use client";

import { useState, useEffect, useRef } from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { Menu, X, ChevronDown } from "lucide-react";
import Image from "next/image";
import { motion, AnimatePresence } from "framer-motion";

const NAV_ITEMS = [
  {
    name: "Our Culture",
    path: "/culture",
    subtitle: "What we believe",
    quote: "We don't lead with what's in the bottle. We lead with the people, the purpose, and the moments we create together.",
    links: [
      { name: "Celebration Culture", desc: "Marking milestones together." },
      { name: "People coming together", desc: "Connecting across offices." },
      { name: "Giving back", desc: "Sustaining communities & planet." }
    ],
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=600&q=70"
  },
  {
    name: "People & Careers",
    path: "/people",
    subtitle: "Join the makers",
    quote: "Freedom to act, ownership to lead, room to build. Meet the culture before the company.",
    links: [
      { name: "Cardinal Values", desc: "Entrepreneurship, Trust, Ethics." },
      { name: "Life at PRI", desc: "Learning, Growth, Diversity." },
      { name: "Early Careers", desc: "Internships & MT Programmes." }
    ],
    image: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=70"
  },
  {
    name: "Sustainability",
    path: "/sustainability",
    subtitle: "Good times, from a good place",
    quote: "Through the Pernod Ricard India Foundation, we shape a better future.",
    links: [
      { name: "Five Pillars", desc: "Water, Education, Livelihoods, Health." },
      { name: "Responsible Hosting", desc: "Promoting moderation & care." },
      { name: "Reports & Disclosures", desc: "CSR filings & compliances." }
    ],
    image: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2025-08/7.1.png.jpg?h=f1bcb33a&itok=CG6sQzBv"
  },
  {
    name: "Brands",
    path: "/brands",
    subtitle: "Responsibly Premium",
    quote: "Presented as part of who we are — not as a sales pitch. Curation in moderation.",
    links: [
      { name: "Indian Single Malts", desc: "Longitude 77, matured locally." },
      { name: "Domestic Heritage", desc: "Royal Stag, Blenders Pride." },
      { name: "International Selection", desc: "Chivas Regal, Absolut, Jameson." }
    ],
    image: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5"
  },
  {
    name: "Newsroom",
    path: "/newsroom",
    subtitle: "Latest Updates",
    quote: "Press releases, corporate announcements, and regulatory public notices.",
    links: [
      { name: "Latest Insights", desc: "Barley farming, distillery groundbreaks." },
      { name: "Public Notices", desc: "Disclosures & compliance audits." },
      { name: "Media Enquiries", desc: "Press contacts & updates." }
    ],
    image: "https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=600&q=70"
  }
];

export default function Header() {
  const pathname = usePathname();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isVisible, setIsVisible] = useState(true);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const [hoveredItem, setHoveredItem] = useState<string | null>(null);
  
  const lastScrollY = useRef(0);
  const menuTimeoutRef = useRef<NodeJS.Timeout | null>(null);

  useEffect(() => {
    const handleScroll = () => {
      const currentScrollY = window.scrollY;

      // Transparent at top (first 60px), solid/glassmorphic on scroll
      setIsScrolled(currentScrollY > 60);

      // Hide on scroll down, show on scroll up
      if (currentScrollY > 160) {
        if (currentScrollY > lastScrollY.current) {
          setIsVisible(false); // scrolling down
        } else {
          setIsVisible(true); // scrolling up
        }
      } else {
        setIsVisible(true); // near top
      }

      lastScrollY.current = currentScrollY;
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close mobile menu on route change
  useEffect(() => {
    setIsMobileMenuOpen(false);
    document.body.style.overflow = "";
  }, [pathname]);

  // Trap focus in mobile menu when open
  useEffect(() => {
    if (!isMobileMenuOpen) return;
    document.body.style.overflow = "hidden";

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setIsMobileMenuOpen(false);
        document.body.style.overflow = "";
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isMobileMenuOpen]);

  const handleMouseEnter = (name: string) => {
    if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current);
    setHoveredItem(name);
  };

  const handleMouseLeave = () => {
    menuTimeoutRef.current = setTimeout(() => {
      setHoveredItem(null);
    }, 150);
  };

  const handleFocus = (name: string) => {
    if (menuTimeoutRef.current) clearTimeout(menuTimeoutRef.current);
    setHoveredItem(name);
  };

  const handleBlur = (e: React.FocusEvent) => {
    if (!e.currentTarget.contains(e.relatedTarget as Node)) {
      setHoveredItem(null);
    }
  };

  return (
    <>
      {/* 1. Top Utility responsibly drinking warning strip */}
      <div className="w-full bg-bright-warm text-[10px] sm:text-xs font-sans tracking-widest text-dark-blue text-center py-2.5 px-4 border-b border-line z-50 relative uppercase font-medium">
        Please enjoy our brands responsibly. This site is intended for those of legal drinking age.
      </div>

      {/* 2. Main Header */}
      <header
        className={`sticky top-0 left-0 right-0 z-50 transition-all duration-500 ease-in-out ${
          isMobileMenuOpen
            ? "bg-white py-4 border-b border-line text-dark-blue"
            : isScrolled
            ? "bg-white/95 backdrop-blur-md py-4 shadow-sm border-b border-line text-dark-blue"
            : "bg-transparent py-7 text-white"
        } ${isVisible ? "translate-y-0" : "-translate-y-full"}`}
        onMouseLeave={handleMouseLeave}
        onBlur={handleBlur}
      >
        <div className="max-w-[1440px] mx-auto px-8 md:px-12 flex items-center justify-between">
          {/* Logo / Wordmark (Vertical center and VCI sizes) */}
          <Link
            href="/"
            className="flex items-center gap-3 group focus:outline-none"
            aria-label="Pernod Ricard India Home"
          >
            <Image
              src="https://www.pernod-ricard.com/themes/custom/pr2021_front/assets/images/logo.svg"
              alt="Pernod Ricard Logo"
              width={210}
              height={56}
              className={`w-auto object-contain transition-all duration-300 ${
                isScrolled ? "h-11" : "h-10 sm:h-12 lg:h-14"
              } ${
                isMobileMenuOpen || isScrolled ? "brightness-[0.1]" : "brightness-0 invert"
              }`}
              priority
            />
            <div className={`h-4 w-[1px] ${isMobileMenuOpen || isScrolled ? "bg-line" : "bg-white/30"} hidden sm:block`} />
            <span className={`text-[10px] font-sans tracking-[0.25em] uppercase hidden sm:block ${
              isMobileMenuOpen || isScrolled ? "text-hague-grey" : "text-white/70"
            }`}>
              India
            </span>
          </Link>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-10">
            {NAV_ITEMS.map((item) => {
              const isActive = pathname === item.path || pathname.startsWith(item.path + "/");
              const isHovered = hoveredItem === item.name;
              return (
                <div
                  key={item.name}
                  className="relative py-2"
                  onMouseEnter={() => handleMouseEnter(item.name)}
                >
                  <Link
                    href={item.path}
                    onFocus={() => handleFocus(item.name)}
                    aria-expanded={isHovered}
                    aria-haspopup="true"
                    className={`relative text-[11px] font-semibold tracking-wider uppercase transition-colors duration-300 flex items-center gap-1.5 focus:outline-none ${
                      isScrolled
                        ? isActive ? "text-mid-blue" : "text-dark-blue hover:text-mid-blue"
                        : isActive ? "text-white" : "text-white/80 hover:text-white"
                    }`}
                  >
                    {item.name}
                    <ChevronDown className={`h-3 w-3 transition-transform duration-300 ${isHovered ? "rotate-180" : ""}`} />
                    {/* Underline Hover Reveal */}
                    <span
                      className={`absolute bottom-[-6px] left-0 w-full h-[1.5px] bg-bright-blue origin-left transition-transform duration-300 ${
                        isActive ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100"
                      }`}
                    />
                  </Link>
                </div>
              );
            })}

            {/* Join Us CTA */}
            <Link
              href="/people"
              className={`px-6 py-2.5 text-[10px] font-semibold tracking-wider text-white rounded-full hover:scale-[1.03] active:scale-[0.98] transition-all duration-300 focus:outline-none uppercase ${
                isScrolled
                  ? "bg-mid-blue hover:bg-mid-blue/90"
                  : "bg-white text-dark-blue hover:bg-white/90"
              }`}
            >
              Join us
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <div className="flex items-center gap-4 lg:hidden">
            <Link
              href="/people"
              className={`px-4 py-2 text-[10px] font-semibold tracking-wider rounded-full uppercase ${
                isScrolled ? "bg-mid-blue text-white" : "bg-white text-dark-blue"
              }`}
            >
              Join us
            </Link>
            <button
              onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
              className={`transition-colors p-1.5 focus:outline-none rounded-full ${
                isMobileMenuOpen || isScrolled ? "text-dark-blue hover:text-mid-blue" : "text-white hover:text-white/80"
              }`}
              aria-expanded={isMobileMenuOpen}
              aria-label="Toggle Navigation Menu"
            >
              {isMobileMenuOpen ? <X className="h-6 w-6" /> : <Menu className="h-6 w-6" />}
            </button>
          </div>
        </div>

        {/* 3. Mega Menu (Desktop) */}
        <AnimatePresence>
          {hoveredItem && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: 10 }}
              transition={{ duration: 0.2, ease: "easeOut" }}
              className="absolute left-0 right-0 bg-white shadow-lg border-b border-line text-dark-blue py-12 z-40 hidden lg:block"
              onMouseEnter={() => handleMouseEnter(hoveredItem)}
              onMouseLeave={handleMouseLeave}
            >
              <div className="max-w-[1200px] mx-auto px-8 grid grid-cols-12 gap-12">
                {/* Column 1: Editorial Quote */}
                <div className="col-span-4 flex flex-col gap-4 border-r border-line pr-8">
                  <span className="text-[9px] font-semibold tracking-widest text-bright-blue uppercase">
                    {NAV_ITEMS.find((i) => i.name === hoveredItem)?.subtitle}
                  </span>
                  <p className="font-serif text-xl italic text-dark-blue leading-relaxed font-light">
                    &ldquo;{NAV_ITEMS.find((i) => i.name === hoveredItem)?.quote}&rdquo;
                  </p>
                </div>

                {/* Column 2: Links */}
                <div className="col-span-4 flex flex-col gap-6">
                  <span className="text-[9px] font-semibold tracking-widest text-hague-grey uppercase">
                    Explore Sections
                  </span>
                  <div className="flex flex-col gap-5">
                    {NAV_ITEMS.find((i) => i.name === hoveredItem)?.links.map((link) => (
                      <Link
                        key={link.name}
                        href={NAV_ITEMS.find((i) => i.name === hoveredItem)?.path || "/"}
                        className="group/link flex flex-col focus:outline-none"
                      >
                        <span className="text-[13px] font-semibold text-dark-blue group-hover/link:text-mid-blue transition-colors">
                          {link.name}
                        </span>
                        <span className="text-[11px] text-hague-grey leading-normal mt-0.5">
                          {link.desc}
                        </span>
                      </Link>
                    ))}
                  </div>
                </div>

                {/* Column 3: Feature Image */}
                <div className="col-span-4 flex flex-col gap-4">
                  <div className="relative w-full h-[180px] rounded-xl overflow-hidden shadow-sm">
                    <Image
                      src={NAV_ITEMS.find((i) => i.name === hoveredItem)?.image || ""}
                      alt={hoveredItem}
                      fill
                      className="object-cover transition-transform duration-700 hover:scale-103"
                    />
                  </div>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </header>

      {/* Mobile Navigation Drawer */}
      <div
        className={`fixed inset-0 z-45 bg-white transition-transform duration-500 ease-in-out lg:hidden flex flex-col justify-center px-8 border-l border-line ${
          isMobileMenuOpen ? "translate-x-0" : "translate-x-full"
        }`}
      >
        <nav className="flex flex-col gap-6 text-center">
          {NAV_ITEMS.map((item) => {
            const isActive = pathname === item.path || pathname.startsWith(item.path + "/");
            return (
              <Link
                key={item.name}
                href={item.path}
                className={`text-lg font-serif tracking-wide py-3 border-b border-line transition-colors ${
                  isActive ? "text-mid-blue font-bold" : "text-dark-blue"
                }`}
              >
                {item.name}
              </Link>
            );
          })}
        </nav>
      </div>
    </>
  );
}

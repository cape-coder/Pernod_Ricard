"use client";

import Link from "next/link";
import { ArrowUp } from "lucide-react";
import Image from "next/image";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-dark-blue text-white/80 border-t border-line">
      <RevealOnScroll className="max-w-[1440px] mx-auto px-8 md:px-12 pt-28 pb-16">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
          {/* Brand Intro Column */}
          <div className="md:col-span-5 flex flex-col gap-8">
            <Link href="/" className="flex items-center gap-3 focus:outline-none">
              <Image
                src="https://www.pernod-ricard.com/themes/custom/pr2021_front/assets/images/logo.svg"
                alt="Pernod Ricard Logo"
                width={180}
                height={48}
                className="h-12 w-auto object-contain brightness-0 invert"
              />
            </Link>
            <p className="text-base font-serif italic text-white max-w-sm leading-relaxed font-light">
              Creators of Conviviality. A subsidiary of Pernod Ricard — adapting a global identity for India.
            </p>
          </div>

          {/* Company Column */}
          <div className="md:col-span-3 md:col-start-7 flex flex-col gap-6">
            <h3 className="text-[10px] font-semibold tracking-[0.2em] text-bright-blue uppercase">
              Company
            </h3>
            <ul className="flex flex-col gap-4 text-xs font-medium">
              <li>
                <Link href="/culture" className="hover:text-bright-blue transition-colors">
                  Our culture
                </Link>
              </li>
              <li>
                <Link href="/people" className="hover:text-bright-blue transition-colors">
                  People & careers
                </Link>
              </li>
              <li>
                <Link href="/innovation" className="hover:text-bright-blue transition-colors">
                  Innovation
                </Link>
              </li>
              <li>
                <Link href="/brands" className="hover:text-bright-blue transition-colors">
                  Brands
                </Link>
              </li>
            </ul>
          </div>

          {/* Responsibility Column */}
          <div className="md:col-span-3 flex flex-col gap-6">
            <h3 className="text-[10px] font-semibold tracking-[0.2em] text-bright-blue uppercase">
              Responsibility
            </h3>
            <ul className="flex flex-col gap-4 text-xs font-medium">
              <li>
                <Link href="/sustainability" className="hover:text-bright-blue transition-colors">
                  Sustainability
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="hover:text-bright-blue transition-colors">
                  PRIF Foundation
                </Link>
              </li>
              <li>
                <Link href="/sustainability" className="hover:text-bright-blue transition-colors">
                  S&R commitments
                </Link>
              </li>
              <li>
                <Link href="/newsroom" className="hover:text-bright-blue transition-colors">
                  Disclosures
                </Link>
              </li>
            </ul>
          </div>
        </div>

        {/* Contact Strip */}
        <div className="mt-20 pt-10 border-t border-white/10 grid grid-cols-1 md:grid-cols-2 justify-between items-start gap-8">
          <div>
            <h3 className="text-[10px] font-semibold tracking-[0.2em] text-bright-blue uppercase mb-4">
              Contact
            </h3>
            <p className="text-xs leading-relaxed max-w-md font-medium text-white/70">
              Gurugram · Mumbai · New Delhi <br />
              <a href="mailto:Info.India@pernod-ricard.com" className="hover:text-bright-blue transition-colors text-white font-semibold">
                Info.India@pernod-ricard.com
              </a> <br />
              Media enquiries · Careers
            </p>
          </div>
          <div className="flex md:justify-end w-full">
            <button
              onClick={scrollToTop}
              className="flex h-12 w-12 items-center justify-center rounded-full border border-white/20 text-white hover:bg-bright-blue hover:text-dark-blue hover:border-bright-blue transition-all duration-300 focus:outline-none"
              aria-label="Back to Top of Page"
            >
              <ArrowUp className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Legal Footer Bottom */}
        <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-[10px] text-white/40 uppercase tracking-widest">
          <div className="flex flex-wrap justify-center md:justify-start gap-x-6 gap-y-2">
            <Link href="/privacy" className="hover:text-bright-blue transition-colors">
              Privacy Policy
            </Link>
          </div>
          <p className="text-center md:text-right font-medium">
            © 2026 Pernod Ricard India Pvt. Ltd. Please enjoy our brands responsibly.
          </p>
        </div>
      </RevealOnScroll>
    </footer>
  );
}

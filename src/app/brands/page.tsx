"use client";

import { useState, useRef, useEffect } from "react";
import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";
import { X, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";

interface BrandItem {
  id: number;
  name: string;
  tag: string;
  desc: string;
  longDesc: string;
  provenance: string;
  abv: string;
  img: string;
}

const INDIAN_BRANDS: BrandItem[] = [
  {
    id: 1,
    name: "Longitude 77",
    tag: "India",
    desc: "India's first single malt from Pernod Ricard, matured in the Deccan plateau.",
    longDesc: "Matured in American Oak and red wine casks in the unique climate of India, Longitude 77 celebrates domestic luxury. Named after the line of longitude that runs through the heart of the country, it represents the peak of Indian craft distillation.",
    provenance: "Nashik, Maharashtra",
    abv: "42.8%",
    img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=70"
  },
  {
    id: 2,
    name: "Royal Stag",
    tag: "India",
    desc: "A classic Indian whisky and one of the most loved in the country.",
    longDesc: "Launched in 1995, Seagram's Royal Stag redefined the Indian spirits market by introducing premium imported grain spirits married with local malt blends. It represents consistent quality and a pioneering legacy.",
    provenance: "Behror, Rajasthan",
    abv: "42.8%",
    img: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2021-07/HP_0002_Brand-Home_3.jpg.jpg?h=44f825d0&itok=YR1T_-Aq"
  },
  {
    id: 3,
    name: "Blenders Pride",
    tag: "India",
    desc: "Indian grain spirit married with imported Scotch malts.",
    longDesc: "Seagram's Blenders Pride is a premium blend of imported Scotch malts and select Indian grain spirits. Smooth, full-bodied, and deeply aromatic, it is the benchmark of premium Indian whisky blending.",
    provenance: "Nashik, Maharashtra",
    abv: "42.8%",
    img: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5"
  },
  {
    id: 4,
    name: "100 Pipers",
    tag: "India",
    desc: "A premium blended Scotch with a strong Indian following.",
    longDesc: "Seagram's 100 Pipers is a smooth, premium blended Scotch whisky with a rich legacy. Heavily popular across key metros, it carries notes of subtle oak woodiness and honeyed sweetness.",
    provenance: "Bottled in India",
    abv: "40%",
    img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=70"
  },
  {
    id: 5,
    name: "Seagram's Xclamat!on",
    tag: "India",
    desc: "A home-grown range crafted for a new generation.",
    longDesc: "Crafted to represent the vibrant energy of the contemporary consumer, Xclamat!on delivers bold flavors, premium packaging, and surrogate compliant campaign alignments.",
    provenance: "Nashik, Maharashtra",
    abv: "42.8%",
    img: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2021-07/HP_0002_Brand-Home_3.jpg.jpg?h=44f825d0&itok=YR1T_-Aq"
  }
];

const INTERNATIONAL_BRANDS: BrandItem[] = [
  {
    id: 6,
    name: "Chivas Regal",
    tag: "International",
    desc: "Part of our global premium family, available in India.",
    longDesc: "The world's first luxury whisky, Chivas Regal is renowned for its benchmark smooth taste, honeyed warmth, and complex malt structures.",
    provenance: "Speyside, Scotland",
    abv: "40%",
    img: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5"
  },
  {
    id: 7,
    name: "Absolut",
    tag: "International",
    desc: "Swedish wheat vodka crafted from a single source in Åhus.",
    longDesc: "Absolut is one of the most famous spirit brands globally, distilled from Swedish winter wheat using infinite distillation methods for clean character.",
    provenance: "Åhus, Sweden",
    abv: "40%",
    img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=70"
  },
  {
    id: 8,
    name: "Jameson",
    tag: "International",
    desc: "Triple-distilled, twice as smooth Irish whiskey.",
    longDesc: "Jameson Irish Whiskey is triple-distilled for maximum smoothness. It is aged in oak casks for a minimum of 4 years, delivering an approachable, balanced palette.",
    provenance: "Midleton, Ireland",
    abv: "40%",
    img: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5"
  },
  {
    id: 9,
    name: "The Glenlivet",
    tag: "International",
    desc: "The single malt that started it all in Speyside.",
    longDesc: "Crafted in copper lantern-shaped stills, The Glenlivet represents classic Speyside elegance with fruity, floral, and deeply matured wood highlights.",
    provenance: "Moray, Scotland",
    abv: "40%",
    img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=70"
  }
];

export default function BrandsPage() {
  const [selectedBrand, setSelectedBrand] = useState<BrandItem | null>(null);
  const indianShelfRef = useRef<HTMLDivElement>(null);
  const internationalShelfRef = useRef<HTMLDivElement>(null);
  const modalCloseRef = useRef<HTMLButtonElement>(null);

  const scrollShelf = (ref: React.RefObject<HTMLDivElement | null>, direction: "left" | "right") => {
    if (ref.current) {
      const scrollAmount = 320;
      ref.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  useEffect(() => {
    if (!selectedBrand) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setSelectedBrand(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    // Focus close button on mount for accessibility
    setTimeout(() => modalCloseRef.current?.focus(), 50);

    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedBrand]);

  return (
    <main className="flex-grow bg-white overflow-hidden">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Our portfolio, in context"
        title="A premium portfolio, built responsibly."
        subtitle="Presented as part of who we are — not as a sales pitch."
        imageSrc="https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5"
        imageAlt="Brand portfolio luxury banner"
      />

      {/* 2. Compliance Note Band */}
      <section className="bg-bright-warm/15 text-dark-blue text-center py-4 px-6 border-b border-line text-xs font-semibold uppercase tracking-wider" aria-label="Corporate compliance note">
        This is a corporate page. Our brands are shown in a corporate context only — there is no promotion of consumption, pricing, or purchase.
      </section>

      {/* 3. Product Showcase - Indian Brands (Horizontal Scroll Shelf) */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Indian brands portfolio section">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12 mb-12 flex justify-between items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Terroir & Distillation</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue mt-2 tracking-tight">Indian Brands</h2>
          </div>
          {/* Shelf Scroll buttons */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scrollShelf(indianShelfRef, "left")}
              className="p-3 border border-line rounded-full hover:bg-bright-warm text-dark-blue transition-colors focus:outline-none"
              aria-label="Scroll Indian Brands Left"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollShelf(indianShelfRef, "right")}
              className="p-3 border border-line rounded-full hover:bg-bright-warm text-dark-blue transition-colors focus:outline-none"
              aria-label="Scroll Indian Brands Right"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal shelf */}
        <div ref={indianShelfRef} className="flex overflow-x-auto gap-8 px-8 md:px-12 pb-10 scrollbar-none snap-x snap-mandatory">
          {INDIAN_BRANDS.map((b) => (
            <div
              key={b.id}
              onClick={() => setSelectedBrand(b)}
              className="flex-none w-[280px] sm:w-[320px] snap-start bg-bright-warm/10 rounded-2xl overflow-hidden border border-line group cursor-pointer hover:border-mid-blue transition-colors duration-300"
            >
              <div className="relative h-[340px] w-full overflow-hidden bg-bright-warm/25">
                <Image
                  src={b.img}
                  alt={b.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] text-rose tracking-wider uppercase font-semibold">{b.tag}</span>
                <h3 className="font-serif text-xl font-medium text-dark-blue mt-1">{b.name}</h3>
                <p className="text-xs text-hague-grey mt-2 line-clamp-2 font-light leading-relaxed">{b.desc}</p>
                <span className="text-[10px] font-bold tracking-widest text-dark-blue mt-4 inline-block uppercase group-hover:text-mid-blue transition-colors">
                  View Story +
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 4. Product Showcase - International Brands (Horizontal Scroll Shelf) */}
      <section className="py-20 md:py-[140px] bg-bright-warm/10 border-b border-line" aria-label="International brands portfolio section">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12 mb-12 flex justify-between items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Global Selection</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue mt-2 tracking-tight">International Brands</h2>
          </div>
          {/* Shelf Scroll buttons */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scrollShelf(internationalShelfRef, "left")}
              className="p-3 border border-line rounded-full hover:bg-bright-warm text-dark-blue transition-colors focus:outline-none"
              aria-label="Scroll International Brands Left"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollShelf(internationalShelfRef, "right")}
              className="p-3 border border-line rounded-full hover:bg-bright-warm text-dark-blue transition-colors focus:outline-none"
              aria-label="Scroll International Brands Right"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal shelf */}
        <div ref={internationalShelfRef} className="flex overflow-x-auto gap-8 px-8 md:px-12 pb-10 scrollbar-none snap-x snap-mandatory">
          {INTERNATIONAL_BRANDS.map((b) => (
            <div
              key={b.id}
              onClick={() => setSelectedBrand(b)}
              className="flex-none w-[280px] sm:w-[320px] snap-start bg-white rounded-2xl overflow-hidden border border-line group cursor-pointer hover:border-mid-blue transition-colors duration-300"
            >
              <div className="relative h-[340px] w-full overflow-hidden bg-bright-warm/25">
                <Image
                  src={b.img}
                  alt={b.name}
                  fill
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] text-rose tracking-wider uppercase font-semibold">{b.tag}</span>
                <h3 className="font-serif text-xl font-medium text-dark-blue mt-1">{b.name}</h3>
                <p className="text-xs text-hague-grey mt-2 line-clamp-2 font-light leading-relaxed">{b.desc}</p>
                <span className="text-[10px] font-bold tracking-widest text-dark-blue mt-4 inline-block uppercase group-hover:text-mid-blue transition-colors">
                  View Story +
                </span>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Heritage Story Section */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Provenance and legacy narrative">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">
                Craft & Provenance
              </p>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                The making behind the brands.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light max-w-xl">
                Every bottle is a translation of soil, barley sourcing, operational safety, and the meticulous engineering of our packaging operators. We honor local agricultural families as our core suppliers.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-[380px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2021-07/HP_0002_Brand-Home_3.jpg.jpg?h=44f825d0&itok=YR1T_-Aq"
                alt="Maturation craft"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. Interactive Floating Info Panel Modal */}
      <AnimatePresence>
        {selectedBrand && (
          <div 
            role="dialog" 
            aria-modal="true" 
            aria-labelledby="brand-modal-title"
            className="fixed inset-0 z-[9999] flex items-center justify-center bg-dark-blue/85 p-4 backdrop-blur-sm"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.95 }}
              className="relative w-full max-w-2xl bg-white rounded-3xl overflow-hidden border border-line shadow-2xl p-8 sm:p-12 flex flex-col gap-6"
            >
              {/* Close button */}
              <button
                ref={modalCloseRef}
                onClick={() => setSelectedBrand(null)}
                className="absolute top-6 right-6 p-2 rounded-full hover:bg-bright-warm text-dark-blue transition-colors focus:outline-none"
                aria-label="Close detailed story"
              >
                <X className="h-6 w-6" />
              </button>

              <div className="flex flex-col gap-1">
                <span className="text-[10px] font-semibold tracking-widest text-rose uppercase">
                  {selectedBrand.tag} · Provenance: {selectedBrand.provenance}
                </span>
                <h3 id="brand-modal-title" className="font-serif text-3xl sm:text-4xl font-light text-dark-blue mt-1">
                  {selectedBrand.name}
                </h3>
              </div>

              <div className="h-[1px] bg-line w-full" />

              <div className="flex flex-col gap-4">
                <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light">
                  {selectedBrand.longDesc}
                </p>
                <div className="flex gap-8 mt-2 text-xs font-semibold text-hague-grey">
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-hague-grey/70 block mb-0.5">Strength</span>
                    <span className="text-dark-blue">{selectedBrand.abv} ABV</span>
                  </div>
                  <div>
                    <span className="text-[9px] uppercase tracking-wider text-hague-grey/70 block mb-0.5">Sourcing Site</span>
                    <span className="text-dark-blue">{selectedBrand.provenance}</span>
                  </div>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* 7. CTA Transition */}
      <section className="py-20 md:py-[140px] bg-dark-blue text-white text-center" aria-label="CTA to newsroom page">
        <div className="max-w-4xl mx-auto px-6">
          <blockquote className="font-serif text-2xl sm:text-3xl italic leading-snug mb-8 font-light">
            &ldquo;Building communities through responsible curation and modern storytelling.&rdquo;
          </blockquote>
          <div>
            <Link
              href="/newsroom"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-dark-blue bg-white rounded-full hover:bg-bright-blue hover:text-dark-blue transition-all duration-300 inline-block uppercase"
            >
              Read the latest news →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

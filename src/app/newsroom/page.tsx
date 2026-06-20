"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

interface NewsItem {
  id: number;
  date: string;
  category: string;
  type: string;
  headline: string;
  image: string;
  tags: string[];
  height: string; // for masonry height variety
}

const NEWS_ITEMS: NewsItem[] = [
  {
    id: 1,
    date: "08 Dec 2025",
    category: "Brands",
    type: "Press release",
    headline: "Innovation-led portfolio strategy set to power the next growth phase",
    image: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5",
    tags: ["Press Releases", "Brands"],
    height: "h-[260px]"
  },
  {
    id: 2,
    date: "14 Oct 2024",
    category: "Corporate",
    type: "Press release",
    headline: "Bennett University & PRIF launch scholarship for women in STEAM education",
    image: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=1000&q=70",
    tags: ["Press Releases"],
    height: "h-[360px]"
  },
  {
    id: 3,
    date: "22 Sep 2024",
    category: "ESG",
    type: "Press release",
    headline: "One For Our Planet: PRIF deepens its water and livelihood commitments",
    image: "https://www.pernod-ricard.com/sites/default/files/styles/menu_secondary_item_380x380_/public/2025-08/coffee_for_good_harvest_mar_22_8630.jpg.jpg?h=b39c5fef&itok=qWKMrpYW",
    tags: ["Press Releases", "ESG"],
    height: "h-[240px]"
  },
  {
    id: 4,
    date: "12 Aug 2024",
    category: "Awards",
    type: "In the news",
    headline: "Pernod Ricard India recognised among the country's top employers",
    image: "https://images.unsplash.com/photo-1582719478250-c89cae4dc85b?auto=format&fit=crop&w=1000&q=70",
    tags: ["In the News", "Awards"],
    height: "h-[280px]"
  },
  {
    id: 5,
    date: "05 Jul 2024",
    category: "Events",
    type: "Press release",
    headline: "Seagram's Xclamat!on debuts a new chapter for home-grown craft",
    image: "https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=70",
    tags: ["Press Releases", "Events"],
    height: "h-[280px]"
  },
  {
    id: 6,
    date: "19 Jun 2024",
    category: "Corporate",
    type: "In the news",
    headline: "Mobile medical vans extend healthcare access in rural India",
    image: "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=1000&q=70",
    tags: ["In the News"],
    height: "h-[260px]"
  },
];

const FILTER_OPTIONS = ["All", "Press Releases", "In the News", "Awards", "Events", "ESG"];

export default function NewsroomPage() {
  const [activeFilter, setActiveFilter] = useState("All");

  const filteredNews = NEWS_ITEMS.filter((item) => {
    if (activeFilter === "All") return true;
    return item.tags.includes(activeFilter) || item.category === activeFilter;
  });

  return (
    <main className="flex-grow bg-white overflow-hidden">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Newsroom & reports"
        title="Newsroom"
        subtitle="Press releases, corporate news, awards and disclosures from Pernod Ricard India."
        imageSrc="https://images.unsplash.com/photo-1540575467063-178a50c2df87?auto=format&fit=crop&w=1400&q=70"
        imageAlt="Corporate news events banner"
      />

      {/* 2. Featured Story (Split Layout) */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Featured Story Section">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="text-left mb-12">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Featured Publication</span>
            <div className="h-[1px] bg-line w-16 mt-2" />
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Featured Image */}
            <div className="lg:col-span-6 relative h-[420px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=1200&q=70"
                alt="distillery facility featured news image"
                fill
                sizes="(max-w-768px) 100vw, 50vw"
                className="object-cover"
              />
            </div>

            {/* Featured Content */}
            <div className="lg:col-span-6 flex flex-col gap-5">
              <div className="flex gap-4 items-center text-[10px] font-semibold tracking-widest text-hague-grey uppercase">
                <span>Corporate</span>
                <span className="h-1.5 w-1.5 bg-mid-blue rounded-full" />
                <span>Press Release</span>
              </div>
              <span className="text-xs text-hague-grey font-medium">14 Oct 2024</span>
              <h2 className="font-serif text-[38px] sm:text-4.5xl font-light text-dark-blue leading-tight tracking-tight">
                Groundbreaking of Asia&apos;s largest malt distillery & maturation facility in Nagpur
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light">
                Pernod Ricard India marks a long-term investment in Indian craft, capability and community with a landmark facility at Butibori, Nagpur.
              </p>
              <div className="mt-4">
                <a
                  href="#disclosures"
                  className="inline-flex items-center gap-1.5 text-xs font-bold tracking-wider text-dark-blue hover:text-mid-blue transition-colors uppercase border-b border-dark-blue/30 hover:border-mid-blue/30 pb-1"
                >
                  Read more <span className="text-[14px]">→</span>
                </a>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 3. Category Filter & Masonry Asymmetric Grid */}
      <section className="py-20 md:py-[140px] bg-bright-warm/10 border-t border-line" aria-label="Latest insights publications">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="flex flex-col gap-10 mb-16">
            <h2 className="font-serif text-[42px] font-light text-dark-blue tracking-tight text-center md:text-left">
              Latest Insights
            </h2>

            {/* Filter Pills */}
            <div className="flex flex-wrap gap-2 justify-center md:justify-start">
              {FILTER_OPTIONS.map((filter) => {
                const isActive = activeFilter === filter;
                return (
                  <button
                    key={filter}
                    onClick={() => setActiveFilter(filter)}
                    className={`px-6 py-2.5 text-xs font-semibold tracking-wider rounded-full transition-all duration-300 focus:outline-none uppercase ${
                      isActive
                        ? "bg-dark-blue text-white shadow-sm"
                        : "bg-bright-warm/20 text-dark-blue hover:bg-bright-warm/30"
                    }`}
                  >
                    {filter}
                  </button>
                );
              })}
            </div>
          </div>

          {/* True Asymmetric Masonry Columns Grid */}
          <div className="columns-1 md:columns-2 lg:columns-3 gap-10 [column-fill:balance] min-h-[400px]">
            {filteredNews.length > 0 ? (
              filteredNews.map((card, idx) => (
                <RevealOnScroll
                  key={card.id}
                  delay={idx * 0.05}
                  className="break-inside-avoid block mb-10 bg-white border border-line rounded-3xl overflow-hidden shadow-sm hover:shadow-md hover:border-mid-blue transition-all duration-300"
                >
                  <div className={`relative ${card.height} w-full overflow-hidden bg-bright-warm/20`}>
                    <Image
                      src={card.image}
                      alt={card.headline}
                      fill
                      sizes="(max-w-768px) 100vw, 40vw"
                      className="object-cover transition-transform duration-750 ease-out group-hover:scale-103"
                    />
                    <div className="absolute top-6 left-6 bg-dark-blue text-white text-[9px] font-semibold tracking-widest uppercase px-3 py-1.5 rounded-full">
                      {card.category}
                    </div>
                  </div>
                  <div className="p-8 flex flex-col justify-between gap-6">
                    <div className="flex flex-col gap-2">
                      <span className="text-[10px] text-hague-grey font-medium tracking-wider uppercase">{card.date} · {card.type}</span>
                      <h3 className="font-serif text-xl sm:text-2xl font-medium text-dark-blue group-hover:text-mid-blue transition-colors leading-snug line-clamp-3">
                        {card.headline}
                      </h3>
                    </div>
                    <a
                      href="#disclosures"
                      className="text-[10px] font-bold tracking-widest text-dark-blue uppercase inline-flex items-center gap-1.5 hover:text-mid-blue transition-colors"
                    >
                      Read story <ArrowUpRight className="h-4 w-4" />
                    </a>
                  </div>
                </RevealOnScroll>
              ))
            ) : (
              <div className="col-span-full text-center py-20 text-hague-grey text-sm font-semibold uppercase tracking-wider">
                No items found for the selected filter.
              </div>
            )}
          </div>
        </div>
      </section>

      {/* 4. Public Notices & Disclosures */}
      <section id="disclosures" className="py-20 md:py-[140px] bg-white border-t border-line" aria-label="Legal compliance filings">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="p-10 bg-bright-warm/15 border border-line rounded-3xl flex flex-col md:flex-row justify-between items-start md:items-center gap-8">
            <div className="max-w-xl">
              <h3 className="font-serif text-3xl font-light text-dark-blue">
                Public notices & disclosures
              </h3>
              <p className="text-sm text-hague-grey mt-2 leading-relaxed font-light">
                Transparent by default — integral to a corporate site read by regulators and policy stakeholders.
              </p>
            </div>
            <div className="flex flex-wrap gap-x-6 gap-y-4 text-xs font-semibold text-dark-blue uppercase tracking-wider">
              <Link href="/newsroom#disclosures" className="hover:text-mid-blue flex items-center gap-1">
                Notice / Annual Return <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/newsroom#disclosures" className="hover:text-mid-blue flex items-center gap-1">
                Vigil Mechanism / Whistle-blower <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/sustainability" className="hover:text-mid-blue flex items-center gap-1">
                CSR <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/sustainability" className="hover:text-mid-blue flex items-center gap-1">
                S&R Commitments <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
              <Link href="/privacy" className="hover:text-mid-blue flex items-center gap-1">
                Privacy Policy <ArrowUpRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 5. Media Contact Band */}
      <section className="py-12 bg-bright-warm/15 border-t border-line" aria-label="Press and office location contacts">
        <div className="max-w-[1200px] mx-auto px-8 text-center text-xs font-medium text-hague-grey uppercase tracking-widest">
          Media enquiries: <a href="mailto:Info.India@pernod-ricard.com" className="hover:text-mid-blue text-dark-blue font-semibold">Info.India@pernod-ricard.com</a> · Gurugram · Mumbai · New Delhi
        </div>
      </section>
    </main>
  );
}

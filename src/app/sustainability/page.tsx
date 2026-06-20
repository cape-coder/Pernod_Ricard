"use client";

import Image from "next/image";
import Link from "next/link";
import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Droplets, BookOpen, Sprout, HeartPulse, Handshake, ArrowUpRight, ArrowLeft, ArrowRight } from "lucide-react";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";
import StatCounter from "@/components/StatCounter";

export default function SustainabilityPage() {
  const [activeTimelineYear, setActiveTimelineYear] = useState("2020");
  const pillarsShelfRef = useRef<HTMLDivElement>(null);

  const scrollPillars = (direction: "left" | "right") => {
    if (pillarsShelfRef.current) {
      const scrollAmount = 320;
      pillarsShelfRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  const timelineEvents = [
    {
      year: "2018",
      title: "Foundation Inception",
      desc: "Establishment of PRIF in India, consolidating local community programs under a unified compliance and strategic impact model.",
    },
    {
      year: "2020",
      title: "Water Conservation Boost",
      desc: "Initiated massive watershed replenishment schemes in Rajasthan and Maharashtra, successfully achieving a water-neutral state locally.",
    },
    {
      year: "2022",
      title: "STEAM Women Scholarships",
      desc: "Launched partnerships with Bennett University and multiple engineering schools, funding 1,000+ scholars in tech sciences.",
    },
    {
      year: "2024",
      title: "Barley Farmer Direct-Source",
      desc: "Expanded direct farm-gate procurement schemes across Nagpur, supporting 5,000+ local families with soil health assets.",
    },
    {
      year: "2026",
      title: "Carbon Offset Maturation",
      desc: "Nagpur facility achieves 100% renewable grid feeds, targeting net-zero logistics lines across bottling operations.",
    }
  ];

  return (
    <main className="flex-grow bg-white overflow-hidden">
      {/* 1. Full Width Hero */}
      <PageHero
        eyebrow="Sustainability & Responsibility"
        title="Good times, from a good place."
        subtitle="Through the Pernod Ricard India Foundation, we invest in communities — and in responsible consumption as a way of life."
        imageSrc="https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2025-08/7.1.png.jpg?h=f1bcb33a&itok=CG6sQzBv"
        imageAlt="Sustainability full width visual hero"
      />

      {/* 2. Scroll Storytelling (Split Layout) */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="PRIF story intro">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">The Pernod Ricard India Foundation</span>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                Shaping a better future, together.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light">
                PRIF channels our commitment into the communities around us, focused on five areas where we can make a lasting difference.
              </p>
            </div>

            {/* Right Image */}
            <RevealOnScroll className="lg:col-span-5 relative h-[380px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://www.pernod-ricard.com/sites/default/files/styles/menu_secondary_item_380x380_/public/2025-08/coffee_for_good_harvest_mar_22_8630.jpg.jpg?h=b39c5fef&itok=qWKMrpYW"
                alt="Community agricultural harvesting"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 3. Animated Metrics & SVG Data Visual */}
      <section className="py-20 md:py-[140px] bg-bright-warm/15 border-b border-line" aria-label="Key sustainability metrics">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Column: Data Visualization */}
            <div className="lg:col-span-6 bg-white p-10 rounded-3xl border border-line flex flex-col gap-6">
              <span className="text-[10px] font-semibold tracking-wider text-mid-blue uppercase">Water Conservation Curve</span>
              <h4 className="font-serif text-xl font-medium text-dark-blue">Replenishment Curve (Million Litres)</h4>
              
              {/* SVG Area Chart */}
              <svg viewBox="0 0 400 200" className="w-full h-auto text-dark-blue mt-4">
                <defs>
                  <linearGradient id="chartGrad" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="0%" stopColor="#023466" stopOpacity="0.2"/>
                    <stop offset="100%" stopColor="#023466" stopOpacity="0"/>
                  </linearGradient>
                </defs>
                <motion.path
                  d="M 50,150 Q 150,120 250,70 T 350,30 L 350,170 L 50,170 Z"
                  fill="url(#chartGrad)"
                  initial={{ opacity: 0 }}
                  whileInView={{ opacity: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.0, delay: 0.5 }}
                />
                <motion.path
                  d="M 50,150 Q 150,120 250,70 T 350,30"
                  fill="none"
                  stroke="#023466"
                  strokeWidth="3"
                  initial={{ pathLength: 0 }}
                  whileInView={{ pathLength: 1 }}
                  viewport={{ once: true }}
                  transition={{ duration: 1.5, ease: "easeOut" }}
                />
                <circle cx="250" cy="70" r="5" fill="#7FA5D0" stroke="#023466" strokeWidth="2" />
                <circle cx="350" cy="30" r="5" fill="#7FA5D0" stroke="#023466" strokeWidth="2" />
                <text x="250" y="90" fontSize="8" fontFamily="sans-serif" fill="#48545A" fontWeight="bold">2024: 550M Litres</text>
                <text x="350" y="18" fontSize="8" fontFamily="sans-serif" fill="#48545A" fontWeight="bold">2026: 800M Litres</text>
                <line x1="50" y1="170" x2="350" y2="170" stroke="#D9D9C4" strokeWidth="1" />
                <line x1="50" y1="30" x2="50" y2="170" stroke="#D9D9C4" strokeWidth="1" />
              </svg>
            </div>

            {/* Right Column: Counter Metrics */}
            <div className="lg:col-span-6 flex flex-col gap-8">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Metric Performance</span>
              <h2 className="font-serif text-[42px] font-light text-dark-blue leading-tight tracking-tight">Replenishing local habitats.</h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-8">
                <div className="flex flex-col gap-2">
                  <StatCounter value={800} suffix="M+" className="font-serif text-4xl md:text-5xl font-light text-dark-blue tracking-tighter" />
                  <span className="text-[11px] text-hague-grey font-medium uppercase tracking-wider">Litres Water Replenished</span>
                </div>
                <div className="flex flex-col gap-2">
                  <StatCounter value={15000} suffix="+" className="font-serif text-4xl md:text-5xl font-light text-dark-blue tracking-tighter" />
                  <span className="text-[11px] text-hague-grey font-medium uppercase tracking-wider">Women Scholars in STEAM</span>
                </div>
                <div className="flex flex-col gap-2">
                  <StatCounter value={5000} suffix="+" className="font-serif text-4xl md:text-5xl font-light text-dark-blue tracking-tighter" />
                  <span className="text-[11px] text-hague-grey font-medium uppercase tracking-wider">Barley Farmers Sourced</span>
                </div>
                <div className="flex flex-col gap-2">
                  <StatCounter value={100} suffix="%" className="font-serif text-4xl md:text-5xl font-light text-dark-blue tracking-tighter" />
                  <span className="text-[11px] text-hague-grey font-medium uppercase tracking-wider">Renewable Grid Nagpur</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Impact Timeline Section */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="CSR and foundation impact timeline">
        <div className="max-w-[1000px] mx-auto px-8">
          <div className="text-center mb-16">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Progress Roadmap</span>
            <h2 className="font-serif text-[42px] font-light text-dark-blue mt-2 tracking-tight">Our Impact Timeline</h2>
          </div>

          {/* Timeline navigation */}
          <div className="flex justify-between border-b border-line pb-4 mb-8 overflow-x-auto gap-4">
            {timelineEvents.map((e) => (
              <button
                key={e.year}
                onClick={() => setActiveTimelineYear(e.year)}
                className={`text-sm font-semibold tracking-wider pb-2 focus:outline-none transition-colors border-b-2 uppercase ${
                  activeTimelineYear === e.year
                    ? "text-dark-blue border-mid-blue"
                    : "text-hague-grey border-transparent hover:text-dark-blue"
                }`}
              >
                {e.year}
              </button>
            ))}
          </div>

          {/* Timeline details card with crossfade transition */}
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTimelineYear}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.3, ease: "easeOut" }}
              className="bg-bright-warm/15 rounded-3xl p-10 border border-line min-h-[180px] flex flex-col justify-center"
            >
              <h3 className="font-serif text-2xl font-medium text-dark-blue">
                {timelineEvents.find((e) => e.year === activeTimelineYear)?.title}
              </h3>
              <p className="text-sm text-hague-grey leading-relaxed mt-3 font-light">
                {timelineEvents.find((e) => e.year === activeTimelineYear)?.desc}
              </p>
            </motion.div>
          </AnimatePresence>
        </div>
      </section>

      {/* 5. Horizontal Scroll Section for 5 Pillars */}
      <section className="py-20 md:py-[140px] bg-bright-warm/10 border-b border-line" aria-label="Five foundation pillars of PRIF">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12 mb-12 flex justify-between items-end">
          <div className="text-left">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Core Strategy</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue mt-2 tracking-tight">Our Five Pillars</h2>
          </div>
          {/* Scroll Buttons */}
          <div className="hidden md:flex gap-3">
            <button
              onClick={() => scrollPillars("left")}
              className="p-3 border border-line rounded-full hover:bg-bright-warm text-dark-blue transition-colors focus:outline-none"
              aria-label="Scroll left"
            >
              <ArrowLeft className="h-4 w-4" />
            </button>
            <button
              onClick={() => scrollPillars("right")}
              className="p-3 border border-line rounded-full hover:bg-bright-warm text-dark-blue transition-colors focus:outline-none"
              aria-label="Scroll right"
            >
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </div>

        {/* Horizontal shelf */}
        <div ref={pillarsShelfRef} className="flex overflow-x-auto gap-8 px-8 md:px-12 pb-10 scrollbar-none snap-x snap-mandatory">
          {[
            { icon: Droplets, tag: "Water", desc: "Resource management & replenishment across watersheds.", img: "https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=70" },
            { icon: BookOpen, tag: "Education", desc: "STEAM scholarships and secondary programs, focusing on women.", img: "https://images.unsplash.com/photo-1497486751825-1233686d5d80?auto=format&fit=crop&w=600&q=70" },
            { icon: Sprout, tag: "Livelihood", desc: "Vocational skilling and barley sourcing connecting agriculture.", img: "https://images.unsplash.com/photo-1625246333195-78d9c38ad449?auto=format&fit=crop&w=600&q=70" },
            { icon: HeartPulse, tag: "Healthcare", desc: "Delivering mobile units and clinics to operational packaging hubs.", img: "https://images.unsplash.com/photo-1593113630400-ea4288922497?auto=format&fit=crop&w=600&q=70" },
            { icon: Handshake, tag: "Social Change", desc: "Empowering local leadership to spark social inclusion.", img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=600&q=70" },
          ].map((pillar, idx) => {
            const Icon = pillar.icon;
            return (
              <div key={idx} className="flex-none w-[280px] sm:w-[320px] snap-start bg-white rounded-2xl overflow-hidden border border-line group">
                <div className="relative h-[220px] w-full overflow-hidden bg-bright-warm/25">
                  <Image
                    src={pillar.img}
                    alt={pillar.tag}
                    fill
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                </div>
                <div className="p-6 flex flex-col gap-3">
                  <div className="flex items-center gap-2 text-dark-blue">
                    <Icon className="h-5 w-5 stroke-2" />
                    <h3 className="font-serif text-lg font-bold">{pillar.tag}</h3>
                  </div>
                  <p className="text-xs text-hague-grey leading-relaxed font-light">{pillar.desc}</p>
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. Responsible Hosting Section */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Responsible drinking statement">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-rose uppercase">Responsible by design</span>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                Conviviality means responsibility.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light max-w-xl">
                We promote moderation and responsible consumption — never targeting those who should not drink, and never encouraging excess. It&apos;s inseparable from who we are.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-[350px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=70"
                alt="Responsible hosting at gatherings"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 7. Reports & Disclosures links row */}
      <section className="py-16 bg-bright-warm/15 border-y border-line" aria-label="Regulatory compliance document links">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-6">
            <h3 className="font-serif text-xl font-medium text-dark-blue">
              Reports & disclosures
            </h3>
            <div className="flex flex-wrap gap-6 text-xs font-semibold text-dark-blue uppercase tracking-wider">
              <Link href="/newsroom#disclosures" className="hover:text-mid-blue flex items-center gap-1">
                S&R Commitments <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/newsroom#disclosures" className="hover:text-mid-blue flex items-center gap-1">
                CSR Report <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/newsroom#disclosures" className="hover:text-mid-blue flex items-center gap-1">
                Environmental compliance <ArrowUpRight className="h-4 w-4" />
              </Link>
              <Link href="/newsroom#disclosures" className="hover:text-mid-blue flex items-center gap-1">
                Annual Return <ArrowUpRight className="h-4 w-4" />
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* 8. CTA Transition */}
      <section className="py-20 md:py-[140px] bg-dark-blue text-white text-center" aria-label="CTA to innovation page">
        <div className="max-w-4xl mx-auto px-6">
          <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl italic leading-snug mb-8 font-light">
            &ldquo;We build long-term value in the land and farming ecosystems of India through continuous local engineering.&rdquo;
          </blockquote>
          <div>
            <Link
              href="/innovation"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-dark-blue bg-white rounded-full hover:bg-bright-blue hover:text-dark-blue transition-all duration-300 inline-block uppercase"
            >
              Read our perspective on innovation →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

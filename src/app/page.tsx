"use client";

import Image from "next/image";
import Link from "next/link";
import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef, useState } from "react";
import { ArrowRight, ArrowUpRight, Droplets, BookOpen, Sprout, HeartPulse, Handshake, ArrowLeft } from "lucide-react";
import RevealOnScroll from "@/components/RevealOnScroll";
import StatCounter from "@/components/StatCounter";
import HorizontalMarquee from "@/components/HorizontalMarquee";

export default function HomePage() {
  const shouldReduceMotion = useReducedMotion();
  const heroRef = useRef<HTMLDivElement>(null);
  const brandsShelfRef = useRef<HTMLDivElement>(null);
  
  // Parallax for Hero Image
  const { scrollYProgress: heroScroll } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yHeroImg = useTransform(heroScroll, [0, 1], ["0%", "20%"]);

  const scrollBrands = (direction: "left" | "right") => {
    if (brandsShelfRef.current) {
      const scrollAmount = 340;
      brandsShelfRef.current.scrollBy({
        left: direction === "left" ? -scrollAmount : scrollAmount,
        behavior: "smooth",
      });
    }
  };

  // Animation variants for Hero Text lines
  const lineVariants = {
    hidden: { opacity: 0, y: shouldReduceMotion ? 0 : 25 },
    visible: (i: number) => ({
      opacity: 1,
      y: 0,
      transition: {
        delay: shouldReduceMotion ? 0 : i * 0.1,
        duration: 0.8,
        ease: [0.22, 1, 0.36, 1] as const,
      },
    }),
  };

  const marqueeItems = [
    "NASHIK",
    "BEHROR",
    "NAGPUR",
    "ROYAL STAG",
    "BLENDERS PRIDE",
    "100 PIPERS",
    "LONGITUDE 77",
  ];

  // Interactive state for Responsible Drinking
  const [activeDrinkingPillar, setActiveDrinkingPillar] = useState(0);
  const drinkingPillars = [
    {
      title: "Plan Your Return",
      tagline: "Secure a safe ride home.",
      desc: "Conviviality is about sharing positive moments. Ensure your return is planned in advance, whether through a designated driver or verified transport service.",
    },
    {
      title: "Pace & Balance",
      tagline: "Moderation is key to enjoyment.",
      desc: "Savor the experience, the craftsmanship, and the conversations. Alternating with water ensures you enjoy the evening sustainably.",
    },
    {
      title: "Respect Boundaries",
      tagline: "A safe space for all guests.",
      desc: "We promote drinking environments that respect individual choices, strictly supporting non-drinking decisions and avoiding peer pressure.",
    }
  ];

  return (
    <main className="flex-grow bg-white overflow-hidden text-hague-grey">
      {/* 1. Bright & Optimistic Hero */}
      <section
        ref={heroRef}
        className="relative h-screen flex items-center bg-white text-dark-blue overflow-hidden border-b border-line"
        aria-label="Welcome Hero"
      >
        {/* Parallax Background with Slow Zoom */}
        <motion.div
          style={{ y: shouldReduceMotion ? "0%" : yHeroImg }}
          className="absolute inset-0 w-full h-[120%] -top-[10%] select-none pointer-events-none"
        >
          <motion.div
            initial={{ scale: shouldReduceMotion ? 1 : 1.06 }}
            animate={{ scale: 1 }}
            transition={{ duration: 6, ease: "easeOut" }}
            className="relative w-full h-full bg-bright-warm/25"
          >
            <Image
              src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=1600&q=70"
              alt="Pernod Ricard India human connection background image"
              fill
              priority
              sizes="100vw"
              className="object-cover opacity-15 brightness-110"
            />
          </motion.div>
          {/* Subtle Vignette */}
          <div className="absolute inset-0 bg-gradient-to-b from-white/10 via-transparent to-white" />
        </motion.div>

        {/* Hero Content (Left Aligned, Dark Blue Typography) */}
        <div className="relative z-10 max-w-[1280px] mx-auto px-8 md:px-12 w-full flex flex-col items-start text-left mt-12">
          <motion.p
            custom={0}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="text-[11px] font-semibold tracking-[0.25em] text-mid-blue uppercase mb-5"
          >
            Creators of Conviviality
          </motion.p>

          <h1 className="font-serif leading-[0.95] text-[52px] sm:text-7xl md:text-[5.5rem] font-light max-w-4xl tracking-tight uppercase text-dark-blue">
            <motion.span
              custom={1}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className="block"
            >
              Rooted in India
            </motion.span>
            <motion.span
              custom={2}
              initial="hidden"
              animate="visible"
              variants={lineVariants}
              className="block italic font-light text-mid-blue mt-1"
            >
              Crafted for the World
            </motion.span>
          </h1>

          <motion.p
            custom={3}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="mt-8 text-sm sm:text-base font-sans text-hague-grey max-w-lg leading-relaxed font-light"
          >
            We turn everyday moments into shared celebration — building a convivial, responsible and future-ready company that India is proud to be part of.
          </motion.p>

          <motion.div
            custom={4}
            initial="hidden"
            animate="visible"
            variants={lineVariants}
            className="mt-10 flex flex-wrap gap-4 items-center"
          >
            <Link
              href="/culture"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-white bg-mid-blue rounded-full hover:bg-mid-blue/90 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none uppercase"
            >
              Discover Our Story
            </Link>
            <Link
              href="/sustainability"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-dark-blue border border-dark-blue/30 rounded-full hover:bg-bright-warm/20 transition-all duration-300 transform hover:-translate-y-1 focus:outline-none uppercase"
            >
              Explore Our Impact
            </Link>
          </motion.div>

          {/* Scroll Cue */}
          <div className="absolute bottom-8 left-12 flex flex-col items-start gap-2 opacity-50">
            <span className="text-[9px] uppercase tracking-widest text-hague-grey/60">Scroll</span>
            <div className="w-[1px] h-12 bg-dark-blue/30 relative overflow-hidden">
              <div className="absolute top-0 left-0 w-full h-1/2 bg-mid-blue animate-bounce" />
            </div>
          </div>
        </div>
      </section>

      {/* 2. Our Story (Split Editorial Layout) */}
      <section className="py-20 md:py-[100px] lg:py-[140px] bg-white border-b border-line" aria-label="Narrative story">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Image */}
            <RevealOnScroll className="lg:col-span-5 relative h-[500px] rounded-2xl overflow-hidden">
              <Image
                src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1000&q=70"
                alt="Convivial editorial narrative"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </RevealOnScroll>

            {/* Right Narrative */}
            <div className="lg:col-span-7 flex flex-col gap-6 lg:pl-8">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">
                Our Story
              </span>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-[1.05] tracking-tight">
                A conviviality-led, people-first philosophy.
              </h2>
              <p className="text-base text-hague-grey max-w-[70ch] leading-[1.7] font-light">
                We don&apos;t lead with what&apos;s in the bottle. We lead with the people, the purpose, and the moments we create together. Conviviality isn&apos;t a tagline — it is our core architecture of community-building and responsibility.
              </p>
              <blockquote className="font-serif text-2xl text-dark-blue italic border-l border-mid-blue pl-6 py-2 leading-snug font-light mt-4">
                &ldquo;Conviviality is our way of being — celebration, trust, and giving back.&rdquo;
              </blockquote>
            </div>
          </div>
        </div>
      </section>

      {/* 3. India Footprint (Large Statistics) */}
      <section className="py-20 md:py-[100px] lg:py-[140px] bg-bright-warm/30 border-b border-line" aria-label="India footprint operations metrics">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12">
          <div className="text-center mb-16">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-hague-grey uppercase">Operational Scale</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue mt-2 tracking-tight">Our India Footprint</h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-12 text-center lg:text-left">
            <div className="flex flex-col gap-2">
              <StatCounter
                value={3000}
                suffix="+"
                className="font-serif text-5xl md:text-6xl font-light text-dark-blue tracking-tighter"
              />
              <span className="text-xs text-hague-grey font-medium uppercase tracking-wider">
                Employees in India
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <StatCounter
                value={30}
                suffix="+"
                className="font-serif text-5xl md:text-6xl font-light text-dark-blue tracking-tighter"
              />
              <span className="text-xs text-hague-grey font-medium uppercase tracking-wider">
                Production & operations sites
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <StatCounter
                value={20}
                suffix="+"
                className="font-serif text-5xl md:text-6xl font-light text-dark-blue tracking-tighter"
              />
              <span className="text-xs text-hague-grey font-medium uppercase tracking-wider">
                Countries reached
              </span>
            </div>
            <div className="flex flex-col gap-2">
              <span className="font-serif text-2xl font-normal text-dark-blue leading-snug pt-3">
                Nagpur Malt Distillery
              </span>
              <span className="text-xs text-hague-grey font-medium uppercase tracking-wider">
                Asia&apos;s largest
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Our Brands (Horizontal Scroll Gallery / Shelf) */}
      <section className="py-20 md:py-[100px] lg:py-[140px] bg-white overflow-x-hidden border-b border-line" aria-label="Our brands showcase">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12 mb-12 flex justify-between items-end">
          <div>
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Brands Catalog</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue mt-2 tracking-tight">Our Portfolio</h2>
          </div>
          <div className="flex gap-4 items-center">
            {/* Scroll Buttons */}
            <div className="hidden md:flex gap-3 mr-4">
              <button
                onClick={() => scrollBrands("left")}
                className="p-3 border border-line rounded-full hover:bg-bright-warm/30 text-dark-blue transition-colors focus:outline-none"
                aria-label="Scroll Brands Left"
              >
                <ArrowLeft className="h-4 w-4" />
              </button>
              <button
                onClick={() => scrollBrands("right")}
                className="p-3 border border-line rounded-full hover:bg-bright-warm/30 text-dark-blue transition-colors focus:outline-none"
                aria-label="Scroll Brands Right"
              >
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>
            <Link
              href="/brands"
              className="inline-flex items-center gap-1 text-xs font-bold tracking-wider text-mid-blue uppercase border-b border-mid-blue/30 pb-1"
            >
              See catalog <span className="text-sm">→</span>
            </Link>
          </div>
        </div>

        {/* Scrollable Container */}
        <div ref={brandsShelfRef} className="flex overflow-x-auto gap-8 px-8 md:px-12 pb-10 scrollbar-none snap-x snap-mandatory">
          {[
            { tag: "Single Malt", name: "Longitude 77", desc: "Matured in the climate of the Deccan plateau.", img: "https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=70" },
            { tag: "Indian Whisky", name: "Royal Stag", desc: "Classic grain and imported malts.", img: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2021-07/HP_0002_Brand-Home_3.jpg.jpg?h=44f825d0&itok=YR1T_-Aq" },
            { tag: "Grain & Malt Blend", name: "Blenders Pride", desc: "Fine Indian spirits married with Scotch malts.", img: "https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5" },
            { tag: "Premium Scotch", name: "100 Pipers", desc: "Blended Scotch whisky bottled locally.", img: "https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=600&q=70" },
          ].map((b, idx) => (
            <div key={idx} className="flex-none w-[300px] sm:w-[360px] snap-start bg-bright-warm/15 rounded-2xl overflow-hidden border border-line">
              <div className="relative h-[380px] w-full overflow-hidden bg-bright-warm/20">
                <Image
                  src={b.img}
                  alt={b.name}
                  fill
                  className="object-cover"
                />
              </div>
              <div className="p-6">
                <span className="text-[10px] text-rose tracking-wider uppercase font-semibold">{b.tag}</span>
                <h3 className="font-serif text-xl font-medium text-dark-blue mt-1">{b.name}</h3>
                <p className="text-xs text-hague-grey mt-2 leading-relaxed font-light">{b.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* 5. Sustainability (Bright & Optimistic Section) */}
      <section className="relative h-[70vh] flex items-center justify-center bg-bright-warm text-dark-blue overflow-hidden" aria-label="Sustainability commitments">
        <div className="absolute inset-0 select-none pointer-events-none">
          <Image
            src="https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2025-08/7.1.png.jpg?h=f1bcb33a&itok=CG6sQzBv"
            alt="Sustainability backgrounds"
            fill
            className="object-cover opacity-15 brightness-110"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-bright-warm/20 via-transparent to-bright-warm" />
        </div>

        <div className="relative z-10 max-w-[800px] mx-auto px-8 text-center flex flex-col items-center gap-6">
          <span className="text-[11px] font-semibold tracking-[0.25em] text-mid-blue uppercase">PRIF Foundation</span>
          <h2 className="font-serif text-[42px] sm:text-5xl font-light leading-tight tracking-tight text-dark-blue">Shaping a sustainable, resilient future.</h2>
          <p className="text-sm font-sans max-w-xl text-hague-grey leading-relaxed font-light">
            We invest directly in local farming households, water security, and rural education programs, driving shared value under global CSR commitments.
          </p>
          <div className="mt-4">
            <Link
              href="/sustainability"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-white bg-mid-blue rounded-full hover:bg-mid-blue/90 transition-all duration-300 inline-block uppercase"
            >
              Read our S&R commitments
            </Link>
          </div>
        </div>
      </section>

      {/* 6. People & Culture (Optimistic Portrait Cards) */}
      <section className="py-20 md:py-[100px] lg:py-[140px] bg-white border-b border-line" aria-label="People and values">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12">
          <div className="text-center mb-16">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Belonging</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue mt-2 tracking-tight">People who spark conviviality.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {[
              {
                num: "01",
                title: "Entrepreneurial Spirit",
                desc: "We encourage autonomy, giving teams ownership to build and execute bold ideas.",
                img: "https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=600&q=70"
              },
              {
                num: "02",
                title: "Mutual Trust",
                desc: "We assume the best in each other, empowering professionals with flexibility and room to stretch.",
                img: "https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=600&q=70"
              },
              {
                num: "03",
                title: "Sense of Ethics",
                desc: "We maintain uncompromising integrity in our supply chains, actions, and compliance architectures.",
                img: "https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=70"
              }
            ].map((p, idx) => (
              <div key={idx} className="flex flex-col gap-6">
                <div className="relative h-[300px] rounded-2xl overflow-hidden shadow-sm">
                  <Image
                    src={p.img}
                    alt={p.title}
                    fill
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-col gap-2">
                  <span className="font-serif text-3xl font-light text-bright-blue">{p.num}</span>
                  <h3 className="font-serif text-xl font-bold text-dark-blue">{p.title}</h3>
                  <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">{p.desc}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. Latest Stories (Magazine Layout, not grid cards) */}
      <section className="py-20 md:py-[100px] lg:py-[140px] bg-bright-warm/30 border-b border-line" aria-label="Corporate stories list">
        <div className="max-w-[1000px] mx-auto px-8">
          <div className="text-left mb-16">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">Publications</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue mt-2 tracking-tight">Latest Stories</h2>
          </div>

          <div className="flex flex-col">
            {[
              {
                date: "08 Dec 2025",
                tag: "Brands",
                title: "Innovation-led portfolio strategy set to power the next growth phase",
                link: "/newsroom",
              },
              {
                date: "14 Oct 2024",
                tag: "Corporate",
                title: "Groundbreaking of Asia's largest malt distillery & maturation facility in Nagpur",
                link: "/newsroom",
              },
              {
                date: "14 Oct 2024",
                tag: "Corporate",
                title: "Bennett University & PRIF launch scholarship for women in STEAM education",
                link: "/newsroom",
              }
            ].map((story, idx) => (
              <Link
                key={idx}
                href={story.link}
                className="group py-8 border-b border-line flex flex-col md:flex-row justify-between items-start md:items-center gap-4 focus:outline-none"
              >
                <div className="flex flex-col gap-2 max-w-2xl">
                  <div className="flex gap-4 items-center text-[10px] text-hague-grey font-medium uppercase tracking-wider">
                    <span>{story.date}</span>
                    <span className="h-1.5 w-1.5 bg-bright-blue rounded-full" />
                    <span className="text-rose">{story.tag}</span>
                  </div>
                  <h3 className="font-serif text-xl md:text-2xl text-dark-blue group-hover:text-mid-blue transition-colors leading-tight font-light">
                    {story.title}
                  </h3>
                </div>
                <span className="text-xs font-bold tracking-widest text-dark-blue group-hover:text-mid-blue transition-colors uppercase inline-flex items-center gap-1 shrink-0">
                  Read <ArrowUpRight className="h-4 w-4" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* 8. Interactive Responsible Drinking Storytelling Block */}
      <section className="py-20 md:py-[100px] lg:py-[140px] bg-white border-b border-line" aria-label="Responsible drinking interaction">
        <div className="max-w-[1280px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content Column */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-rose uppercase">Responsible Hosting</span>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                Conviviality means responsibility.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light">
                We believe that premium moments are built on care, safety, and respect. Explore our interactive principles for moderation.
              </p>

              {/* Tabs */}
              <div className="flex flex-col gap-2 mt-4">
                {drinkingPillars.map((p, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveDrinkingPillar(idx)}
                    className={`py-3.5 px-6 rounded-xl text-left transition-all duration-300 focus:outline-none flex justify-between items-center ${
                      activeDrinkingPillar === idx
                        ? "bg-bright-warm text-dark-blue font-semibold"
                        : "bg-white border border-line hover:bg-bright-warm/30 text-dark-blue"
                    }`}
                  >
                    <span className="text-xs uppercase tracking-wider">{p.title}</span>
                    <ArrowRight className={`h-4 w-4 transition-transform duration-300 ${activeDrinkingPillar === idx ? "translate-x-1" : ""}`} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right Card Panel */}
            <div className="lg:col-span-7 bg-bright-warm/25 rounded-3xl p-12 border border-line flex flex-col gap-6 min-h-[300px] justify-center">
              <span className="text-[9px] font-semibold tracking-widest text-mid-blue uppercase">
                {drinkingPillars[activeDrinkingPillar].title}
              </span>
              <h3 className="font-serif text-3xl font-light text-dark-blue leading-tight italic">
                &ldquo;{drinkingPillars[activeDrinkingPillar].tagline}&rdquo;
              </h3>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light">
                {drinkingPillars[activeDrinkingPillar].desc}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 9. Marquee Banner */}
      <section className="py-2 bg-bright-warm/40 border-b border-line" aria-label="Scrolling locations and assets marquee">
        <HorizontalMarquee items={marqueeItems} />
      </section>
    </main>
  );
}

"use client";

import { motion, useScroll, useTransform, useReducedMotion } from "framer-motion";
import { useRef } from "react";
import Image from "next/image";

interface PageHeroProps {
  title: string;
  subtitle?: string;
  eyebrow?: string;
  imageSrc: string;
  imageAlt: string;
}

export default function PageHero({
  title,
  subtitle,
  eyebrow,
  imageSrc,
  imageAlt,
}: PageHeroProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  // Scroll offset setup for parallax
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"],
  });

  // Map scroll progress to a translate effect (parallax ~8% rate)
  const yBg = useTransform(scrollYProgress, [0, 1], ["0%", "15%"]);

  return (
    <div
      ref={containerRef}
      className="relative w-full h-[50vh] md:h-[60vh] flex items-center justify-center overflow-hidden bg-dark-blue text-white"
    >
      {/* Background Image with Parallax */}
      <motion.div
        style={{ y: shouldReduceMotion ? "0%" : yBg }}
        className="absolute inset-0 w-full h-[120%] -top-[10%]"
      >
        <Image
          src={imageSrc}
          alt={imageAlt}
          fill
          priority
          sizes="100vw"
          className="object-cover opacity-45 brightness-75 select-none"
        />
      </motion.div>

      {/* Dark overlay mask to ensure high contrast */}
      <div className="absolute inset-0 bg-gradient-to-t from-dark-blue/80 via-dark-blue/40 to-dark-blue/80 z-0 pointer-events-none" />

      {/* Content wrapper */}
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center mt-10">
        {eyebrow && (
          <p className="text-[10px] md:text-xs font-semibold tracking-[0.25em] text-bright-blue uppercase mb-4">
            {eyebrow}
          </p>
        )}
        <h1 className="font-serif text-3xl sm:text-5xl md:text-6xl font-light tracking-tight leading-[1.1] max-w-4xl mx-auto uppercase">
          {title}
        </h1>
        {subtitle && (
          <p className="text-xs sm:text-base font-sans text-white/90 max-w-2xl mx-auto mt-5 leading-relaxed opacity-85">
            {subtitle}
          </p>
        )}
      </div>

      {/* Clean border line divider at the bottom of hero */}
      <div className="absolute bottom-0 left-0 right-0 h-[1px] bg-line z-20" />
    </div>
  );
}

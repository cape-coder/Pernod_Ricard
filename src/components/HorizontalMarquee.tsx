"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "framer-motion";

interface MarqueeProps {
  items: string[];
  className?: string;
  speed?: number; // base duration in seconds
}

export default function HorizontalMarquee({
  items,
  className = "",
  speed = 25,
}: MarqueeProps) {
  const marqueeRef = useRef<HTMLDivElement>(null);
  const shouldReduceMotion = useReducedMotion();

  useEffect(() => {
    if (shouldReduceMotion) return;

    let lastScrollY = window.scrollY;
    let ticking = false;

    const handleScroll = () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          if (!marqueeRef.current) return;
          const currentScrollY = window.scrollY;
          const diff = Math.abs(currentScrollY - lastScrollY);

          // Temporarily speed up marquee as velocity increases
          const factor = Math.min(5, diff * 0.15); // cap it so it doesn't spin wildly
          const newDuration = Math.max(4, speed - factor * 3);
          marqueeRef.current.style.setProperty("--marquee-duration", `${newDuration}s`);

          lastScrollY = currentScrollY;
          ticking = false;
        });
        ticking = true;
      }
    };

    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, [speed, shouldReduceMotion]);

  // Duplicate items to ensure full width coverage
  const duplicatedItems = [...items, ...items, ...items, ...items];

  return (
    <div
      ref={marqueeRef}
      className={`relative w-full overflow-hidden whitespace-nowrap py-5 border-y border-line bg-bright-warm/15 group focus:outline-none ${className}`}
      style={{ "--marquee-duration": `${speed}s` } as React.CSSProperties}
      tabIndex={0}
      aria-label="Scrolling list of Pernod Ricard India locations and brands"
    >
      <div
        className={`flex w-max ${
          shouldReduceMotion ? "" : "animate-marquee"
        } group-hover:[animation-play-state:paused] group-focus-within:[animation-play-state:paused]`}
      >
        {duplicatedItems.map((item, idx) => (
          <span
            key={idx}
            className="inline-block px-10 text-xs font-semibold tracking-[0.22em] text-dark-blue uppercase select-none"
          >
            {item} <span className="text-rose/50 mx-2 ml-10">·</span>
          </span>
        ))}
      </div>
    </div>
  );
}

"use client";

import { motion, useReducedMotion } from "framer-motion";
import { ReactNode } from "react";

interface RevealOnScrollProps {
  children: ReactNode;
  delay?: number;
  direction?: "up" | "down" | "left" | "right" | "none";
  duration?: number;
  className?: string;
  viewportMargin?: string;
}

export default function RevealOnScroll({
  children,
  delay = 0,
  direction = "up",
  duration = 0.8,
  className = "",
  viewportMargin = "-15% 0px",
}: RevealOnScrollProps) {
  const shouldReduceMotion = useReducedMotion();

  const getVariants = () => {
    if (shouldReduceMotion) {
      return {
        hidden: { opacity: 0 },
        visible: {
          opacity: 1,
          transition: { duration: 0.1, delay },
        },
      };
    }

    const translateAmount = 24;
    let x = 0;
    let y = 0;

    if (direction === "up") y = translateAmount;
    if (direction === "down") y = -translateAmount;
    if (direction === "left") x = translateAmount;
    if (direction === "right") x = -translateAmount;

    return {
      hidden: {
        opacity: 0,
        x,
        y,
      },
      visible: {
        opacity: 1,
        x: 0,
        y: 0,
        transition: {
          duration,
          delay,
          ease: [0.22, 1, 0.36, 1] as const, // cubic-bezier(0.22, 1, 0.36, 1)
        },
      },
    };
  };

  return (
    <motion.div
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, margin: viewportMargin }}
      variants={getVariants()}
      className={className}
    >
      {children}
    </motion.div>
  );
}

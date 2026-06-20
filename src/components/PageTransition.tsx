"use client";

import { motion, useReducedMotion } from "framer-motion";
import { usePathname } from "next/navigation";
import { useEffect, useState, ReactNode } from "react";

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const pathname = usePathname();
  const shouldReduceMotion = useReducedMotion();
  const [displayChildren, setDisplayChildren] = useState<ReactNode>(children);
  const [displayPathname, setDisplayPathname] = useState(pathname);
  const [transitionStage, setTransitionStage] = useState<"idle" | "in" | "out">("idle");

  useEffect(() => {
    if (pathname !== displayPathname) {
      if (shouldReduceMotion) {
        setDisplayChildren(children);
        setDisplayPathname(pathname);
        return;
      }

      // Start transition: slide curtain in
      setTransitionStage("in");

      const timerIn = setTimeout(() => {
        // Swap children when screen is covered
        setDisplayChildren(children);
        setDisplayPathname(pathname);
        // Start sliding out
        setTransitionStage("out");
      }, 350);

      const timerOut = setTimeout(() => {
        // Return to idle state (curtain waiting below)
        setTransitionStage("idle");
      }, 750);

      return () => {
        clearTimeout(timerIn);
        clearTimeout(timerOut);
      };
    } else {
      // In case children update on the same route
      setDisplayChildren(children);
    }
  }, [pathname, children, displayPathname, shouldReduceMotion]);

  if (shouldReduceMotion) {
    return <main className="flex-grow">{children}</main>;
  }

  return (
    <>
      <div className="flex flex-col flex-grow min-h-full">
        {displayChildren}
      </div>
      <motion.div
        initial={{ y: "100%" }}
        animate={
          transitionStage === "in"
            ? { y: "0%" }
            : transitionStage === "out"
            ? { y: "-100%" }
            : { y: "100%" }
        }
        transition={{
          duration: 0.35,
          ease: [0.22, 1, 0.36, 1], // cubic-bezier(0.22, 1, 0.36, 1)
        }}
        className="fixed inset-0 z-[9999] bg-dark-blue pointer-events-none"
        aria-hidden="true"
      />
    </>
  );
}

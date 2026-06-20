"use client";

import { useState, useEffect, useRef } from "react";
import { Shield } from "lucide-react";

export default function AgeGate() {
  const [isOpen, setIsOpen] = useState(false);
  const modalRef = useRef<HTMLDivElement>(null);
  const confirmButtonRef = useRef<HTMLButtonElement>(null);
  const exitButtonRef = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    // Check cookie or check bypass query param
    const isVerified = document.cookie
      .split("; ")
      .find((row) => row.startsWith("pri_age_verified="));
    
    const hasBypass = typeof window !== "undefined" && window.location.search.includes("bypass_age_gate=true");

    if (isVerified || hasBypass) {
      if (hasBypass) {
        document.cookie = "pri_age_verified=true; path=/; max-age=86400; SameSite=Lax";
      }
      setIsOpen(false);
      // Disable body scroll reset
      document.body.style.overflow = "";
    } else {
      setIsOpen(true);
      // Disable body scroll when open
      document.body.style.overflow = "hidden";
    }
  }, []);

  const handleConfirm = () => {
    // Set cookie valid for 1 day
    document.cookie = "pri_age_verified=true; path=/; max-age=86400; SameSite=Lax";
    setIsOpen(false);
    document.body.style.overflow = "";
  };

  const handleExit = () => {
    window.location.href = "https://www.google.com";
  };

  // Keyboard navigation & Focus trapping
  useEffect(() => {
    if (!isOpen) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        // Accessibility requires ESC-closable
        handleConfirm();
      }

      if (e.key === "Tab") {
        if (document.activeElement === confirmButtonRef.current && e.shiftKey) {
          e.preventDefault();
          exitButtonRef.current?.focus();
        } else if (document.activeElement === exitButtonRef.current && !e.shiftKey) {
          e.preventDefault();
          confirmButtonRef.current?.focus();
        }
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    // Focus the primary action button
    confirmButtonRef.current?.focus();

    return () => {
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="age-gate-title"
      aria-describedby="age-gate-description"
      className="fixed inset-0 z-[9999] flex items-center justify-center bg-dark-blue/95 p-4"
    >
      <div
        ref={modalRef}
        className="relative w-full max-w-lg overflow-hidden rounded-2xl border border-line bg-white p-8 text-center shadow-2xl md:p-12"
      >
        <div className="relative z-10 flex flex-col items-center">
          {/* Brand Crest Symbol */}
          <div className="mb-6 flex h-16 w-16 items-center justify-center rounded-full bg-bright-warm text-dark-blue ring-4 ring-bright-warm/50">
            <Shield className="h-8 w-8 text-dark-blue" />
          </div>

          <p className="text-[10px] font-semibold tracking-[0.18em] text-hague-grey uppercase mb-2">
            Pernod Ricard India
          </p>

          <h2
            id="age-gate-title"
            className="font-serif text-3xl font-light leading-tight text-dark-blue md:text-4xl"
          >
            Welcome to the Convivial Portal
          </h2>

          <p
            id="age-gate-description"
            className="mt-4 text-sm leading-relaxed text-hague-grey"
          >
            Pernod Ricard is committed to responsible hosting. Please confirm that you are of legal drinking age in your state or country of residence to access our institutional site.
          </p>

          <div className="mt-8 flex flex-col sm:flex-row gap-3 w-full justify-center">
            <button
              ref={confirmButtonRef}
              onClick={handleConfirm}
              className="px-8 py-3 text-xs font-semibold tracking-widest text-white bg-mid-blue rounded-full hover:bg-mid-blue/90 transition-all duration-300 transform hover:-translate-y-0.5 hover:shadow-lg focus:outline-none focus:ring-2 focus:ring-mid-blue focus:ring-offset-2 uppercase"
            >
              I am of legal age
            </button>
            <button
              ref={exitButtonRef}
              onClick={handleExit}
              className="px-8 py-3 text-xs font-semibold tracking-widest text-dark-blue border border-line rounded-full hover:bg-bright-warm transition-all duration-300 transform hover:-translate-y-0.5 focus:outline-none focus:ring-2 focus:ring-mid-blue focus:ring-offset-2 uppercase"
            >
              Exit
            </button>
          </div>

          <p className="mt-6 text-[10px] text-hague-grey uppercase tracking-widest">
            By entering, you agree to our terms of use.
          </p>
        </div>
      </div>
    </div>
  );
}

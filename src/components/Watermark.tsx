"use client";

interface WatermarkProps {
  type: "peacock" | "paisley" | "crest";
  className?: string;
}

export default function Watermark({ type, className = "" }: WatermarkProps) {
  if (type === "peacock") {
    return (
      <svg
        className={`select-none pointer-events-none text-navy-700/8 dark:text-blue-400/8 ${className}`}
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stylized Indian Peacock line art */}
        <path d="M100 40 C110 40 120 48 120 60 C120 75 100 85 100 100" />
        <path d="M100 40 C90 40 80 48 80 60 C80 75 100 85 100 100" />
        <circle cx="100" cy="30" r="3" />
        <path d="M97 30 L90 22 M100 27 L100 18 M103 30 L110 22" />
        {/* Feathers Fan */}
        <path d="M100 100 C70 90 40 110 30 140 C20 170 50 190 100 190 C150 190 180 170 170 140 C160 110 130 90 100 100 Z" />
        <path d="M100 100 L30 140 M100 100 L50 165 M100 100 L75 183 M100 100 L100 190 M100 100 L125 183 M100 100 L150 165 M100 100 L170 140" />
        {/* Feather Eyes */}
        <circle cx="35" cy="138" r="6" />
        <circle cx="53" cy="162" r="6" />
        <circle cx="76" cy="178" r="6" />
        <circle cx="100" cy="184" r="6" />
        <circle cx="124" cy="178" r="6" />
        <circle cx="147" cy="162" r="6" />
        <circle cx="165" cy="138" r="6" />
        {/* Inner swirls */}
        <path d="M100 60 C105 60 110 65 110 70 C110 75 105 80 100 85 C95 80 90 75 90 70 C90 65 95 60 100 60 Z" />
      </svg>
    );
  }

  if (type === "paisley") {
    return (
      <svg
        className={`select-none pointer-events-none text-navy-700/8 dark:text-blue-400/8 ${className}`}
        viewBox="0 0 200 200"
        fill="none"
        stroke="currentColor"
        strokeWidth="0.8"
        strokeLinecap="round"
        strokeLinejoin="round"
        xmlns="http://www.w3.org/2000/svg"
      >
        {/* Stylized Paisley motif */}
        <path d="M100 170 C50 170 30 130 30 90 C30 50 60 40 90 20 C100 12 110 20 110 35 C110 60 130 70 145 90 C165 115 150 170 100 170 Z" />
        <path d="M100 150 C70 150 55 125 55 100 C55 75 75 65 92 50 C98 45 100 52 100 60 C100 75 115 85 125 100 C135 115 125 150 100 150 Z" />
        <circle cx="100" cy="100" r="10" />
        <path d="M100 80 A20 20 0 0 1 120 100 A20 20 0 0 1 100 120 A20 20 0 0 1 80 100" />
        <path d="M50 90 C45 110 60 130 70 140" />
        <path d="M150 90 C155 110 140 130 130 140" />
      </svg>
    );
  }

  return (
    <svg
      className={`select-none pointer-events-none text-navy-700/8 dark:text-blue-400/8 ${className}`}
      viewBox="0 0 200 200"
      fill="none"
      stroke="currentColor"
      strokeWidth="0.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      xmlns="http://www.w3.org/2000/svg"
    >
      {/* Institutional Ashoka/Heritage Crest pattern */}
      <circle cx="100" cy="100" r="85" />
      <circle cx="100" cy="100" r="80" strokeDasharray="3 3" />
      {/* Outer spoke stars */}
      <path d="M100 15 L100 185 M15 100 L185 100 M40 40 L160 160 M40 160 L160 40" />
      {/* Center Shield */}
      <path d="M100 55 C120 55 135 60 135 80 C135 110 100 145 100 145 C100 145 65 110 65 80 C65 60 80 55 100 55 Z" strokeWidth="1.2" />
      {/* Lion Motif representations inside shield */}
      <path d="M100 70 L100 115" />
      <path d="M85 85 C85 80 100 80 100 85 M115 85 C115 80 100 80 100 85" />
      <path d="M90 100 C90 95 100 95 100 100 M110 100 C110 95 100 95 100 100" />
      <circle cx="100" cy="100" r="15" strokeWidth="0.8" />
      <circle cx="100" cy="100" r="8" />
    </svg>
  );
}

"use client";

import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function InnovationPage() {
  return (
    <main className="flex-grow bg-white overflow-hidden">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Innovation & thought leadership"
        title="Building for India's next growth chapter."
        subtitle="Investing in capability, craft and community for the long term."
        imageSrc="https://images.unsplash.com/photo-1510812431401-41d2bd2722f3?auto=format&fit=crop&w=1400&q=70"
        imageAlt="Copper stills distillation equipment"
      />

      {/* 2. Portfolio Strategy Section */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Innovation-led portfolio strategy">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">
                Innovation-led strategy
              </p>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                A portfolio built for what&apos;s next.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light max-w-xl">
                Our innovation-led portfolio strategy is designed to power the next phase of growth — premiumising thoughtfully and creating for the Indian consumer of tomorrow.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-[380px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2023-11/Strategic%20International%20Brands%20portfolio.png.jpg?h=92704f59&itok=evTPvBm5"
                alt="Pernod Ricard Portfolio"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Nagpur Feature (bg bright warm band, dark blue text) */}
      <section className="py-20 md:py-[140px] bg-bright-warm/20 text-dark-blue border-t border-line" aria-label="Nagpur distillery project details">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Image & SVG Map */}
            <div className="lg:col-span-5 flex flex-col gap-6">
              <div className="relative h-[300px] rounded-2xl overflow-hidden shadow-md">
                <Image
                  src="https://images.unsplash.com/photo-1569529465841-dfecdab7503b?auto=format&fit=crop&w=800&q=70"
                  alt="Distillery maturation facility"
                  fill
                  sizes="(max-w-768px) 100vw, 40vw"
                  className="object-cover"
                />
              </div>

              {/* Map Outline Inline SVG with Geographic Curves */}
              <div className="bg-white border border-line p-6 rounded-2xl flex flex-col items-center gap-4">
                <svg
                  viewBox="0 0 200 150"
                  className="w-full max-w-[180px] h-auto text-rose stroke-dark-blue/20 fill-none"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  {/* Maharashtra silhouette using curves */}
                  <path
                    d="M 30,55 C 32,45 35,35 48,32 C 55,30 65,33 72,25 C 78,18 85,15 95,18 C 105,20 112,30 120,28 C 128,26 138,20 148,22 C 158,24 165,30 178,28 C 182,32 185,40 188,48 C 185,55 182,62 178,68 C 172,74 168,82 162,88 C 155,95 145,102 138,108 C 125,115 110,122 95,128 C 88,130 82,125 75,122 C 68,118 60,112 55,105 C 50,98 45,90 42,82 C 40,78 35,74 32,68 C 30,62 28,58 30,55 Z"
                    strokeWidth="1.5"
                    fill="rgba(0, 10, 50, 0.02)"
                  />
                  {/* Nagpur Dot */}
                  <circle cx="140" cy="55" r="5" className="fill-rose stroke-white" />
                  <text x="140" y="42" textAnchor="middle" className="text-[8px] font-sans font-bold fill-dark-blue tracking-widest uppercase">
                    Nagpur
                  </text>
                  <text x="100" y="140" textAnchor="middle" className="text-[9px] font-sans font-semibold fill-hague-grey tracking-wider">
                    NAGPUR, MAHARASHTRA
                  </text>
                </svg>
              </div>
            </div>

            {/* Right Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-[11px] font-semibold tracking-wider text-mid-blue uppercase">
                Rooted in India
              </p>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                Asia&apos;s largest malt distillery, taking shape in Nagpur.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light">
                At Butibori, near Nagpur, we&apos;re building a malt distillery and maturation facility planned to be the largest in Asia — an investment in barley sourcing from local farmers, renewable energy and water-positive practices. Craft, capability and community, for the long term.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* 4. Craft Gallery (4-image grid) */}
      <section className="py-20 md:py-[140px] bg-white border-t border-line" aria-label="Craft and provenance of the spirits">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="text-center mb-16">
            <p className="text-[11px] font-semibold tracking-[0.18em] text-hague-grey uppercase mb-2">
              From grain to glass
            </p>
            <h2 className="font-serif text-[42px] font-light text-dark-blue tracking-tight">
              The craft behind the spirit.
            </h2>
          </div>

          <div className="grid grid-cols-2 md:grid-cols-4 gap-6">
            <div className="relative h-[250px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1581094794329-c8112a89af12?auto=format&fit=crop&w=600&q=70"
                alt="Distillery pipes"
                fill
                sizes="(max-w-768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-[250px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1574323347407-f5e1ad6d020b?auto=format&fit=crop&w=600&q=70"
                alt="Maturation barrels"
                fill
                sizes="(max-w-768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-[250px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2021-07/HP_0002_Brand-Home_3.jpg.jpg?h=44f825d0&itok=YR1T_-Aq"
                alt="Pernod Ricard craft distillery"
                fill
                sizes="(max-w-768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
            <div className="relative h-[250px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1565043666747-69f6646db940?auto=format&fit=crop&w=600&q=70"
                alt="Production packaging facility"
                fill
                sizes="(max-w-768px) 50vw, 25vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 5. Agri-Sourcing Section */}
      <section className="py-20 md:py-[140px] bg-bright-warm/10 border-t border-line" aria-label="Agricultural farm sourcing partnerships">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <p className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">
                From the ground up
              </p>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                Partnering with Indian farmers.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light max-w-xl">
                Local barley sourcing connects our craft to the land and to thousands of farming families — the foundation of a resilient, India-rooted supply chain.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-[380px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?auto=format&fit=crop&w=1000&q=70"
                alt="Barley farming field"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Transition */}
      <section className="py-20 md:py-[140px] bg-dark-blue text-white text-center" aria-label="CTA to brands catalog">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">
          <h2 className="font-serif text-[42px] font-light leading-tight tracking-tight">
            Crafting premium local stories.
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed font-light">
            Discover how we adapt our global identity into a premium portfolio built for India.
          </p>
          <div className="mt-4">
            <Link
              href="/brands"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-dark-blue bg-white rounded-full hover:bg-bright-blue hover:text-dark-blue transition-all duration-300 inline-block uppercase"
            >
              See our portfolio in context →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

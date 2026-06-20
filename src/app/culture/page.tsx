"use client";

import Image from "next/image";
import Link from "next/link";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function CulturePage() {
  return (
    <main className="flex-grow bg-white overflow-hidden">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="Our Culture"
        title="Conviviality, the Indian way."
        subtitle="Celebration, trust and giving back — woven into how we work, hire and grow together."
        imageSrc="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=1400&q=70"
        imageAlt="Conviviality celebration culture"
      />

      {/* 2. Manifesto Section (Asymmetric Split Editorial Layout) */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Our Manifesto">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">
                What we believe
              </span>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                We lead with people, not product.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light max-w-xl">
                We don&apos;t lead with what&apos;s in the bottle. We lead with the people, the purpose, and the moments we create together. Conviviality isn&apos;t a campaign — it&apos;s our way of being.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-[380px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://www.pernod-ricard.com/sites/default/files/styles/menu_main_item_580x380_/public/2021-04/jacobs-creek_consumer-centric-approach.jpeg.jpg?h=2d745ee1&itok=HU7mSzTs"
                alt="Our beliefs at work"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Culture Themes CardGrid (Spacious Editorial Layout) */}
      <section className="py-20 md:py-[140px] bg-bright-warm/15 border-t border-line" aria-label="Culture themes">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="text-center mb-16">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-hague-grey uppercase mb-2">Three pillars of community</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue tracking-tight">
              Our Culture Themes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
            {/* Theme 1 */}
            <RevealOnScroll className="group bg-white rounded-2xl overflow-hidden border border-line shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="relative h-[250px] overflow-hidden bg-bright-warm/20">
                <Image
                  src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=800&q=70"
                  alt="Celebration culture"
                  fill
                  sizes="(max-w-768px) 100vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl font-bold text-dark-blue mb-3">Celebration culture</h3>
                <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">
                  We mark milestones together — festivals, wins, and the small everyday moments that build belonging.
                </p>
              </div>
            </RevealOnScroll>

            {/* Theme 2 */}
            <RevealOnScroll delay={0.06} className="group bg-white rounded-2xl overflow-hidden border border-line shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="relative h-[250px] overflow-hidden bg-bright-warm/20">
                <Image
                  src="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=800&q=70"
                  alt="People coming together"
                  fill
                  sizes="(max-w-768px) 100vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl font-bold text-dark-blue mb-3">People coming together</h3>
                <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">
                  Across offices, plants and communities, we create spaces where people connect as equals.
                </p>
              </div>
            </RevealOnScroll>

            {/* Theme 3 */}
            <RevealOnScroll delay={0.12} className="group bg-white rounded-2xl overflow-hidden border border-line shadow-sm hover:shadow-md transition-shadow duration-300">
              <div className="relative h-[250px] overflow-hidden bg-bright-warm/20">
                <Image
                  src="https://www.pernod-ricard.com/sites/default/files/styles/menu_secondary_item_380x380_/public/2025-08/coffee_for_good_harvest_mar_22_8630.jpg.jpg?h=b39c5fef&itok=qWKMrpYW"
                  alt="Giving back"
                  fill
                  sizes="(max-w-768px) 100vw, 30vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="p-8">
                <h3 className="font-serif text-xl font-bold text-dark-blue mb-3">Giving back</h3>
                <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">
                  Conviviality extends beyond our walls — to the communities and the planet we share.
                </p>
              </div>
            </RevealOnScroll>
          </div>
        </div>
      </section>

      {/* 4. Spanned Editorial Quote block replacing the repeated values block */}
      <section className="py-20 md:py-[140px] bg-white border-t border-line text-center" aria-label="Editorial statement">
        <div className="max-w-3xl mx-auto px-8">
          <p className="text-[11px] font-semibold tracking-[0.25em] text-mid-blue uppercase mb-5">Our commitment</p>
          <p className="font-serif text-2xl md:text-3xl text-dark-blue italic leading-relaxed font-light">
            &ldquo;We believe that true success lies in shaping a collective journey. Our culture is structured to cultivate human connection, mutual respect, and shared progress.&rdquo;
          </p>
          <div className="w-12 h-[1px] bg-mid-blue mx-auto mt-8" />
        </div>
      </section>

      {/* 5. Quote Band */}
      <section className="py-20 md:py-[140px] bg-dark-blue text-white text-center" aria-label="Culture quote">
        <div className="max-w-4xl mx-auto px-6">
          <blockquote className="font-serif text-2xl sm:text-3xl md:text-4xl italic leading-snug font-light mb-8">
            &ldquo;When people feel they belong, they do their best work — and they bring others along.&rdquo;
          </blockquote>
          <div>
            <Link
              href="/people"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-dark-blue bg-white rounded-full hover:bg-bright-blue hover:text-dark-blue transition-all duration-300 inline-block uppercase"
            >
              Meet our people →
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

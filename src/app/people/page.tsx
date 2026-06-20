"use client";

import Image from "next/image";
import PageHero from "@/components/PageHero";
import RevealOnScroll from "@/components/RevealOnScroll";

export default function PeoplePage() {
  return (
    <main className="flex-grow bg-white overflow-hidden">
      {/* 1. Page Hero */}
      <PageHero
        eyebrow="People & Careers"
        title="Build your career with us."
        subtitle="For prospective talent, interns and management trainees — meet the culture before you meet the company."
        imageSrc="https://images.unsplash.com/photo-1521737604893-d14cc237f11d?auto=format&fit=crop&w=1400&q=70"
        imageAlt="People and careers team portrait"
      />

      {/* 2. Why Join Section */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Why Join Pernod Ricard India">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-16 items-center">
            {/* Left Content */}
            <div className="lg:col-span-7 flex flex-col gap-6">
              <span className="text-[11px] font-semibold tracking-[0.18em] text-mid-blue uppercase">
                Why Pernod Ricard India
              </span>
              <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue leading-tight tracking-tight">
                Freedom to act. Room to grow.
              </h2>
              <p className="text-sm sm:text-base text-hague-grey leading-relaxed font-light max-w-xl">
                We hire for entrepreneurial spirit, mutual trust and a sense of ethics — then give people real ownership and the support to build something they&apos;re proud of.
              </p>
            </div>

            {/* Right Image */}
            <div className="lg:col-span-5 relative h-[380px] rounded-2xl overflow-hidden shadow-sm">
              <Image
                src="https://images.unsplash.com/photo-1542744173-8e7e53415bb0?auto=format&fit=crop&w=1000&q=70"
                alt="Talent collaboration"
                fill
                sizes="(max-w-768px) 100vw, 40vw"
                className="object-cover"
              />
            </div>
          </div>
        </div>
      </section>

      {/* 3. Three Values (01/02/03, full) */}
      <section className="py-20 md:py-[140px] bg-bright-warm/10 border-y border-line" aria-label="Our core values">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="text-center mb-16">
            <h2 className="font-serif text-[42px] font-light text-dark-blue tracking-tight">
              Our Cardinal Values
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                num: "01",
                title: "Entrepreneurial spirit",
                desc: "Freedom to act, ownership to lead, room to build. We back bold ideas and the people behind them.",
              },
              {
                num: "02",
                title: "Mutual trust",
                desc: "We empower each other and assume the best. Autonomy is the default, not the exception.",
              },
              {
                num: "03",
                title: "Sense of ethics",
                desc: "We do the right thing, especially when no one is watching — in a category where integrity matters most.",
              },
            ].map((val) => (
              <div key={val.num} className="bg-white p-10 rounded-2xl border border-line hover:border-mid-blue transition-colors duration-300">
                <span className="font-serif text-3xl font-light text-rose block mb-4">
                  {val.num}
                </span>
                <h3 className="font-serif text-xl font-bold text-dark-blue mb-2">{val.title}</h3>
                <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">{val.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Life at PRI CardGrid */}
      <section className="py-20 md:py-[140px] bg-white border-b border-line" aria-label="Life at Pernod Ricard India">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="text-center mb-16">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-hague-grey uppercase mb-2">Experience the energy</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue tracking-tight">
              Life at PRI
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            {[
              {
                title: "Learning & growth",
                desc: "Structured development, mentorship and the room to stretch.",
                img: "https://images.unsplash.com/photo-1556761175-5973dc0f32e7?auto=format&fit=crop&w=800&q=70",
              },
              {
                title: "Diversity, equity & inclusion",
                desc: "A workplace where difference is valued and everyone can contribute fully.",
                img: "https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?auto=format&fit=crop&w=800&q=70",
              },
              {
                title: "Conviviality at work",
                desc: "Celebration and connection are part of how we operate, every day.",
                img: "https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=800&q=70",
              },
            ].map((item, idx) => (
              <RevealOnScroll key={item.title} delay={idx * 0.06} className="group flex flex-col bg-bright-warm/10 border border-line rounded-2xl overflow-hidden shadow-sm hover:shadow-md transition-shadow duration-300">
                <div className="relative h-[240px] overflow-hidden bg-bright-warm/25">
                  <Image
                    src={item.img}
                    alt={item.title}
                    fill
                    sizes="(max-w-768px) 100vw, 30vw"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                  />
                </div>
                <div className="p-8 flex-grow">
                  <h3 className="font-serif text-xl font-bold text-dark-blue mb-2">{item.title}</h3>
                  <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">{item.desc}</p>
                </div>
              </RevealOnScroll>
            ))}
          </div>
        </div>
      </section>

      {/* 5. Programmes */}
      <section className="py-20 md:py-[140px] bg-bright-warm/10 border-t border-line" aria-label="Our career programmes">
        <div className="max-w-[1200px] mx-auto px-8 md:px-12">
          <div className="text-center mb-16">
            <span className="text-[11px] font-semibold tracking-[0.18em] text-hague-grey uppercase mb-2">Early-career opportunities</span>
            <h2 className="font-serif text-[42px] sm:text-5xl font-light text-dark-blue tracking-tight">
              Our Programmes
            </h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-10">
            {/* Card 1 */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-line shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row">
              <div className="relative h-[220px] sm:h-auto sm:w-[40%] shrink-0 overflow-hidden bg-bright-warm/20">
                <Image
                  src="https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=70"
                  alt="Internships"
                  fill
                  sizes="(max-w-768px) 100vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h3 className="font-serif text-2xl font-bold text-dark-blue mb-2">Internships</h3>
                <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">
                  Hands-on experience across functions, with real ownership from day one.
                </p>
              </div>
            </div>

            {/* Card 2 */}
            <div className="group bg-white rounded-2xl overflow-hidden border border-line shadow-sm hover:shadow-md transition-shadow duration-300 flex flex-col sm:flex-row">
              <div className="relative h-[220px] sm:h-auto sm:w-[40%] shrink-0 overflow-hidden bg-bright-warm/20">
                <Image
                  src="https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?auto=format&fit=crop&w=600&q=70"
                  alt="Management Trainees"
                  fill
                  sizes="(max-w-768px) 100vw, 20vw"
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-103"
                />
              </div>
              <div className="p-8 flex flex-col justify-center">
                <h3 className="font-serif text-2xl font-bold text-dark-blue mb-2">Management trainees</h3>
                <p className="text-xs sm:text-sm text-hague-grey leading-relaxed font-light">
                  An accelerated path for early-career talent ready to lead.
                </p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 6. CTA Band */}
      <section className="py-20 md:py-[140px] bg-dark-blue text-white text-center" aria-label="Join call to action">
        <div className="max-w-4xl mx-auto px-6 flex flex-col items-center gap-6">
          <h2 className="font-serif text-[42px] font-light leading-tight tracking-tight">
            Ready to join us?
          </h2>
          <p className="text-sm sm:text-base text-white/85 max-w-xl leading-relaxed font-light">
            Explore current openings and early-career programmes.
          </p>
          <div className="mt-4">
            <a
              href="mailto:Info.India@pernod-ricard.com?subject=Careers Enquiry"
              className="px-8 py-3.5 text-[11px] font-semibold tracking-wider text-dark-blue bg-white rounded-full hover:bg-bright-blue hover:text-dark-blue transition-all duration-300 inline-block uppercase"
            >
              Explore openings
            </a>
          </div>
        </div>
      </section>
    </main>
  );
}

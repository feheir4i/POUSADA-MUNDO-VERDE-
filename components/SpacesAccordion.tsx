"use client";

import { useState, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Plus } from "lucide-react";
import { buildWhatsAppUrl, SPACES_SECTION } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function SpacesAccordion() {
  const [openIndex, setOpenIndex] = useState<number>(0);
  const sectionRef = useRef<HTMLElement | null>(null);
  const listRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-space-row]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.08,
            ease: "expo.out",
            scrollTrigger: {
              trigger: listRef.current,
              start: "top 85%",
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="ambientes"
      ref={sectionRef}
      aria-labelledby="ambientes-heading"
      className="relative bg-[#EFE9DC] py-24 sm:py-32 md:py-40 border-y border-[#16231C]/10"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-10">
        {/* Editorial Split Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-14 sm:mb-20">
          <div className="max-w-2xl">
            <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0F6B74] mb-4">
              {SPACES_SECTION.eyebrow}
            </p>
            <h2
              id="ambientes-heading"
              className="text-[clamp(2rem,4.2vw,3.65rem)] leading-[1.06] tracking-[-0.035em] font-medium text-[#16231C]"
            >
              {SPACES_SECTION.title}
            </h2>
          </div>
          <p className="text-base sm:text-lg text-[#4E5D53] max-w-md leading-relaxed">
            {SPACES_SECTION.subtitle}
          </p>
        </div>

        {/* Interactive Numbered Editorial List */}
        <div ref={listRef} className="relative">
          {SPACES_SECTION.items.map((space, idx) => {
            const isOpen = openIndex === idx;
            return (
              <div
                key={space.id}
                data-space-row
                className={`group border-t border-[#16231C]/14 last:border-b transition-colors duration-300 ${
                  isOpen ? "bg-[#F7F4EE]/92" : "hover:bg-[#F7F4EE]/55"
                }`}
              >
                <h3>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`space-panel-${space.id}`}
                    onClick={() => setOpenIndex(isOpen ? -1 : idx)}
                    className="w-full py-6 sm:py-8 px-2 sm:px-4 grid grid-cols-[44px_1fr_40px] md:grid-cols-[72px_1fr_auto_44px] items-center gap-4 sm:gap-6 text-left cursor-pointer"
                  >
                    <span className="text-sm font-semibold text-[#0F6B74] tabular-nums">
                      {space.index}
                    </span>
                    <span className="flex flex-col">
                      <span className="text-[clamp(1.35rem,2.4vw,2.2rem)] font-medium tracking-[-0.03em] leading-[1.12] text-[#16231C] transition-transform duration-300 ease-out group-hover:translate-x-1.5">
                        {space.title}
                      </span>
                      <span className="text-xs font-medium uppercase tracking-[0.14em] text-[#0F6B74] mt-1 md:hidden">
                        {space.context}
                      </span>
                    </span>
                    <span className="hidden md:inline-block text-sm text-[#4E5D53] font-medium">
                      {space.context}
                    </span>
                    <span
                      aria-hidden="true"
                      className={`w-10 h-10 rounded-full border flex items-center justify-center justify-self-end transition-[transform,background-color,color,border-color] duration-200 ease-out ${
                        isOpen
                          ? "bg-[#11221B] border-[#11221B] text-[#D7E2A5] rotate-45"
                          : "border-[#16231C]/20 text-[#16231C] group-hover:border-[#0F6B74] group-hover:text-[#0F6B74]"
                      }`}
                    >
                      <Plus className="w-4 h-4" />
                    </span>
                  </button>
                </h3>

                <div
                  id={`space-panel-${space.id}`}
                  role="region"
                  aria-label={space.title}
                  inert={!isOpen}
                  className={`grid transition-[grid-template-rows] duration-300 ease-[cubic-bezier(0.23,1,0.32,1)] ${
                    isOpen ? "grid-rows-[1fr]" : "grid-rows-[0fr]"
                  }`}
                >
                  <div className="overflow-hidden min-h-0">
                    <div className="pb-8 px-2 sm:px-4 md:pl-[96px] md:pr-12 space-y-6">
                      <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6">
                        <div className="space-y-4 max-w-2xl">
                          <p className="text-base sm:text-[17px] text-[#4E5D53] leading-relaxed">
                            {space.detail}
                          </p>
                          <ul className="flex flex-wrap gap-2">
                            {space.tags.map((tag) => (
                              <li
                                key={tag}
                                className="px-3.5 py-1.5 rounded-full text-xs sm:text-[13px] font-medium bg-white border border-[#16231C]/12 text-[#16231C]"
                              >
                                {tag}
                              </li>
                            ))}
                          </ul>
                        </div>

                        <a
                          href={buildWhatsAppUrl(space.whatsappMessage)}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#11221B] hover:bg-[#0F6B74] text-[#F7F4EE] text-sm font-medium whitespace-nowrap transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] shrink-0 self-start lg:self-end cursor-pointer"
                        >
                          <span>Consultar Disponibilidade</span>
                          <ArrowUpRight className="w-4 h-4 text-[#D7E2A5]" aria-hidden="true" />
                        </a>
                      </div>

                      {/* Real WebP Gallery Strip */}
                      <div
                        className={`grid gap-3.5 ${
                          space.gallery.length === 2
                            ? "grid-cols-1 sm:grid-cols-2 max-w-3xl"
                            : "grid-cols-1 sm:grid-cols-3"
                        }`}
                      >
                        {space.gallery.map((photo, pIdx) => (
                          <div
                            key={`${space.id}-${pIdx}`}
                            className={`relative rounded-2xl overflow-hidden bg-[#11221B]/8 border border-[#16231C]/10 group/img ${
                              space.galleryAspect === "square"
                                ? "aspect-square"
                                : space.galleryAspect === "portrait"
                                  ? "aspect-[4/5]"
                                  : "aspect-[3/2]"
                            }`}
                          >
                            <Image
                              src={photo.src}
                              alt={photo.alt}
                              fill
                              quality={85}
                              sizes="(max-width: 640px) 92vw, 420px"
                              className="object-cover object-center transition-transform duration-700 ease-out group-hover/img:scale-105"
                            />
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

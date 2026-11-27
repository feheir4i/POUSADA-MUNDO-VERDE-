"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, Pause, Play, Star } from "lucide-react";
import {
  RATING_BREAKDOWN,
  SITE_CONFIG,
  TESTIMONIALS_DATA,
} from "@/lib/data";

export default function TestimonialsSection() {
  const [index, setIndex] = useState(0);
  const [paused, setPaused] = useState(false);

  const total = TESTIMONIALS_DATA.length;
  const current = TESTIMONIALS_DATA[index];

  useEffect(() => {
    if (paused) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) return;

    const timer = window.setInterval(() => {
      setIndex((prev) => (prev + 1) % total);
    }, 6500);
    return () => window.clearInterval(timer);
  }, [paused, total]);

  const prevSlide = () => setIndex((prev) => (prev - 1 + total) % total);
  const nextSlide = () => setIndex((prev) => (prev + 1) % total);

  const formattedRating = SITE_CONFIG.host.rating.toFixed(1).replace(".", ",");

  return (
    <section
      id="avaliacoes"
      aria-label={`Avaliações reais de hóspedes de ${SITE_CONFIG.brandName}`}
      onPointerEnter={() => setPaused(true)}
      onPointerLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={() => setPaused(false)}
      className="relative overflow-hidden bg-[#11221B] text-[#F4F1EA] py-24 sm:py-32 md:py-40"
    >
      {/* Subtle Ambient Tropical Light */}
      <div
        aria-hidden="true"
        className="absolute inset-0 pointer-events-none"
      >
        <Image
          src={SITE_CONFIG.finale.imageUrl}
          alt=""
          fill
          loading="lazy"
          quality={75}
          sizes="100vw"
          className="object-cover object-center opacity-18 scale-105 blur-[3px]"
        />
      </div>
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-b from-[#11221B] via-[#11221B]/75 to-[#11221B] pointer-events-none"
      />
      <div aria-hidden="true" className="absolute inset-0 pointer-events-none overflow-hidden">
        <span className="animate-dapple absolute -left-24 -top-24 w-[460px] h-[380px] rounded-full bg-[#3BB2B8]/20 blur-[90px]" />
        <span className="animate-dapple absolute right-[6%] top-[22%] w-[360px] h-[360px] rounded-full bg-[#D7E2A5]/15 blur-[90px]" />
      </div>

      <div className="relative z-10 max-w-[1240px] mx-auto px-5 sm:px-10">
        {/* Top Rating Banner */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8 pb-12 sm:pb-16 border-b border-white/12">
          <div>
            <p className="inline-flex items-center gap-2 text-xs sm:text-[13px] font-semibold uppercase tracking-[0.18em] text-[#D7E2A5] mb-4 sm:whitespace-nowrap">
              <Star className="w-3.5 h-3.5 fill-[#D7E2A5] shrink-0" aria-hidden="true" />
              <span>{SITE_CONFIG.host.badgeText}</span>
            </p>
            <div className="flex items-baseline gap-4 flex-wrap">
              <span className="font-serif-editorial text-[clamp(3.25rem,6vw,5.25rem)] leading-none text-white">
                {formattedRating}
              </span>
              <span className="text-base sm:text-lg text-[#F4F1EA]/75">
                / {SITE_CONFIG.host.bestRating} ·{" "}
                <strong className="text-[#D7E2A5] font-semibold">
                  {SITE_CONFIG.host.ratingLabel}
                </strong>{" "}
                em{" "}
                <strong className="text-white font-semibold">
                  {SITE_CONFIG.host.reviewCount} avaliações
                </strong>{" "}
                no Booking.com
              </span>
            </div>
          </div>

          <dl className="grid grid-cols-3 sm:grid-cols-6 gap-x-6 gap-y-4">
            {RATING_BREAKDOWN.map((item) => (
              <div key={item.label} className="flex flex-col">
                <dd className="text-lg sm:text-xl font-semibold text-white tabular-nums">
                  {item.score}
                </dd>
                <dt className="text-xs text-[#F4F1EA]/75">{item.label}</dt>
              </div>
            ))}
          </dl>
        </div>

        {/* Interactive Quote Carousel */}
        <figure className="mt-14 sm:mt-16" aria-live={paused ? "polite" : "off"}>
          <blockquote>
            <p className="text-[clamp(1.35rem,2.75vw,2.55rem)] leading-[1.24] tracking-[-0.025em] font-medium text-[#F7F4EE] max-w-[34ch] min-h-[4.4em]">
              “{current.quote}”
            </p>
          </blockquote>

          <figcaption className="mt-10 flex flex-wrap items-center gap-4 sm:gap-6">
            <span className="px-3.5 py-1.5 rounded-full bg-[#D7E2A5] text-[#11221B] text-xs font-semibold tracking-wide">
              {current.highlight}
            </span>
            <div>
              <p className="text-base font-semibold text-white">{current.author}</p>
              <p className="text-sm text-[#F4F1EA]/75">{current.context}</p>
            </div>
          </figcaption>
        </figure>

        {/* Accessible Controls */}
        <div className="mt-12 flex flex-col sm:flex-row sm:items-center justify-between gap-5 sm:pr-32 xl:pr-0">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={prevSlide}
              aria-label="Avaliação anterior"
              className="w-11 h-11 rounded-full border border-white/25 hover:bg-[#F7F4EE] hover:text-[#11221B] flex items-center justify-center transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.95] cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={nextSlide}
              aria-label="Próxima avaliação"
              className="w-11 h-11 rounded-full border border-white/25 hover:bg-[#F7F4EE] hover:text-[#11221B] flex items-center justify-center transition-[transform,background-color,color] duration-150 ease-out active:scale-[0.95] cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? "Retomar rotação das avaliações" : "Pausar rotação das avaliações"}
              className="w-11 h-11 rounded-full border border-white/20 hover:bg-white/10 text-white/85 flex items-center justify-center transition-[transform,background-color] duration-150 ease-out active:scale-[0.95] cursor-pointer"
            >
              {paused ? <Play className="w-4 h-4" aria-hidden="true" /> : <Pause className="w-4 h-4" aria-hidden="true" />}
            </button>

            <span className="ml-2 text-xs text-[#F4F1EA]/75 tabular-nums">
              {String(index + 1).padStart(2, "0")} / {String(total).padStart(2, "0")}
            </span>
          </div>

          <div className="flex items-center gap-2 pr-14 sm:pr-0" role="group" aria-label="Selecionar avaliação">
            {TESTIMONIALS_DATA.map((item, idx) => (
              <button
                key={item.id}
                type="button"
                aria-current={idx === index ? "true" : undefined}
                aria-label={`Avaliação ${idx + 1} de ${total}`}
                onClick={() => setIndex(idx)}
                className={`box-content h-1.5 py-2.5 bg-clip-content rounded-full transition-[width,background-color] duration-250 ease-out cursor-pointer ${
                  idx === index
                    ? "w-10 sm:w-12 bg-[#D7E2A5]"
                    : "w-6 bg-white/30 hover:bg-white/50"
                }`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

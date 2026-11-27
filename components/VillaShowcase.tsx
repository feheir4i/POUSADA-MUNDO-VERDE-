"use client";

import { useState, useRef, useEffect, useCallback } from "react";
import Image from "next/image";
import { ArrowLeft, ArrowRight, ArrowUpRight, Maximize2, X } from "lucide-react";
import {
  SHOWCASE_SECTION,
  WHATSAPP_GENERAL_URL,
  type ShowcaseCard,
} from "@/lib/data";

export default function VillaShowcase() {
  const [activeIndex, setActiveIndex] = useState(0);
  const [canPrev, setCanPrev] = useState(false);
  const [canNext, setCanNext] = useState(true);
  const [lightboxItem, setLightboxItem] = useState<ShowcaseCard | null>(null);
  const scrollerRef = useRef<HTMLDivElement | null>(null);
  const closeLightboxBtnRef = useRef<HTMLButtonElement | null>(null);
  const lightboxPanelRef = useRef<HTMLDivElement | null>(null);
  const lastTriggerRef = useRef<HTMLElement | null>(null);

  const totalCount = SHOWCASE_SECTION.items.length + 1;

  const updateScrollState = useCallback(() => {
    const el = scrollerRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>("[data-showcase-card]");
    const step = firstCard ? firstCard.offsetWidth + 20 : 335;
    const maxScroll = Math.max(0, el.scrollWidth - el.clientWidth);

    setCanPrev(el.scrollLeft > 8);
    setCanNext(el.scrollLeft < maxScroll - 8);

    if (maxScroll <= 0) {
      setActiveIndex(0);
      return;
    }

    if (el.scrollLeft >= maxScroll - 12) {
      setActiveIndex(totalCount - 1);
      return;
    }

    const idx = Math.min(totalCount - 1, Math.max(0, Math.round(el.scrollLeft / step)));
    setActiveIndex(idx);
  }, [totalCount]);

  useEffect(() => {
    updateScrollState();
    window.addEventListener("resize", updateScrollState);
    return () => window.removeEventListener("resize", updateScrollState);
  }, [updateScrollState]);

  const scrollByCard = (direction: -1 | 1) => {
    const el = scrollerRef.current;
    if (!el) return;

    const firstCard = el.querySelector<HTMLElement>("[data-showcase-card]");
    const step = firstCard ? firstCard.offsetWidth + 20 : 335;

    el.scrollBy({
      left: direction * step,
      behavior: "smooth",
    });
  };

  useEffect(() => {
    if (!lightboxItem) return;
    document.body.style.overflow = "hidden";
    closeLightboxBtnRef.current?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setLightboxItem(null);
        return;
      }
      if (e.key === "Tab" && lightboxPanelRef.current) {
        const focusables = lightboxPanelRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
      lastTriggerRef.current?.focus();
    };
  }, [lightboxItem]);

  return (
    <section
      id="galeria"
      aria-labelledby="galeria-heading"
      className="relative bg-[#F7F4EE] py-16 sm:py-20 overflow-hidden"
    >
      {/* Header + Arrow Controls */}
      <div className="w-full max-w-[1240px] mx-auto px-5 sm:px-10 mb-7 sm:mb-9 flex flex-col sm:flex-row sm:items-end justify-between gap-5">
        <div className="max-w-2xl">
          <p className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0F6B74] mb-2.5">
            {SHOWCASE_SECTION.eyebrow}
          </p>
          <h2
            id="galeria-heading"
            className="text-[clamp(1.65rem,3.3vw,2.85rem)] leading-[1.08] tracking-[-0.035em] font-medium text-[#16231C]"
          >
            {SHOWCASE_SECTION.title}
          </h2>
        </div>

        <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
          <span className="text-sm font-medium text-[#16231C]/80 tabular-nums">
            {String(activeIndex + 1).padStart(2, "0")} /{" "}
            {String(totalCount).padStart(2, "0")}
          </span>

          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => scrollByCard(-1)}
              disabled={!canPrev}
              aria-label="Foto anterior"
              className="w-11 h-11 rounded-full border border-[#16231C]/15 bg-white text-[#16231C] hover:bg-[#11221B] hover:text-[#D7E2A5] hover:border-[#11221B] disabled:opacity-30 disabled:pointer-events-none transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.95] flex items-center justify-center shadow-sm cursor-pointer"
            >
              <ArrowLeft className="w-4 h-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => scrollByCard(1)}
              disabled={!canNext}
              aria-label="Próxima foto"
              className="w-11 h-11 rounded-full bg-[#11221B] text-[#D7E2A5] hover:bg-[#0F6B74] border border-[#D7E2A5]/30 disabled:opacity-30 disabled:pointer-events-none transition-[transform,background-color,color,border-color] duration-150 ease-out active:scale-[0.95] flex items-center justify-center shadow-md cursor-pointer"
            >
              <ArrowRight className="w-4 h-4" aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>

      {/* Smooth Horizontal Carousel Track + Side Overlay Arrows */}
      <div className="relative">
        <button
          type="button"
          onClick={() => scrollByCard(-1)}
          disabled={!canPrev}
          aria-label="Voltar foto na galeria"
          className="hidden md:flex absolute left-4 lg:left-6 top-[36%] -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#11221B]/82 backdrop-blur-md text-[#D7E2A5] hover:bg-[#0F6B74] border border-[#D7E2A5]/35 disabled:opacity-0 disabled:pointer-events-none transition-[opacity,transform,background-color] duration-150 ease-out active:scale-[0.95] items-center justify-center shadow-xl cursor-pointer"
        >
          <ArrowLeft className="w-5 h-5" aria-hidden="true" />
        </button>

        <button
          type="button"
          onClick={() => scrollByCard(1)}
          disabled={!canNext}
          aria-label="Avançar foto na galeria"
          className="hidden md:flex absolute right-4 lg:right-6 top-[36%] -translate-y-1/2 z-20 w-12 h-12 rounded-full bg-[#11221B]/82 backdrop-blur-md text-[#D7E2A5] hover:bg-[#0F6B74] border border-[#D7E2A5]/35 disabled:opacity-0 disabled:pointer-events-none transition-[opacity,transform,background-color] duration-150 ease-out active:scale-[0.95] items-center justify-center shadow-xl cursor-pointer"
        >
          <ArrowRight className="w-5 h-5" aria-hidden="true" />
        </button>

        <div
          ref={scrollerRef}
          onScroll={updateScrollState}
          className="flex flex-row gap-5 overflow-x-auto scroll-smooth snap-x snap-mandatory px-5 sm:px-10 lg:px-[max(2.5rem,calc((100vw_-_1240px)_/_2_+_2.5rem))] scroll-px-5 sm:scroll-px-10 lg:scroll-px-[max(2.5rem,calc((100vw_-_1240px)_/_2_+_2.5rem))] pb-3 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden"
        >
          {SHOWCASE_SECTION.items.map((card) => (
            <article
              key={card.id}
              data-showcase-card
              className="group snap-start flex-none w-[76vw] sm:w-[295px] lg:w-[315px] rounded-[24px] overflow-hidden bg-white border border-[#16231C]/10 shadow-[0_18px_42px_-24px_rgba(17,34,27,0.2)] flex flex-col"
            >
              <button
                type="button"
                onClick={(e) => {
                  lastTriggerRef.current = e.currentTarget;
                  setLightboxItem(card);
                }}
                aria-label={`Ampliar foto: ${card.title}`}
                className="relative w-full aspect-square overflow-hidden bg-[#11221B]/10 cursor-pointer text-left"
              >
                <Image
                  src={card.image}
                  alt={card.title}
                  fill
                  quality={85}
                  sizes="(max-width: 640px) 76vw, (max-width: 1024px) 295px, 315px"
                  style={{ objectPosition: card.objectPosition || "center center" }}
                  className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                />
                <span className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#11221B]/72 backdrop-blur-md text-[#D7E2A5] flex items-center justify-center opacity-90 group-hover:opacity-100 group-hover:bg-[#11221B] transition-[background-color,opacity] duration-150">
                  <Maximize2 className="w-4 h-4" aria-hidden="true" />
                </span>
              </button>

              <div className="p-4 sm:p-5 flex flex-col justify-between gap-2.5 flex-1">
                <div>
                  <div className="flex items-center justify-between gap-2 mb-1.5">
                    <p className="text-[11px] font-semibold uppercase tracking-[0.14em] text-[#0F6B74] truncate">
                      {card.tag}
                    </p>
                    <span className="text-[11px] font-medium px-2.5 py-0.5 rounded-full bg-[#EFE9DC] text-[#16231C] shrink-0">
                      {card.badge}
                    </span>
                  </div>
                  <h3 className="text-base sm:text-[18px] font-medium tracking-[-0.02em] leading-snug text-[#16231C] line-clamp-2">
                    {card.title}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-[13px] text-[#4E5D53] leading-relaxed line-clamp-2">
                    {card.description}
                  </p>
                </div>
              </div>
            </article>
          ))}

          {/* Closing Conversion Card */}
          <article
            data-showcase-card
            className="snap-start flex-none w-[76vw] sm:w-[295px] lg:w-[315px] rounded-[24px] overflow-hidden bg-[#11221B] text-[#F7F4EE] border border-[#D7E2A5]/25 p-6 sm:p-7 flex flex-col justify-between gap-8 shadow-[0_24px_50px_-24px_rgba(17,34,27,0.65)]"
          >
            <span
              className="w-12 h-12 rounded-2xl bg-[#0F6B74]/30 border border-[#D7E2A5]/30 p-2 flex items-center justify-center"
              aria-hidden="true"
            >
              <Image
                src="/images/logo-mundo-verde-light.webp"
                alt=""
                width={32}
                height={32}
                className="w-full h-full object-contain"
              />
            </span>

            <div className="space-y-5">
              <h3 className="text-2xl sm:text-[26px] font-medium tracking-[-0.035em] leading-[1.1] text-[#F7F4EE]">
                {SHOWCASE_SECTION.nextCardTitle}
              </h3>
              <p className="text-sm text-[#F7F4EE]/78 leading-relaxed">
                {SHOWCASE_SECTION.nextCardText}
              </p>
              <a
                href={WHATSAPP_GENERAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 h-11 px-5 rounded-full bg-[#F7F4EE] hover:bg-white text-[#16231C] text-sm font-semibold transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
              >
                <span>{SHOWCASE_SECTION.nextCardCta}</span>
                <ArrowUpRight className="w-4 h-4 text-[#0F6B74]" aria-hidden="true" />
              </a>
            </div>
          </article>
        </div>
      </div>

      {/* Lightbox Modal */}
      {lightboxItem && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={lightboxItem.title}
          onClick={() => setLightboxItem(null)}
          className="fixed inset-0 z-50 bg-[#11221B]/90 backdrop-blur-md p-4 sm:p-8 flex items-center justify-center cursor-pointer"
        >
          <div
            ref={lightboxPanelRef}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-4xl rounded-3xl overflow-hidden bg-[#F7F4EE] border border-[#D7E2A5]/30 shadow-2xl cursor-default"
          >
            <button
              ref={closeLightboxBtnRef}
              type="button"
              onClick={() => setLightboxItem(null)}
              aria-label="Fechar ampliação"
              className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#11221B]/80 hover:bg-[#11221B] text-[#D7E2A5] flex items-center justify-center transition-[transform,background-color] duration-150 ease-out active:scale-[0.95] cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="relative w-full aspect-[16/10] max-h-[72vh] bg-[#11221B]">
              <Image
                src={lightboxItem.image}
                alt={lightboxItem.title}
                fill
                quality={90}
                sizes="(max-width: 1200px) 100vw, 960px"
                className="object-contain"
              />
            </div>

            <div className="p-5 sm:p-6 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold uppercase tracking-[0.16em] text-[#0F6B74]">
                  {lightboxItem.tag}
                </p>
                <p className="text-lg font-medium text-[#16231C] mt-0.5">
                  {lightboxItem.title}
                </p>
              </div>
              <a
                href={WHATSAPP_GENERAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-11 px-5 rounded-full bg-[#11221B] hover:bg-[#0F6B74] text-[#F7F4EE] text-sm font-medium transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] shrink-0"
              >
                <span>Consultar Datas</span>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2A5]" aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      )}
    </section>
  );
}

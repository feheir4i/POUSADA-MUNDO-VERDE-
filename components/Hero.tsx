"use client";

import { useEffect, useRef } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowDown, ArrowUpRight } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_GENERAL_URL } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function Hero() {
  const { hero } = SITE_CONFIG;
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const hasVideo = Boolean(hero.videoUrl);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;
    const mq = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (mq.matches) video.pause();
    const onChange = () => {
      if (mq.matches) video.pause();
      else void video.play().catch(() => {});
    };
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, [hasVideo]);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        const intro = gsap.timeline({ defaults: { ease: "expo.out" } });
        intro
          .fromTo(
            "[data-hero-badge]",
            { y: 14, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85 },
            0.1,
          )
          .fromTo(
            "[data-hero-line]",
            { yPercent: 105, opacity: 0 },
            { yPercent: 0, opacity: 1, duration: 1.15, stagger: 0.1 },
            0.16,
          )
          .fromTo(
            "[data-hero-sub]",
            { y: 16, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.9 },
            0.42,
          )
          .fromTo(
            "[data-hero-cta]",
            { y: 18, opacity: 0 },
            { y: 0, opacity: 1, duration: 0.85, stagger: 0.08 },
            0.54,
          );

        if (!hasVideo) {
          gsap.fromTo(
            "[data-hero-kenburns]",
            { scale: 1 },
            {
              scale: 1.035,
              duration: 18,
              ease: "sine.inOut",
              repeat: -1,
              yoyo: true,
            },
          );
        }

        gsap.to("[data-hero-media]", {
          yPercent: 8,
          scale: 1.06,
          ease: "none",
          scrollTrigger: {
            trigger: sectionRef.current,
            start: "top top",
            end: "bottom top",
            scrub: true,
          },
        });
      });
    },
    { scope: sectionRef },
  );

  return (
    <section
      id="inicio"
      ref={sectionRef}
      aria-label={`Apresentação de ${SITE_CONFIG.brandName}`}
      className="relative min-h-[100svh] w-full overflow-hidden bg-[#11221B] flex flex-col justify-end"
    >
      {/* Hero Media: Looping Video OR Static High-Res Image with Ken Burns */}
      <div
        data-hero-media
        className="absolute inset-0 w-full h-full will-change-transform"
      >
        {hasVideo ? (
          <video
            ref={videoRef}
            autoPlay
            loop
            muted
            playsInline
            preload="metadata"
            poster={hero.posterUrl}
            className="w-full h-full object-cover"
          >
            <source src={hero.videoUrl} type="video/mp4" />
          </video>
        ) : (
          <div
            data-hero-kenburns
            className="relative w-full h-full will-change-transform"
          >
            <Image
              src={hero.posterUrl}
              alt={`${SITE_CONFIG.brandName} — ${SITE_CONFIG.brandSubtitle}`}
              fill
              priority
              fetchPriority="high"
              quality={90}
              sizes="100vw"
              className="object-cover object-center"
            />
          </div>
        )}

        <div className="absolute inset-x-0 top-0 h-24 bg-gradient-to-b from-[#0D1A14]/45 to-transparent pointer-events-none" />
        <div className="absolute inset-x-0 bottom-0 h-[44%] sm:h-[40%] bg-gradient-to-t from-[#0D1A14]/88 via-[#0D1A14]/46 to-transparent pointer-events-none" />
      </div>

      {/* Bottom-Anchored Editorial Copy (compact lower framing so the logo wall & veranda shine clearly) */}
      <div className="relative z-10 w-full max-w-[1240px] mx-auto px-5 sm:px-10 pt-44 sm:pt-56 pb-7 sm:pb-9">
        <div className="max-w-4xl">
          <p
            data-hero-badge
            className="inline-flex items-center px-3 sm:px-3.5 py-1.5 rounded-full bg-[#11221B]/78 backdrop-blur-md border border-[#D7E2A5]/35 text-[10px] sm:text-xs font-semibold uppercase tracking-[0.12em] sm:tracking-[0.2em] text-[#D7E2A5] shadow-[0_8px_24px_rgba(0,0,0,0.38)] mb-3"
          >
            {hero.badge}
          </p>

          <h1 className="w-full text-[#F7F4EE] font-medium tracking-[-0.035em] leading-[1.06] text-[clamp(1.9rem,7vw,2.65rem)] sm:text-[clamp(2.3rem,4.1vw,3.75rem)] drop-shadow-[0_4px_20px_rgba(0,0,0,0.55)]">
            <span className="inline-block overflow-hidden align-bottom pb-1">
              <span data-hero-line className="inline-block">
                {hero.headlineLead}
              </span>
            </span>{" "}
            <span className="inline-block overflow-hidden align-bottom pb-1">
              <span data-hero-line className="inline-block">
                <span className="font-serif-editorial italic font-normal text-[#F4E6C3]">
                  {hero.headlineSerif}
                </span>
                {hero.headlineTail ? (
                  <span className="ml-2.5">{hero.headlineTail}</span>
                ) : null}
              </span>
            </span>
          </h1>

          <p
            data-hero-sub
            className="mt-2.5 sm:mt-3 max-w-2xl text-[14px] sm:text-[16px] text-[#F7F4EE]/92 font-normal leading-relaxed drop-shadow-[0_2px_10px_rgba(0,0,0,0.45)]"
          >
            {hero.subheadline}
          </p>

          <div className="mt-5 sm:mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 pr-12 sm:pr-0">
            <a
              data-hero-cta
              href={WHATSAPP_GENERAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center justify-center gap-2.5 h-13 px-7 sm:px-8 rounded-full bg-[#F7F4EE] hover:bg-white text-[#16231C] text-sm sm:text-[15px] font-semibold tracking-[-0.01em] shadow-[0_16px_40px_-12px_rgba(0,0,0,0.5)] transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
            >
              <span>{hero.primaryCtaLabel}</span>
              <ArrowUpRight className="w-4 h-4 text-[#0F6B74]" aria-hidden="true" />
            </a>

            <a
              data-hero-cta
              href={hero.primaryCtaHref}
              className="inline-flex items-center justify-center gap-2 h-13 px-7 rounded-full bg-white/12 hover:bg-white/20 backdrop-blur-md border border-white/28 text-white text-sm sm:text-[15px] font-medium transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97] cursor-pointer"
            >
              <span>{hero.secondaryCtaLabel}</span>
              <ArrowDown className="w-4 h-4 text-[#D7E2A5]" aria-hidden="true" />
            </a>
          </div>
        </div>
      </div>
    </section>
  );
}

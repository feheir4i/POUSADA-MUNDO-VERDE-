"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useGSAP } from "@gsap/react";
import { ArrowUpRight, Play, MapPin } from "lucide-react";
import { ABOUT_SECTION, SITE_CONFIG, WHATSAPP_GENERAL_URL } from "@/lib/data";

if (typeof window !== "undefined") {
  gsap.registerPlugin(ScrollTrigger, useGSAP);
}

export default function QuemSomosSection() {
  const sectionRef = useRef<HTMLElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const [isPlaying, setIsPlaying] = useState(false);

  useGSAP(
    () => {
      const mm = gsap.matchMedia();
      mm.add("(prefers-reduced-motion: no-preference)", () => {
        gsap.fromTo(
          "[data-about-reveal]",
          { y: 24, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.85,
            stagger: 0.09,
            ease: "expo.out",
            scrollTrigger: {
              trigger: sectionRef.current,
              start: "top 80%",
              once: true,
            },
          },
        );
      });
    },
    { scope: sectionRef },
  );

  const handleStartVideo = () => {
    setIsPlaying(true);
    const video = videoRef.current;
    if (!video) return;
    video.currentTime = 0;
    video.muted = false;
    void video.play().catch(() => {});
  };

  return (
    <section
      id="quem-somos"
      ref={sectionRef}
      aria-labelledby="quem-somos-heading"
      className="relative bg-[#EFE9DC] py-20 sm:py-28 border-t border-[#16231C]/10"
    >
      <div className="max-w-[1240px] mx-auto px-5 sm:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-14 items-center">
          {/* Editorial Family Story Column */}
          <div className="lg:col-span-7 space-y-6">
            <p
              data-about-reveal
              className="text-xs sm:text-[13px] font-semibold uppercase tracking-[0.2em] text-[#0F6B74]"
            >
              {ABOUT_SECTION.eyebrow}
            </p>

            <h2
              id="quem-somos-heading"
              data-about-reveal
              className="text-[clamp(1.9rem,3.6vw,3.15rem)] leading-[1.08] tracking-[-0.035em] font-medium text-[#16231C]"
            >
              {ABOUT_SECTION.title}
            </h2>

            <div
              data-about-reveal
              className="space-y-4 text-base sm:text-[17px] text-[#4E5D53] leading-relaxed max-w-2xl"
            >
              {ABOUT_SECTION.paragraphs.map((paragraph, idx) => (
                <p key={idx}>{paragraph}</p>
              ))}
            </div>

            {/* Key Heritage Facts */}
            <dl
              data-about-reveal
              className="grid grid-cols-3 gap-4 sm:gap-6 pt-6 border-t border-[#16231C]/12 max-w-2xl"
            >
              {ABOUT_SECTION.stats.map((stat) => (
                <div key={stat.label}>
                  <dd className="font-serif-editorial text-[20px] sm:text-3xl font-medium text-[#16231C] leading-none whitespace-nowrap">
                    {stat.value}
                  </dd>
                  <dt className="mt-2 text-xs sm:text-[13px] text-[#4E5D53] leading-snug">
                    {stat.label}
                  </dt>
                </div>
              ))}
            </dl>

            <div
              data-about-reveal
              className="pt-2 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6"
            >
              <a
                href={WHATSAPP_GENERAL_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 h-12 px-6 rounded-full bg-[#11221B] hover:bg-[#0F6B74] text-[#F7F4EE] text-sm font-semibold transition-[transform,background-color] duration-150 ease-out hover:-translate-y-0.5 active:scale-[0.97] self-start cursor-pointer"
              >
                <span>{ABOUT_SECTION.ctaLabel}</span>
                <ArrowUpRight className="w-4 h-4 text-[#D7E2A5]" aria-hidden="true" />
              </a>

              <a
                href={SITE_CONFIG.mapsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 py-1.5 text-xs sm:text-sm text-[#4E5D53] hover:text-[#0F6B74] transition-colors underline-offset-4 hover:underline"
              >
                <MapPin className="w-4 h-4 text-[#0F6B74] shrink-0" aria-hidden="true" />
                <span>{ABOUT_SECTION.addressNote}</span>
              </a>
            </div>
          </div>

          {/* Vertical 9:16 Presentation Video Column */}
          <div
            data-about-reveal
            className="lg:col-span-5 flex justify-center lg:justify-end"
          >
            <div className="relative w-full max-w-[320px] sm:max-w-[350px] aspect-[9/16] rounded-[28px] overflow-hidden bg-[#11221B] border border-[#16231C]/14 shadow-[0_28px_60px_-24px_rgba(17,34,27,0.4)]">
              <video
                ref={videoRef}
                playsInline
                preload="none"
                controls={isPlaying}
                poster={ABOUT_SECTION.videoPoster}
                onEnded={() => setIsPlaying(false)}
                className="w-full h-full object-cover"
              >
                <source src={ABOUT_SECTION.videoUrl} type="video/mp4" />
              </video>

              {!isPlaying && (
                <button
                  type="button"
                  onClick={handleStartVideo}
                  aria-label="Assistir vídeo Quem Somos com som"
                  className="group absolute inset-0 w-full h-full flex flex-col justify-between p-5 text-left cursor-pointer"
                >
                  <Image
                    src={ABOUT_SECTION.videoPoster}
                    alt={ABOUT_SECTION.videoAlt}
                    fill
                    quality={85}
                    sizes="(max-width: 640px) 320px, 350px"
                    className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-[#0D1A14]/82 via-[#0D1A14]/15 to-[#0D1A14]/30" />

                  <div className="relative z-10 flex items-center justify-between gap-2">
                    <span className="px-3 py-1 rounded-full bg-[#11221B]/75 backdrop-blur-md border border-white/20 text-[11px] font-semibold uppercase tracking-[0.16em] text-[#D7E2A5]">
                      {ABOUT_SECTION.videoBadge}
                    </span>
                    <span className="px-2.5 py-1 rounded-full bg-[#11221B]/75 backdrop-blur-md text-[11px] font-medium text-white tabular-nums">
                      {ABOUT_SECTION.videoDuration}
                    </span>
                  </div>

                  <div className="relative z-10 my-auto flex justify-center">
                    <span className="w-16 h-16 rounded-full bg-[#F7F4EE]/95 group-hover:bg-white text-[#11221B] flex items-center justify-center shadow-2xl transition-transform duration-200 ease-out group-hover:scale-105 group-active:scale-95">
                      <Play className="w-6 h-6 fill-[#11221B] ml-0.5" aria-hidden="true" />
                    </span>
                  </div>

                  <div className="relative z-10">
                    <p className="text-sm font-semibold text-white">
                      {ABOUT_SECTION.videoCaptionTitle}
                    </p>
                    <p className="text-xs text-[#F7F4EE]/80 mt-0.5">
                      {ABOUT_SECTION.videoCaptionSub}
                    </p>
                  </div>
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

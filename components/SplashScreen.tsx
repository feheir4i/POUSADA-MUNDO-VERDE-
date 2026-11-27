"use client";

import { useRef, useState } from "react";
import Image from "next/image";
import { gsap } from "gsap";
import { useGSAP } from "@gsap/react";
import { SITE_CONFIG } from "@/lib/data";
import { hasSeenSplash, markSplashSeen } from "@/lib/splashStorage";

if (typeof window !== "undefined") {
  gsap.registerPlugin(useGSAP);
}

const BRAND_LETTERS = Array.from(SITE_CONFIG.brandShort.toUpperCase());

export default function SplashScreen() {
  const [visible, setVisible] = useState<boolean>(SITE_CONFIG.enableSplash);
  const curtainRef = useRef<HTMLDivElement | null>(null);

  useGSAP(
    () => {
      if (!curtainRef.current || !SITE_CONFIG.enableSplash) return;

      const prefersReducedMotion = window.matchMedia(
        "(prefers-reduced-motion: reduce)",
      ).matches;

      if (prefersReducedMotion || hasSeenSplash(SITE_CONFIG.splashStorageKey)) {
        setVisible(false);
        return;
      }

      const tl = gsap.timeline({
        onComplete: () => {
          markSplashSeen(SITE_CONFIG.splashStorageKey);
          setVisible(false);
        },
      });

      tl.fromTo(
        "[data-splash-char]",
        { yPercent: 115, opacity: 0 },
        {
          yPercent: 0,
          opacity: 1,
          duration: 0.62,
          stagger: 0.032,
          ease: "expo.out",
        },
        0.04,
      )
        .fromTo(
          "[data-splash-rule]",
          { scaleX: 0, opacity: 0 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.48,
            ease: "expo.out",
          },
          0.22,
        )
        .fromTo(
          "[data-splash-sub]",
          { y: 10, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.42,
            ease: "expo.out",
          },
          0.32,
        )
        .to(
          "[data-splash-content]",
          {
            y: -16,
            opacity: 0,
            duration: 0.28,
            ease: "power2.in",
          },
          0.56,
        )
        .to(
          curtainRef.current,
          {
            yPercent: -100,
            duration: 0.48,
            ease: "expo.inOut",
          },
          0.62,
        );
    },
    { scope: curtainRef },
  );

  if (!visible) return null;

  return (
    <div
      ref={curtainRef}
      aria-hidden="true"
      className="fixed inset-0 z-[90] flex items-center justify-center bg-[#11221B] overflow-hidden select-none pointer-events-none"
    >
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(215,226,165,0.14)_0%,rgba(17,34,27,0)_58%)]" />

      <div
        data-splash-content
        className="relative z-10 flex flex-col items-center px-6 text-center"
      >
        <div
          data-splash-sub
          className="mb-5 opacity-0 w-14 h-14 sm:w-16 sm:h-16 will-change-transform"
        >
          <Image
            src="/images/logo-mundo-verde-light.webp"
            alt=""
            width={64}
            height={64}
            className="w-full h-full object-contain"
          />
        </div>

        <div className="flex items-center justify-center overflow-hidden py-1">
          {BRAND_LETTERS.map((letter, idx) => (
            <span
              key={`${letter}-${idx}`}
              data-splash-char
              className="inline-block opacity-0 font-semibold uppercase tracking-[0.14em] text-[#F7F4EE] leading-none text-[clamp(2rem,9vw,5.25rem)] will-change-transform"
            >
              {letter === " " ? "\u00A0" : letter}
            </span>
          ))}
        </div>

        <div
          data-splash-rule
          className="mt-4 h-px w-24 sm:w-32 opacity-0 bg-gradient-to-r from-transparent via-[#D7E2A5] to-transparent origin-center will-change-transform"
        />

        <p
          data-splash-sub
          className="mt-3.5 opacity-0 text-[10px] sm:text-xs font-medium uppercase tracking-[0.38em] text-[#D7E2A5] pl-[0.38em]"
        >
          {SITE_CONFIG.brandSubtitle}
        </p>
      </div>
    </div>
  );
}

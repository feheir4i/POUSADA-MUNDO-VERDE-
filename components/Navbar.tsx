"use client";

import { useState, useEffect, useRef } from "react";
import Image from "next/image";
import { ArrowUpRight, Menu, X } from "lucide-react";
import { SITE_CONFIG, WHATSAPP_GENERAL_URL } from "@/lib/data";

const NAV_LINKS = [
  { label: "Suítes", href: "#ambientes" },
  { label: "Galeria", href: "#galeria" },
  { label: "Quem Somos", href: "#quem-somos" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Dúvidas", href: "#faq" },
];

export default function Navbar() {
  const [solid, setSolid] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [activeId, setActiveId] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const menuOpenRef = useRef(false);
  const menuBtnRef = useRef<HTMLButtonElement | null>(null);
  const mobileSheetRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    menuOpenRef.current = menuOpen;
  }, [menuOpen]);

  useEffect(() => {
    let lastY = window.scrollY;
    let raf = 0;

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const y = window.scrollY;
        setSolid(y > 48);
        if (y > lastY + 6 && y > 420 && !menuOpenRef.current) {
          setHidden(true);
        } else if (y < lastY - 6 || y < 120) {
          setHidden(false);
        }
        lastY = y;
      });
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();

    const sections = NAV_LINKS.map((l) => document.querySelector(l.href)).filter(
      (el): el is Element => Boolean(el),
    );
    const io = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveId(`#${entry.target.id}`);
          }
        }
      },
      { rootMargin: "-42% 0px -50% 0px" },
    );
    sections.forEach((sec) => io.observe(sec));

    return () => {
      window.removeEventListener("scroll", onScroll);
      cancelAnimationFrame(raf);
      io.disconnect();
    };
  }, []);

  useEffect(() => {
    if (!menuOpen) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setMenuOpen(false);
        menuBtnRef.current?.focus();
        return;
      }
      if (e.key === "Tab" && mobileSheetRef.current) {
        const focusables = mobileSheetRef.current.querySelectorAll<HTMLElement>(
          'a[href], button:not([disabled]), [tabindex]:not([tabindex="-1"])',
        );
        if (focusables.length === 0) return;
        const first = focusables[0];
        const last = focusables[focusables.length - 1];
        if (e.shiftKey && document.activeElement === first) {
          e.preventDefault();
          menuBtnRef.current?.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          menuBtnRef.current?.focus();
        }
      }
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [menuOpen]);

  return (
    <>
      <header
        className={`fixed top-0 inset-x-0 z-50 px-3 sm:px-6 pt-3 sm:pt-4 pointer-events-none transition-transform duration-500 ease-out ${
          hidden ? "-translate-y-28" : "translate-y-0"
        }`}
      >
        <div
          className={`pointer-events-auto max-w-[1240px] mx-auto h-[60px] pl-3.5 sm:pl-4 pr-2 sm:pr-2.5 rounded-full flex items-center justify-between gap-4 transition-[background-color,border-color,box-shadow] duration-300 ease-out ${
            solid || menuOpen
              ? "bg-[#F7F4EE]/92 backdrop-blur-xl border border-[#16231C]/12 shadow-[0_14px_40px_-16px_rgba(22,35,28,0.28)] text-[#16231C]"
              : "bg-[#11221B]/45 backdrop-blur-md border border-white/20 text-white shadow-[0_10px_30px_-14px_rgba(0,0,0,0.4)]"
          }`}
        >
          {/* Brand */}
          <a
            href="#inicio"
            className="flex items-center gap-2.5 min-h-[44px] py-1 pr-2 rounded-full group focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#0F6B74]"
          >
            <span
              className={`w-9 h-9 rounded-full flex items-center justify-center p-1.5 transition-colors ${
                solid || menuOpen
                  ? "bg-[#6F8C56]/14 border border-[#6F8C56]/25"
                  : "bg-[#11221B]/55 border border-white/25"
              }`}
              aria-hidden="true"
            >
              <Image
                src={
                  solid || menuOpen
                    ? "/images/logo-mundo-verde.webp"
                    : "/images/logo-mundo-verde-white.webp"
                }
                alt=""
                width={26}
                height={26}
                className="w-full h-full object-contain"
              />
            </span>
            <span className="flex flex-col leading-none">
              <span className="font-semibold text-[15px] tracking-[-0.015em]">
                {SITE_CONFIG.brandName}
              </span>
              <span
                className={`text-[10px] tracking-[0.16em] uppercase mt-1 ${
                  solid || menuOpen ? "text-[#0F6B74]" : "text-[#D7E2A5]"
                }`}
              >
                {SITE_CONFIG.brandSubtitle}
              </span>
            </span>
          </a>

          {/* Desktop Navigation */}
          <nav className="hidden lg:flex items-center gap-1" aria-label="Navegação principal">
            {NAV_LINKS.map((link) => {
              const isActive = activeId === link.href;
              return (
                <a
                  key={link.href}
                  href={link.href}
                  aria-current={isActive ? "location" : undefined}
                  className={`px-3.5 py-2 rounded-full text-sm font-medium transition-colors duration-200 ${
                    solid
                      ? isActive
                        ? "bg-[#16231C]/8 text-[#16231C]"
                        : "text-[#16231C]/75 hover:text-[#16231C] hover:bg-[#16231C]/5"
                      : isActive
                        ? "bg-white/20 text-white"
                        : "text-white/85 hover:text-white hover:bg-white/12"
                  }`}
                >
                  {link.label}
                </a>
              );
            })}
          </nav>

          {/* Right CTA & Mobile Menu Button */}
          <div className="flex items-center gap-2">
            <a
              href={WHATSAPP_GENERAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              className={`hidden sm:inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-sm font-semibold transition-[transform,background-color] duration-150 ease-out active:scale-[0.97] cursor-pointer ${
                solid
                  ? "bg-[#0F6B74] hover:bg-[#0A5057] text-white shadow-sm"
                  : "bg-[#F7F4EE] hover:bg-white text-[#16231C]"
              }`}
            >
              <span>Reservar no WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>

            <button
              ref={menuBtnRef}
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="mobile-nav-sheet"
              aria-label={menuOpen ? "Fechar menu" : "Abrir menu"}
              className={`lg:hidden w-10 h-10 rounded-full flex items-center justify-center transition-colors cursor-pointer ${
                solid || menuOpen
                  ? "hover:bg-[#16231C]/8 text-[#16231C]"
                  : "hover:bg-white/15 text-white"
              }`}
            >
              {menuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Fullscreen Drawer */}
      {menuOpen && (
        <div
          ref={mobileSheetRef}
          id="mobile-nav-sheet"
          role="dialog"
          aria-modal="true"
          aria-label="Menu de navegação"
          className="fixed inset-0 z-[45] bg-[#F7F4EE] text-[#16231C] pt-28 px-6 pb-10 flex flex-col justify-between lg:hidden"
        >
          <nav className="flex flex-col gap-3" aria-label="Menu mobile">
            {NAV_LINKS.map((link, idx) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMenuOpen(false)}
                className="flex items-baseline gap-4 py-2.5 border-b border-[#16231C]/12 text-3xl font-medium tracking-[-0.03em] hover:text-[#0F6B74] transition-colors"
              >
                <span className="text-xs font-semibold tracking-wider text-[#0F6B74]">
                  0{idx + 1}
                </span>
                <span>{link.label}</span>
              </a>
            ))}
          </nav>

          <div className="space-y-4">
            <p className="text-sm text-[#4E5D53]">{SITE_CONFIG.companyLocation}</p>
            <a
              href={WHATSAPP_GENERAL_URL}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => setMenuOpen(false)}
              className="w-full inline-flex items-center justify-center gap-2 h-13 px-6 rounded-full bg-[#0F6B74] hover:bg-[#0A5057] text-white font-semibold text-base transition-[transform,background-color] duration-150 ease-out active:scale-[0.97]"
            >
              <span>Consultar Datas no WhatsApp</span>
              <ArrowUpRight className="w-4 h-4" aria-hidden="true" />
            </a>
          </div>
        </div>
      )}
    </>
  );
}

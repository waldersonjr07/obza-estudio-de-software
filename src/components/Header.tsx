"use client";

import { useEffect, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
} from "motion/react";
import { ObzaLogo } from "./ObzaLogo";
import { ObzaWordmark } from "./ObzaWordmark";
import { useBrandKit } from "./BrandKitProvider";
import { NAV_ITEMS, CONTACT_LINKS } from "@/lib/constants";
import { OBZA_EASE, UI_TRANSITION } from "@/lib/motion";

export function Header() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const { openBrandMenu } = useBrandKit();
  const [menuOpen, setMenuOpen] = useState(false);
  const [isScrolled, setIsScrolled] = useState(false);
  const { scrollY } = useScroll();

  useMotionValueEvent(scrollY, "change", (latest) => {
    const nextScrolled = latest >= 40;
    setIsScrolled((prev) => (prev === nextScrolled ? prev : nextScrolled));
  });

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setMenuOpen(false);
      }
    }

    if (menuOpen) {
      document.body.style.overflowY = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    } else {
      document.body.style.overflowY = "";
    }

    return () => {
      document.body.style.overflowY = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [menuOpen]);

  return (
    <>
      <motion.header
        initial={prefersReducedMotion ? false : { opacity: 0, y: -10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{
          duration: 0.65,
          delay: prefersReducedMotion ? 0 : 1.85,
          ease: OBZA_EASE,
        }}
        className={`fixed top-0 inset-x-0 z-50 transition-[background-color,backdrop-filter] duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] ${
          menuOpen
            ? "bg-[#08090A]"
            : isScrolled
              ? "bg-[#08090A]/65 backdrop-blur-md"
              : "bg-transparent"
        }`}
      >
        <div className="mx-auto flex h-16 sm:h-[72px] max-w-[1440px] items-center justify-between px-4 sm:px-6 lg:px-10">
          <a
            href="#top"
            onClick={() => setMenuOpen(false)}
            onContextMenu={openBrandMenu}
            className="inline-flex items-center gap-2 sm:gap-2.5 text-[#FFFFFF] transition-tactile hover:opacity-80 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            aria-label="Obza: Voltar ao início"
          >
            <ObzaLogo className="h-5 sm:h-6 w-auto" />
            <ObzaWordmark className="h-3.5 sm:h-4 w-auto text-[#FFFFFF]" />
          </a>

          <div className="flex items-center gap-2 sm:gap-2.5">
            <motion.a
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: OBZA_EASE }}
              className="group relative overflow-hidden inline-flex items-center justify-center bg-white border border-white px-3 sm:px-4 py-2 text-[13px] sm:text-sm font-medium text-[#08090A] active:scale-[0.98] whitespace-nowrap focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090A] via-[#15181C] to-[#08090A] -translate-x-full md:group-hover:translate-x-0 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="relative z-10 transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-white">
                Iniciar projeto
              </span>
            </motion.a>

            <motion.button
              type="button"
              onClick={() => setMenuOpen((prev) => !prev)}
              aria-expanded={menuOpen}
              aria-controls="obza-menu-overlay"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: OBZA_EASE }}
              className="inline-flex items-center justify-center bg-[#181A1E]/90 px-3 sm:px-4 py-2 text-[13px] sm:text-sm font-medium text-[#F4F4F5] hover:bg-[#2A2D34] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              {menuOpen ? "Fechar" : "Menu"}
            </motion.button>
          </div>
        </div>
      </motion.header>

      <AnimatePresence>
        {menuOpen ? (
          <motion.div
            id="obza-menu-overlay"
            role="dialog"
            aria-modal="true"
            aria-label="Navegação principal"
            initial={{ opacity: 0, y: -8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={UI_TRANSITION}
            className="fixed inset-0 z-40 bg-[#08090A] pt-20 sm:pt-24 pb-10 px-4 sm:px-6 lg:px-10 flex flex-col justify-between overflow-y-auto"
          >
            <nav className="mx-auto w-full max-w-[1440px] pt-6 sm:pt-10">
              <ul className="flex flex-col gap-3 sm:gap-4">
                {NAV_ITEMS.map((item, index) => (
                  <li key={item.href}>
                    <a
                      href={item.href}
                      onClick={() => setMenuOpen(false)}
                      className="group inline-flex items-baseline gap-4 sm:gap-6 py-2 text-[#8A8F98] hover:text-[#F4F4F5] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                    >
                      <span className="text-xs sm:text-sm tabular-nums text-[#2A2D34] group-hover:text-[#8A8F98] transition-tactile">
                        0{index + 1}
                      </span>
                      <span className="obza-link-underline font-display text-[clamp(2rem,5vw,3.75rem)] font-semibold leading-[1.05] tracking-[-0.03em] text-[#F4F4F5]">
                        {item.label}
                      </span>
                    </a>
                  </li>
                ))}
              </ul>
            </nav>

            <div className="mx-auto w-full max-w-[1440px] pt-10 flex flex-col sm:flex-row sm:items-end justify-between gap-6">
              <div className="flex flex-col gap-1">
                <p className="text-xs text-[#8A8F98]">Contato direto</p>
                <div className="flex flex-wrap items-center gap-5 text-sm font-medium">
                  <a
                    href={CONTACT_LINKS.whatsapp}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group obza-link-underline gap-1 text-[#F4F4F5] hover:text-[#FFFFFF] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    <span>WhatsApp</span>
                    <span
                      aria-hidden="true"
                      className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                    >
                      →
                    </span>
                  </a>
                  <a
                    href={CONTACT_LINKS.instagram}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="obza-link-underline text-[#8A8F98] hover:text-[#F4F4F5] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    Instagram
                  </a>
                  <a
                    href={CONTACT_LINKS.email}
                    className="obza-link-underline text-[#8A8F98] hover:text-[#F4F4F5] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {CONTACT_LINKS.emailDisplay}
                  </a>
                </div>
              </div>

              <p className="text-xs text-[#8A8F98]">
                Obza. Software sob medida para empresas e eventos.
              </p>
            </div>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

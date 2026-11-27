"use client";

import { useEffect, useState } from "react";
import { motion, useReducedMotion } from "motion/react";
import { Wordmark } from "./Wordmark";
import { CONTACT_LINKS } from "@/lib/constants";
import { OBZA_EASE } from "@/lib/motion";

/**
 * Wordmark inicial centralizado na tela (0.00s a 1.50s):
 * nasce com o "O" fechado, recebe o corte diagonal cadenciado e entao desliza
 * suavemente via layoutId para sua posicao definitiva na base do Hero.
 */
function OpeningCutWordmark() {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 832 206"
      fill="currentColor"
      shapeRendering="geometricPrecision"
      role="img"
      aria-label="Obza"
      className="w-full h-auto text-[#FFFFFF] block overflow-visible"
    >
      <title>Obza</title>

      {/* O fechado inicial (visivel antes do corte) */}
      <motion.path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M2 102.5A109 101.5 0 1 0 220 102.5A109 101.5 0 1 0 2 102.5ZM50 103A61 61 0 1 1 172 103A61 61 0 1 1 50 103Z"
        initial={{ opacity: 1 }}
        animate={{ opacity: 0 }}
        transition={{ delay: 0.82, duration: 0.22, ease: OBZA_EASE }}
      />

      {/* O final com corte diagonal estilizado (revelado pelo feixe) */}
      <motion.path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M194 36.7A109 101.5 0 1 1 160 11.8L176.5 6.5L143 68L208 6.5ZM162.5 70.5A61 61 0 1 1 140 49.4L105 109.5Z"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.82, duration: 0.24, ease: OBZA_EASE }}
      />

      {/* B, Z e A solidas e geometricas */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M247 6H366C402 6 417 26 417 52C417 75 407 90 392 97C414 104 426 122 426 149C426 181 405 201 372 201H247ZM292 41V85H348C365 85 373 76 373 63C373 50 365 41 348 41ZM292 118V164H354C373 164 381 155 381 141C381 127 373 118 354 118Z"
      />
      <path d="M448 6H604V39L504 165H608V201H445V167L545 41H448Z" />
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M702 6H748L830 201H787L770 161H680L663 201H620ZM725 54L695 126H755Z"
      />

      {/* Feixe diagonal nitido em GPU cortando o "O" de forma cadenciada (0.45s a 1.25s) */}
      <g transform="translate(232 -44) rotate(36.5)">
        <motion.polygon
          points="0,0 3.2,85 0,170 -3.2,85"
          fill="#FFFFFF"
          initial={{ y: -170, opacity: 0 }}
          animate={{
            y: [-170, 220],
            opacity: [0, 1, 1, 0],
          }}
          transition={{
            delay: 0.45,
            duration: 0.8,
            times: [0, 0.18, 0.82, 1],
            ease: OBZA_EASE,
          }}
        />
      </g>
    </svg>
  );
}

export function HeroSection() {
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [wordmarkDocked, setWordmarkDocked] = useState(false);

  useEffect(() => {
    const mediaReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion || mediaReduced || window.scrollY > 80) {
      setWordmarkDocked(true);
      return;
    }

    const dockTimer = window.setTimeout(() => {
      setWordmarkDocked(true);
    }, 1500);

    return () => {
      window.clearTimeout(dockTimer);
    };
  }, [prefersReducedMotion]);

  const contentRevealTransition = (delayOffset: number) => ({
    duration: 0.6,
    delay: prefersReducedMotion ? 0 : 1.85 + delayOffset,
    ease: OBZA_EASE,
  });

  return (
    <section
      id="top"
      className="relative bg-[#08090A] min-h-[100svh] flex flex-col justify-between pt-28 sm:pt-36 lg:pt-40 pb-6 sm:pb-10"
    >
      {/* Passo 1 (0.00s a 1.50s): Wordmark centralizado, corte cadenciado no "O" e respiro */}
      {!wordmarkDocked ? (
        <div
          aria-hidden="true"
          className="fixed inset-0 z-30 flex items-center justify-center px-2 sm:px-4 lg:px-6 pointer-events-none"
        >
          <motion.div
            layoutId="obza-hero-wordmark"
            initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{
              opacity: { duration: 0.45, ease: OBZA_EASE },
              scale: { duration: 0.45, ease: OBZA_EASE },
              layout: { duration: 0.9, ease: OBZA_EASE },
            }}
            className="w-full will-change-transform"
          >
            <OpeningCutWordmark />
          </motion.div>
        </div>
      ) : null}

      {/* Passo 3 (1.85s a 2.60s): Copy e acoes centralizadas acima do wordmark */}
      <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10 my-auto">
        <div className="max-w-3xl mx-auto text-center flex flex-col items-center gap-5 sm:gap-6">
          <motion.h1
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={contentRevealTransition(0)}
            className="font-display font-semibold text-[clamp(2.35rem,5.4vw,4.75rem)] leading-[0.98] tracking-[-0.03em] text-[#F4F4F5]"
          >
            Software sob medida
            <br />
            construído para durar.
          </motion.h1>

          <motion.p
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={contentRevealTransition(0.08)}
            className="text-[17px] leading-[1.45] text-[#8A8F98] max-w-[54ch]"
          >
            Para empresas que cansaram de adaptar a própria operação a
            ferramentas limitadas, e decidiram dar o próximo passo em
            tecnologia.
          </motion.p>

          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={contentRevealTransition(0.16)}
            className="flex flex-wrap items-center justify-center gap-3 pt-1"
          >
            <motion.a
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: OBZA_EASE }}
              className="group relative overflow-hidden inline-flex items-center justify-center bg-white border border-white px-5 py-3 text-sm font-medium text-[#08090A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090A] via-[#15181C] to-[#08090A] -translate-x-full md:group-hover:translate-x-0 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="relative z-10 transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-white">
                Iniciar projeto
              </span>
            </motion.a>
            <motion.a
              href="#portfolio"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: OBZA_EASE }}
              className="group inline-flex items-center justify-center gap-1.5 bg-[#181A1E] px-5 py-3 text-sm font-medium text-[#F4F4F5] hover:bg-[#2A2D34] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span>Ver projetos</span>
              <span
                aria-hidden="true"
                className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-y-0.5"
              >
                ↓
              </span>
            </motion.a>
          </motion.div>
        </div>
      </div>

      {/* Passo 2 (1.50s a 2.40s): Wordmark desliza suavemente para esta base do Hero */}
      <div className="mt-10 sm:mt-14 lg:mt-16 px-2 sm:px-4 lg:px-6">
        {wordmarkDocked ? (
          <motion.div
            layoutId="obza-hero-wordmark"
            transition={{
              layout: { duration: 0.9, ease: OBZA_EASE },
            }}
            className="w-full will-change-transform"
          >
            <Wordmark />
          </motion.div>
        ) : (
          <div className="w-full opacity-0 pointer-events-none" aria-hidden="true">
            <Wordmark />
          </div>
        )}
      </div>
    </section>
  );
}

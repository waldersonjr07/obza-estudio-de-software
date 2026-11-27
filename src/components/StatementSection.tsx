"use client";

import { useRef } from "react";
import {
  motion,
  useReducedMotion,
  useScroll,
  useTransform,
  type MotionValue,
} from "motion/react";
import { FluidMouseTrail } from "./FluidMouseTrail";

const STATEMENT_TEXT =
  "Software genérico trava operações reais. Projetamos sistemas rápidos, confiáveis e feitos para o fluxo exato do seu negócio.";

const STATEMENT_WORDS = STATEMENT_TEXT.split(" ");

interface RevealWordProps {
  word: string;
  progress: MotionValue<number>;
  range: [number, number];
  prefersReducedMotion: boolean;
}

function RevealWord({
  word,
  progress,
  range,
  prefersReducedMotion,
}: RevealWordProps) {
  const opacity = useTransform(progress, range, [0, 1]);

  return (
    <span className="relative inline-block mr-[0.26em]">
      <span className="text-[#2A2D34]">{word}</span>
      <motion.span
        style={{ opacity: prefersReducedMotion ? 1 : opacity }}
        className="absolute inset-0 text-[#F4F4F5] will-change-[opacity]"
      >
        {word}
      </motion.span>
    </span>
  );
}

export function StatementSection() {
  const sectionRef = useRef<HTMLElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start 0.85", "end 0.45"],
  });

  const totalWords = STATEMENT_WORDS.length;

  return (
    <section
      ref={sectionRef}
      aria-label="Posicionamento"
      data-reveal="statement"
      className="relative overflow-clip bg-[#08090A] py-24 sm:py-32 lg:py-44"
    >
      {/* Rastro fluido de mouse em canvas (z-0 atras do texto, desativado em touch) */}
      <FluidMouseTrail containerRef={sectionRef} />

      <div className="relative z-10 mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <p className="font-display font-semibold text-[clamp(2rem,5.2vw,4.85rem)] leading-[1.02] tracking-[-0.03em] max-w-[24ch]">
          <span className="sr-only">{STATEMENT_TEXT}</span>
          <span aria-hidden="true">
            {STATEMENT_WORDS.map((word, index) => {
              const start = index / totalWords;
              const end = Math.min(1, (index + 1.4) / totalWords);

              return (
                <RevealWord
                  key={`${word}-${index}`}
                  word={word}
                  progress={scrollYProgress}
                  range={[start, end]}
                  prefersReducedMotion={prefersReducedMotion}
                />
              );
            })}
          </span>
        </p>
      </div>
    </section>
  );
}

"use client";

import { useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import { FAQ_ITEMS } from "@/lib/constants";
import { OBZA_EASE, OBZA_VIEWPORT, SECTION_TRANSITION } from "@/lib/motion";

const ACCORDION_TRANSITION = {
  duration: 0.28,
  ease: OBZA_EASE,
} as const;

export function FaqSection() {
  const [openId, setOpenId] = useState<string | null>(FAQ_ITEMS[0].id);

  function toggleItem(id: string) {
    setOpenId((prev) => (prev === id ? null : id));
  }

  return (
    <section id="faq" className="bg-[#08090A] py-20 sm:py-28 lg:py-36">
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16 items-start">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={OBZA_VIEWPORT}
            transition={SECTION_TRANSITION}
            className="lg:col-span-4 flex flex-col gap-4"
          >
            <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.02em] text-[#F4F4F5]">
              Perguntas diretas.
            </h2>
            <p className="text-[17px] leading-[1.45] text-[#8A8F98] max-w-[38ch]">
              Prazos, propriedade do sistema, suporte e como iniciar seu
              projeto.
            </p>
          </motion.div>

          <div className="lg:col-span-8 flex flex-col gap-2">
            {FAQ_ITEMS.map((item, idx) => {
              const isOpen = openId === item.id;
              const panelId = `faq-panel-${item.id}`;

              return (
                <motion.div
                  key={item.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={OBZA_VIEWPORT}
                  transition={{
                    ...SECTION_TRANSITION,
                    delay: Math.min(idx * 0.04, 0.2),
                  }}
                  className={`transition-tactile ${
                    isOpen ? "bg-[#181A1E]" : "bg-[#0F1012]"
                  }`}
                >
                  <h3>
                    <button
                      type="button"
                      onClick={() => toggleItem(item.id)}
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      className="w-full px-5 sm:px-6 py-5 flex items-center justify-between gap-4 text-left cursor-pointer transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                    >
                      <span className="flex items-baseline gap-3.5 sm:gap-4 min-w-0">
                        <span className="text-xs tabular-nums text-[#8A8F98] shrink-0">
                          {String(idx + 1).padStart(2, "0")}
                        </span>
                        <span className="font-display text-base sm:text-lg font-medium leading-[1.25] text-[#F4F4F5]">
                          {item.question}
                        </span>
                      </span>

                      <motion.span
                        aria-hidden="true"
                        animate={{ rotate: isOpen ? 45 : 0 }}
                        transition={ACCORDION_TRANSITION}
                        className="shrink-0 font-display text-xl leading-none text-[#F4F4F5] inline-block"
                      >
                        +
                      </motion.span>
                    </button>
                  </h3>

                  <AnimatePresence initial={false}>
                    {isOpen ? (
                      <motion.div
                        id={panelId}
                        key="answer"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={ACCORDION_TRANSITION}
                        className="overflow-hidden"
                      >
                        <div className="px-5 sm:px-6 pb-6 pl-12 sm:pl-14">
                          <p className="text-[15px] sm:text-[17px] leading-[1.45] text-[#8A8F98] max-w-[62ch]">
                            {item.answer}
                          </p>
                        </div>
                      </motion.div>
                    ) : null}
                  </AnimatePresence>
                </motion.div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

"use client";

import { motion } from "motion/react";
import { Wordmark } from "./Wordmark";
import { NAV_ITEMS, CONTACT_LINKS } from "@/lib/constants";
import { OBZA_EASE, OBZA_VIEWPORT, SECTION_TRANSITION } from "@/lib/motion";

export function FooterSection() {
  return (
    <footer
      id="contato"
      className="bg-[#08090A] pt-20 sm:pt-28 lg:pt-36 pb-6 sm:pb-10"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10 flex flex-col gap-16 sm:gap-24">
        {/* CTA Final */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-8">
          <div className="flex flex-col gap-4">
            <motion.h2
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={OBZA_VIEWPORT}
              transition={{ ...SECTION_TRANSITION, delay: 0 }}
              className="font-display font-semibold text-[clamp(2rem,4.6vw,4rem)] leading-[1.0] tracking-[-0.03em] text-[#F4F4F5]"
            >
              Seu próximo sistema
              <br />
              começa sem ruído.
            </motion.h2>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={OBZA_VIEWPORT}
              transition={{ ...SECTION_TRANSITION, delay: 0.08 }}
              className="text-[17px] leading-[1.45] text-[#8A8F98] max-w-[52ch]"
            >
              Converse diretamente com o estúdio para desenhar o escopo, o prazo
              e a solução ideal para a sua operação.
            </motion.p>
          </div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={OBZA_VIEWPORT}
            transition={{ ...SECTION_TRANSITION, delay: 0.16 }}
            className="flex flex-wrap items-center gap-3"
          >
            <motion.a
              href={CONTACT_LINKS.whatsapp}
              target="_blank"
              rel="noopener noreferrer"
              whileTap={{ scale: 0.98 }}
              transition={{ duration: 0.2, ease: OBZA_EASE }}
              className="group relative overflow-hidden inline-flex items-center justify-center bg-white border border-white px-6 py-3.5 text-sm font-medium text-[#08090A] active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-r from-[#08090A] via-[#15181C] to-[#08090A] -translate-x-full md:group-hover:translate-x-0 transition-transform duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)]"
              />
              <span className="relative z-10 transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-white">
                Iniciar projeto
              </span>
            </motion.a>
          </motion.div>
        </div>

        {/* Links rápidos à esquerda, seta ↑ voltar ao topo à direita */}
        <div className="flex items-start justify-between gap-6">
          <nav aria-label="Links do rodapé">
            <ul className="flex flex-col sm:flex-row sm:flex-wrap gap-3 sm:gap-7">
              {NAV_ITEMS.map((item) => (
                <li key={item.href}>
                  <a
                    href={item.href}
                    className="obza-link-underline text-sm text-[#8A8F98] hover:text-[#F4F4F5] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          <motion.a
            href="#top"
            aria-label="Voltar ao topo"
            whileTap={{ scale: 0.98 }}
            transition={{ duration: 0.2, ease: OBZA_EASE }}
            className="group shrink-0 h-11 w-11 flex items-center justify-center bg-[#181A1E] text-[#F4F4F5] hover:bg-[#FFFFFF] hover:text-[#08090A] transition-tactile text-base font-medium focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
          >
            <span className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5">
              ↑
            </span>
          </motion.a>
        </div>

        {/* Contato direto acima do wordmark gigante */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-sm text-[#8A8F98]">
          <div className="flex flex-wrap items-center gap-5">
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
              className="obza-link-underline text-[#F4F4F5] hover:text-[#FFFFFF] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              Instagram
            </a>
            <a
              href={CONTACT_LINKS.email}
              className="obza-link-underline text-[#F4F4F5] hover:text-[#FFFFFF] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              {CONTACT_LINKS.emailDisplay}
            </a>
          </div>

          <p className="text-xs text-[#8A8F98] tabular-nums">
            © 2026 Obza · Software sob medida
          </p>
        </div>
      </div>

      {/* Wordmark gigante OBZA de ponta a ponta */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={OBZA_VIEWPORT}
        transition={SECTION_TRANSITION}
        className="mt-8 sm:mt-12 px-2 sm:px-4 lg:px-6"
      >
        <Wordmark as="p" />
      </motion.div>
    </footer>
  );
}

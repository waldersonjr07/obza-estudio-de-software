"use client";

import { useRef, useState } from "react";
import {
  AnimatePresence,
  motion,
  useMotionValueEvent,
  useReducedMotion,
  useScroll,
  useSpring,
  useTransform,
} from "motion/react";
import { ENGINEERING_PILLARS } from "@/lib/constants";
import {
  OBZA_EASE,
  OBZA_VIEWPORT,
  SECTION_TRANSITION,
  UI_TRANSITION,
} from "@/lib/motion";

interface SpecialtyItem {
  id: string;
  code: string;
  title: string;
  summary: string;
  fragmentHeader: string;
  fragmentTag: string;
  rows: { label: string; value: string; highlight?: boolean }[];
}

const SPECIALTIES: SpecialtyItem[] = [
  {
    id: "erps-gestao",
    code: "01",
    title: "ERPs e gestão",
    summary:
      "Substitua planilhas espalhadas e anotações em papel por um sistema único feito sob medida para acompanhar pedidos, caixa, estoque e a rotina real da sua empresa.",
    fragmentHeader: "Gestão Operacional",
    fragmentTag: "Tudo em um só lugar",
    rows: [
      {
        label: "Para que serve",
        value: "Organizar vendas, serviços e financeiro sem retrabalho",
      },
      {
        label: "Onde ajuda no dia a dia",
        value: "Histórico completo de clientes e estoque atualizado na hora",
      },
      {
        label: "Resultado prático",
        value: "Visão clara do lucro e controle total da operação",
        highlight: true,
      },
    ],
  },
  {
    id: "sistemas-web",
    code: "02",
    title: "Sistemas web sob medida",
    summary:
      "Criamos ferramentas exclusivas que rodam direto no celular ou computador para resolver um processo específico do seu negócio, sem precisar instalar nada.",
    fragmentHeader: "Ferramentas Online",
    fragmentTag: "Acesso pelo navegador",
    rows: [
      {
        label: "Para que serve",
        value:
          "Digitalizar agendamentos, pedidos, cadastros ou áreas de clientes",
      },
      {
        label: "Onde ajuda no dia a dia",
        value: "Elimina processos manuais lentos e reduz erros da equipe",
      },
      {
        label: "Resultado prático",
        value: "Experiência profissional e rápida para quem compra de você",
        highlight: true,
      },
    ],
  },
  {
    id: "landing-pages",
    code: "03",
    title: "Landing pages",
    summary:
      "Páginas rápidas e diretas ao ponto, pensadas para apresentar o seu serviço com clareza, passar confiança imediata e transformar visitantes em contatos no seu WhatsApp.",
    fragmentHeader: "Presença Digital",
    fragmentTag: "Foco em conversão",
    rows: [
      {
        label: "Para que serve",
        value:
          "Apresentar sua empresa ou produto de forma clara e profissional",
      },
      {
        label: "Onde ajuda no dia a dia",
        value:
          "Filtra curiosos e já entrega o cliente pronto para pedir orçamento",
      },
      {
        label: "Resultado prático",
        value: "Carregamento instantâneo no celular e mais pedidos de contato",
        highlight: true,
      },
    ],
  },
  {
    id: "automacoes-ia",
    code: "04",
    title: "Automações e IA",
    summary:
      "Colocamos seu WhatsApp e suas ferramentas para trabalharem sozinhos: o sistema responde clientes na hora, tira dúvidas frequentes e agenda horários sem você precisar ficar no celular.",
    fragmentHeader: "Atendimento e Rotina",
    fragmentTag: "Rodando 24 horas",
    rows: [
      {
        label: "Para que serve",
        value:
          "Responder clientes em segundos, inclusive fora do horário comercial",
      },
      {
        label: "Onde ajuda no dia a dia",
        value:
          "Envia lembretes, confirma horários e registra contatos automaticamente",
      },
      {
        label: "Resultado prático",
        value:
          "Menos tempo perdido respondendo a mesma coisa e zero cliente sem resposta",
        highlight: true,
      },
    ],
  },
];

interface PillarSpotlightCardProps {
  code: string;
  title: string;
  description: string;
  index: number;
  prefersReducedMotion: boolean;
}

/**
 * Card com efeito Spotlight sutil orientado ao cursor via variaveis CSS
 * (zero re-renders no mousemove para manter 60 FPS constantes no desktop).
 */
function PillarSpotlightCard({
  code,
  title,
  description,
  index,
  prefersReducedMotion,
}: PillarSpotlightCardProps) {
  const cardRef = useRef<HTMLElement | null>(null);

  function handleMouseMove(event: React.MouseEvent<HTMLElement>) {
    if (prefersReducedMotion) return;
    const el = cardRef.current;
    if (!el) return;

    const rect = el.getBoundingClientRect();
    el.style.setProperty("--spot-x", `${event.clientX - rect.left}px`);
    el.style.setProperty("--spot-y", `${event.clientY - rect.top}px`);
  }

  return (
    <motion.article
      ref={cardRef}
      onMouseMove={handleMouseMove}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 22 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={OBZA_VIEWPORT}
      transition={{
        duration: 0.52,
        delay: prefersReducedMotion ? 0 : index * 0.09,
        ease: OBZA_EASE,
      }}
      className="group relative p-[1px] bg-white/[0.06] overflow-hidden"
    >
      {/* Brilho sutil seguindo o cursor na borda do card (desktop) */}
      {!prefersReducedMotion ? (
        <div
          aria-hidden="true"
          style={{
            background:
              "radial-gradient(240px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 255, 255, 0.34), rgba(255, 255, 255, 0.06) 52%, transparent 80%)",
          }}
          className="pointer-events-none hidden md:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
        />
      ) : null}

      <div className="relative h-full bg-[#0F1012] p-4 sm:p-6 flex flex-col justify-between gap-5 sm:gap-7 overflow-hidden">
        {/* Luz difusa interna acompanhando o ponteiro */}
        {!prefersReducedMotion ? (
          <div
            aria-hidden="true"
            style={{
              background:
                "radial-gradient(280px circle at var(--spot-x, 50%) var(--spot-y, 50%), rgba(255, 255, 255, 0.065), transparent 72%)",
            }}
            className="pointer-events-none hidden md:block absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
          />
        ) : null}

        <div className="relative z-10 flex items-center justify-between gap-2">
          <span className="text-xs tabular-nums text-[#8A8F98] group-hover:text-[#F4F4F5] transition-tactile">
            {code}
          </span>
          <span
            aria-hidden="true"
            className="h-1.5 w-1.5 bg-white/[0.14] group-hover:bg-white/70 transition-tactile"
          />
        </div>

        <div className="relative z-10 flex flex-col gap-1.5 sm:gap-2">
          <h3 className="font-display text-lg sm:text-xl font-semibold leading-[1.12] tracking-[-0.02em] text-[#F4F4F5] tabular-nums">
            {title}
          </h3>
          <p className="text-xs sm:text-sm leading-[1.48] text-[#8A8F98]">
            {description}
          </p>
        </div>
      </div>
    </motion.article>
  );
}

interface ObzaArchitecturalMarkProps {
  sectionRef: React.RefObject<HTMLElement | null>;
  prefersReducedMotion: boolean;
}

/**
 * Simbolo arquitetural da Obza conectado ao bloco editorial "Da sua ideia ao deploy.":
 * desenha os dois triangulos geometricos ao entrar na tela e responde com paralaxe
 * suave no scroll em 60 FPS (totalmente estatico se prefers-reduced-motion).
 */
function ObzaArchitecturalMark({
  sectionRef,
  prefersReducedMotion,
}: ObzaArchitecturalMarkProps) {
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const smoothScroll = useSpring(scrollYProgress, {
    stiffness: 85,
    damping: 26,
    mass: 0.35,
  });

  const upperY = useTransform(smoothScroll, [0, 1], [16, -16]);
  const upperX = useTransform(smoothScroll, [0, 1], [-5, 5]);
  const lowerY = useTransform(smoothScroll, [0, 1], [-12, 16]);
  const lowerX = useTransform(smoothScroll, [0, 1], [5, -5]);

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none select-none absolute -top-6 -right-4 sm:top-0 sm:right-0 lg:-top-4 lg:-right-2 w-44 sm:w-56 lg:w-64 opacity-[0.04]"
    >
      <svg
        xmlns="http://www.w3.org/2000/svg"
        viewBox="0 0 540 754"
        fill="none"
        className="w-full h-auto overflow-visible"
      >
        {/* Metade superior esquerda do simbolo Obza */}
        <motion.g
          style={
            prefersReducedMotion
              ? undefined
              : { y: upperY, x: upperX }
          }
          className="will-change-transform"
        >
          <motion.path
            d="M481 0L0 216L62 664Z"
            fill="rgba(255, 255, 255, 0.35)"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={OBZA_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.45, ease: OBZA_EASE }}
          />
          <motion.path
            d="M481 0L0 216L62 664Z"
            stroke="rgba(255, 255, 255, 0.9)"
            strokeWidth="2.5"
            strokeLinejoin="miter"
            initial={
              prefersReducedMotion
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0.2 }
            }
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={OBZA_VIEWPORT}
            transition={{ duration: 1.05, ease: OBZA_EASE }}
          />
        </motion.g>

        {/* Metade inferior direita do simbolo Obza */}
        <motion.g
          style={
            prefersReducedMotion
              ? undefined
              : { y: lowerY, x: lowerX }
          }
          className="will-change-transform"
        >
          <motion.path
            d="M478 101L540 523L64 754Z"
            fill="rgba(255, 255, 255, 0.45)"
            initial={prefersReducedMotion ? { opacity: 1 } : { opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={OBZA_VIEWPORT}
            transition={{ duration: 0.7, delay: 0.6, ease: OBZA_EASE }}
          />
          <motion.path
            d="M478 101L540 523L64 754Z"
            stroke="rgba(255, 255, 255, 0.8)"
            strokeWidth="2.5"
            strokeLinejoin="miter"
            initial={
              prefersReducedMotion
                ? { pathLength: 1, opacity: 1 }
                : { pathLength: 0, opacity: 0.2 }
            }
            whileInView={{ pathLength: 1, opacity: 1 }}
            viewport={OBZA_VIEWPORT}
            transition={{ duration: 1.05, delay: 0.18, ease: OBZA_EASE }}
          />
        </motion.g>
      </svg>
    </div>
  );
}

export function EngineeringSection() {
  const engineeringRef = useRef<HTMLElement>(null);
  const trackRef = useRef<HTMLDivElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [activeIndex, setActiveIndex] = useState(0);

  const { scrollYProgress } = useScroll({
    target: trackRef,
    offset: ["start start", "end end"],
  });

  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    let nextIndex = 0;
    if (latest >= 0.75) {
      nextIndex = 3;
    } else if (latest >= 0.5) {
      nextIndex = 2;
    } else if (latest >= 0.25) {
      nextIndex = 1;
    }

    setActiveIndex((prev) => (prev === nextIndex ? prev : nextIndex));
  });

  function handleSelectSpecialty(index: number) {
    setActiveIndex(index);

    if (typeof window === "undefined" || !trackRef.current) return;

    const rect = trackRef.current.getBoundingClientRect();
    const trackTop = window.scrollY + rect.top;
    const scrollableDistance =
      trackRef.current.offsetHeight - window.innerHeight;

    if (scrollableDistance > 0) {
      const targetProgress = (index + 0.5) / SPECIALTIES.length;
      const targetY = trackTop + scrollableDistance * targetProgress;

      window.scrollTo({
        top: targetY,
        behavior: prefersReducedMotion ? "auto" : "smooth",
      });
    }
  }

  const activeSpecialty = SPECIALTIES[activeIndex] ?? SPECIALTIES[0];

  return (
    <div className="bg-[#08090A]">
      {/* Bloco 3: Como Trabalhamos + Manifesto integrado com Spotlight e marca arquitetural Obza */}
      <section
        id="engenharia"
        ref={engineeringRef}
        className="relative py-24 sm:py-32 lg:py-40 overflow-x-clip"
      >
        <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-16 items-center">
            {/* Coluna esquerda: 4 cards com Spotlight interativo e entrada escalonada */}
            <div className="order-2 lg:order-1 lg:col-span-6 grid grid-cols-1 sm:grid-cols-2 gap-3 sm:gap-4">
              {ENGINEERING_PILLARS.map((pillar, index) => (
                <PillarSpotlightCard
                  key={pillar.code}
                  code={pillar.code}
                  title={pillar.title}
                  description={pillar.description}
                  index={index}
                  prefersReducedMotion={prefersReducedMotion}
                />
              ))}
            </div>

            {/* Coluna direita: Bloco editorial "Da sua ideia ao deploy." + Manifesto + Simbolo Obza */}
            <div className="order-1 lg:order-2 lg:col-span-6 relative flex flex-col gap-6 sm:gap-7">
              <ObzaArchitecturalMark
                sectionRef={engineeringRef}
                prefersReducedMotion={prefersReducedMotion}
              />

              <motion.span
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={OBZA_VIEWPORT}
                transition={{ ...SECTION_TRANSITION, delay: 0 }}
                className="relative z-10 text-xs uppercase tracking-[0.16em] text-[#8A8F98]"
              >
                Como trabalhamos
              </motion.span>

              <motion.h2
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={OBZA_VIEWPORT}
                transition={{ ...SECTION_TRANSITION, delay: 0.06 }}
                className="relative z-10 font-display font-semibold text-[clamp(2rem,3.6vw,3.15rem)] leading-[1.02] tracking-[-0.03em] text-[#F4F4F5]"
              >
                Da sua ideia
                <br />
                ao deploy.
              </motion.h2>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={OBZA_VIEWPORT}
                transition={{ ...SECTION_TRANSITION, delay: 0.14 }}
                className="relative z-10 text-[16px] sm:text-[17px] leading-[1.5] text-[#8A8F98] max-w-[56ch]"
              >
                A Obza existe para eliminar a distância entre quem decide o
                produto e quem constrói a tecnologia. Sem vendedores prometendo
                o que o sistema não entrega e sem burocracia atrasando cada
                ajuste.
              </motion.p>

              <motion.p
                initial={prefersReducedMotion ? false : { opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={OBZA_VIEWPORT}
                transition={{ ...SECTION_TRANSITION, delay: 0.22 }}
                className="relative z-10 text-[16px] sm:text-[17px] leading-[1.5] text-[#8A8F98] max-w-[56ch]"
              >
                Cada projeto começa entendendo como a sua empresa realmente
                funciona: onde o atendimento trava, quais processos consomem
                tempo manual e o que precisa rodar liso todos os dias sem dor de
                cabeça.
              </motion.p>
            </div>
          </div>
        </div>
      </section>

      {/* Bloco 4: O que construímos (Scroll Lock Pin em Mobile 320vh e Desktop 380vh) */}
      <section
        id="especialidades"
        ref={trackRef}
        className="relative h-[320vh] lg:h-[380vh]"
      >
        <div className="sticky top-0 h-[100dvh] flex flex-col justify-center overflow-hidden pt-20 pb-6 lg:py-0">
          <div className="mx-auto w-full max-w-[1440px] px-4 sm:px-6 lg:px-10">
            {/* Cabeçalho compacto no topo apenas no mobile (< lg) */}
            <div className="flex lg:hidden items-baseline justify-between gap-4 mb-3.5 sm:mb-5">
              <h2 className="font-display font-semibold text-2xl sm:text-[1.75rem] leading-[1.05] tracking-[-0.02em] text-[#F4F4F5]">
                O que construímos.
              </h2>
              <span className="text-xs tabular-nums text-[#8A8F98]">
                0{activeIndex + 1} / 0{SPECIALTIES.length}
              </span>
            </div>

            <div className="grid grid-cols-1 lg:grid-cols-12 gap-4 sm:gap-6 lg:gap-16 items-center">
              {/* Painel estruturado à direita (meio no mobile) com linguagem clara de negócio */}
              <div className="order-1 lg:order-2 lg:col-span-6 w-full">
                <div className="bg-[#0F1012]/60 p-4 sm:p-6 lg:p-8 overflow-clip">
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={activeSpecialty.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={UI_TRANSITION}
                      className="flex flex-col gap-3.5 sm:gap-5 lg:gap-6"
                    >
                      <div className="flex flex-wrap items-baseline justify-between gap-2 pb-3 sm:pb-4 border-b border-white/5">
                        <span className="font-display text-base sm:text-lg lg:text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                          {activeSpecialty.fragmentHeader}
                        </span>
                        <span className="text-[11px] sm:text-xs text-[#8A8F98]">
                          {activeSpecialty.fragmentTag}
                        </span>
                      </div>

                      <p className="text-[13px] sm:text-sm lg:text-[15px] leading-[1.52] text-[#8A8F98] max-w-[56ch]">
                        {activeSpecialty.summary}
                      </p>

                      <div className="flex flex-col border-t border-white/5">
                        {activeSpecialty.rows.map((row) => (
                          <div
                            key={row.label}
                            className="border-b border-white/5 py-2.5 sm:py-3.5 lg:py-4 flex flex-col sm:flex-row sm:items-baseline justify-between gap-1 sm:gap-6"
                          >
                            <span className="text-[11px] sm:text-xs font-medium text-[#8A8F98]/85 shrink-0">
                              {row.label}
                            </span>
                            <span className="inline-flex items-baseline gap-2 text-xs sm:text-sm text-[#F4F4F5] sm:text-right leading-[1.42]">
                              {row.highlight ? (
                                <span
                                  className="h-1.5 w-1.5 shrink-0 self-center rounded-full bg-[#22C55E]"
                                  aria-hidden="true"
                                />
                              ) : null}
                              <span
                                className={
                                  row.highlight ? "font-medium" : "font-normal"
                                }
                              >
                                {row.value}
                              </span>
                            </span>
                          </div>
                        ))}
                      </div>
                    </motion.div>
                  </AnimatePresence>
                </div>
              </div>

              {/* Lista numerada 01 a 04 na esquerda (base no mobile) */}
              <div className="order-2 lg:order-1 lg:col-span-6 flex flex-col lg:gap-6">
                <div className="hidden lg:flex items-baseline justify-between gap-4">
                  <h2 className="font-display font-semibold text-[clamp(1.75rem,3vw,2.5rem)] leading-[1.05] tracking-[-0.02em] text-[#F4F4F5]">
                    O que construímos.
                  </h2>
                  <span className="text-xs tabular-nums text-[#8A8F98]">
                    0{activeIndex + 1} / 0{SPECIALTIES.length}
                  </span>
                </div>

                <div className="flex items-stretch gap-5">
                  {/* Barra discreta de progresso vertical no desktop */}
                  <div
                    aria-hidden="true"
                    className="hidden lg:block relative w-[2px] shrink-0 bg-[#181A1E] my-2"
                  >
                    <motion.div
                      style={{ scaleY: scrollYProgress }}
                      className="w-full h-full bg-[#F4F4F5] origin-top will-change-transform"
                    />
                  </div>

                  <div
                    role="tablist"
                    aria-label="Especialidades da Obza"
                    className="flex flex-col gap-1 sm:gap-1.5 lg:gap-2 w-full"
                  >
                    {SPECIALTIES.map((item, index) => {
                      const isActive = index === activeIndex;

                      return (
                        <button
                          key={item.id}
                          type="button"
                          role="tab"
                          aria-selected={isActive}
                          onClick={() => handleSelectSpecialty(index)}
                          className="group relative w-full text-left py-1.5 sm:py-2 lg:py-2.5 pl-4 lg:pl-0 flex items-baseline gap-3.5 lg:gap-4 active:scale-[0.99] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
                        >
                          {/* Indicador vertical fluido no mobile acompanhando o item ativo */}
                          <span
                            aria-hidden="true"
                            className="lg:hidden absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#181A1E]"
                          />
                          {isActive ? (
                            <motion.span
                              layoutId="mobile-specialty-indicator"
                              transition={{ duration: 0.35, ease: OBZA_EASE }}
                              aria-hidden="true"
                              className="lg:hidden absolute left-0 top-1.5 bottom-1.5 w-[2px] bg-[#F4F4F5]"
                            />
                          ) : null}

                          <span
                            className={`text-xs sm:text-sm tabular-nums transition-measured ${
                              isActive
                                ? "text-[#F4F4F5]"
                                : "text-[#2A2D34] group-hover:text-[#8A8F98]"
                            }`}
                          >
                            {item.code}
                          </span>
                          <span
                            className={`font-display text-lg sm:text-xl lg:text-[clamp(1.35rem,2.6vw,2rem)] font-semibold leading-[1.1] tracking-[-0.02em] transition-measured ${
                              isActive
                                ? "text-[#F4F4F5] opacity-100"
                                : "text-[#2A2D34] opacity-80 group-hover:text-[#8A8F98]"
                            }`}
                          >
                            {item.title}
                          </span>
                        </button>
                      );
                    })}
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}

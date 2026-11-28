"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  PORTFOLIO_CATALOG,
  type LightboxItem,
} from "@/data/portfolio";
import { CONTACT_LINKS } from "@/lib/constants";
import { OBZA_EASE, OBZA_VIEWPORT, SECTION_TRANSITION } from "@/lib/motion";
import { SmartVideo } from "./portfolio/SmartVideo";
import {
  DesktopBrowserMockup,
  DocumentFrame,
  SmartphoneMockup,
} from "./portfolio/DeviceMockups";
import { PortfolioLightbox } from "./portfolio/PortfolioLightbox";

type CaseSlug = "planeta-motores" | "eros-kaye" | "obza-eventos";
type PlanetaTab = "desktop" | "mobile";
type ErosTab = "site" | "anamnese" | "ficha";
type ErosSiteMobileView = "desktop" | "mobile";
type EventosMobileTab = "convite" | "portaria";

const CASE_ORDER: readonly {
  id: CaseSlug;
  index: string;
  shortLabel: string;
  category: string;
}[] = [
  {
    id: "planeta-motores",
    index: "01",
    shortLabel: "Planeta Motores",
    category: "ERP & Gestão",
  },
  {
    id: "eros-kaye",
    index: "02",
    shortLabel: "Eros Kaye",
    category: "LP & Triagem",
  },
  {
    id: "obza-eventos",
    index: "03",
    shortLabel: "Obza Eventos",
    category: "Eventos & Portaria",
  },
] as const;

const DRAG_ACTIVATE_PX = 10;
const SWIPE_THRESHOLD_PX = 55;

interface CaseMetaProps {
  index: string;
  category: string;
  title: string;
  subtitle: string;
  description: string;
  highlights: readonly [string, string, string];
}

function CaseEditorialMeta({
  index,
  category,
  title,
  subtitle,
  description,
  highlights,
}: CaseMetaProps) {
  return (
    <div className="flex flex-col gap-5">
      <div className="flex flex-col gap-2.5">
        <p className="text-xs uppercase tracking-[0.14em] text-[#8A8F98] tabular-nums">
          {index} · {category}
        </p>
        <h3 className="font-display font-semibold text-[clamp(1.7rem,2.7vw,2.35rem)] leading-[1.06] tracking-[-0.025em] text-[#F4F4F5]">
          {title}
        </h3>
        <p className="text-[15px] sm:text-base font-medium leading-[1.35] text-[#D4D6DC]">
          {subtitle}
        </p>
      </div>

      <p className="text-[15px] sm:text-[16px] leading-[1.55] text-[#8A8F98]">
        {description}
      </p>

      <ul className="flex flex-col gap-2.5 pt-2 border-t border-white/[0.07]">
        {highlights.map((item) => (
          <li
            key={item}
            className="flex items-start gap-3 text-sm leading-[1.45] text-[#C4C7CE]"
          >
            <span
              aria-hidden="true"
              className="mt-[7px] h-1.5 w-1.5 shrink-0 bg-white/45"
            />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </div>
  );
}

interface SegmentedTabsProps<T extends string> {
  groupId: string;
  ariaLabel: string;
  tabs: readonly { id: T; label: string }[];
  activeTab: T;
  onChange: (next: T) => void;
}

function SegmentedTabs<T extends string>({
  groupId,
  ariaLabel,
  tabs,
  activeTab,
  onChange,
}: SegmentedTabsProps<T>) {
  return (
    <div
      role="tablist"
      aria-label={ariaLabel}
      data-no-carousel-swipe="true"
      className="inline-flex flex-wrap items-center gap-1 bg-[#111214] p-1 border border-white/[0.07]"
    >
      {tabs.map((tab) => {
        const isActive = tab.id === activeTab;
        return (
          <button
            key={tab.id}
            type="button"
            role="tab"
            aria-selected={isActive}
            onClick={() => onChange(tab.id)}
            className={`relative px-3.5 py-2 text-xs sm:text-[13px] font-medium transition-tactile cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
              isActive
                ? "text-[#08090A]"
                : "text-[#8A8F98] hover:text-[#F4F4F5]"
            }`}
          >
            {isActive ? (
              <motion.span
                layoutId={`portfolio-tab-${groupId}`}
                transition={{ duration: 0.26, ease: OBZA_EASE }}
                className="absolute inset-0 bg-[#FFFFFF]"
              />
            ) : null}
            <span className="relative z-10">{tab.label}</span>
          </button>
        );
      })}
    </div>
  );
}

export function PortfolioSection() {
  const { planetaMotores, erosKaye, obzaEventos } = PORTFOLIO_CATALOG;
  const prefersReducedMotion = useReducedMotion() ?? false;
  const totalSlides = CASE_ORDER.length;

  const [activeSlide, setActiveSlide] = useState(0);
  const [direction, setDirection] = useState<1 | -1>(1);
  const [sectionInView, setSectionInView] = useState(false);
  const [isPointerDown, setIsPointerDown] = useState(false);
  const [isDragging, setIsDragging] = useState(false);
  const [dragOffsetX, setDragOffsetX] = useState(0);

  // Estados internos independentes de cada case (preservados ao navegar pelo carrossel)
  const [planetaTab, setPlanetaTab] = useState<PlanetaTab>("desktop");
  const [erosTab, setErosTab] = useState<ErosTab>("site");
  const [erosSiteMobileView, setErosSiteMobileView] =
    useState<ErosSiteMobileView>("desktop");
  const [eventosMobileTab, setEventosMobileTab] =
    useState<EventosMobileTab>("convite");
  const [lightboxItem, setLightboxItem] = useState<LightboxItem | null>(null);

  const sectionRef = useRef<HTMLElement | null>(null);
  const suppressNextClickRef = useRef(false);
  const suppressClickTimerRef = useRef<number | null>(null);
  const dragRef = useRef({
    active: false,
    startX: 0,
    startY: 0,
    deltaX: 0,
    pointerId: -1,
    isHorizontalDrag: false,
    captured: false,
  });

  useEffect(() => {
    return () => {
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
    };
  }, []);

  const goNext = useCallback(() => {
    setDirection(1);
    setActiveSlide((prev) => (prev + 1) % totalSlides);
  }, [totalSlides]);

  const goPrev = useCallback(() => {
    setDirection(-1);
    setActiveSlide((prev) => (prev - 1 + totalSlides) % totalSlides);
  }, [totalSlides]);

  const goToSlide = useCallback(
    (targetIndex: number) => {
      if (targetIndex === activeSlide) return;
      const forwardDist = (targetIndex - activeSlide + totalSlides) % totalSlides;
      const backwardDist = (activeSlide - targetIndex + totalSlides) % totalSlides;
      setDirection(forwardDist <= backwardDist ? 1 : -1);
      setActiveSlide(targetIndex);
    },
    [activeSlide, totalSlides]
  );

  // Observa visibilidade da secao para ativar setas do teclado e controle de video
  useEffect(() => {
    const el = sectionRef.current;
    if (!el || typeof IntersectionObserver === "undefined") {
      setSectionInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setSectionInView(entry.isIntersecting);
      },
      { threshold: 0.25 }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  // Navegacao via setas do teclado (← / →) no desktop quando o portfolio esta visivel
  useEffect(() => {
    if (!sectionInView || lightboxItem) return;

    function handleKeyDown(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (
        target &&
        (target.tagName === "INPUT" ||
          target.tagName === "TEXTAREA" ||
          target.tagName === "SELECT" ||
          target.isContentEditable)
      ) {
        return;
      }

      if (event.key === "ArrowRight") {
        event.preventDefault();
        goNext();
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        goPrev();
      }
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [sectionInView, lightboxItem, goNext, goPrev]);

  // Click & drag com mouse no desktop + swipe no mobile sem conflitar com botoes, abas ou scroll vertical
  function handleStagePointerDown(event: React.PointerEvent<HTMLDivElement>) {
    if (event.pointerType === "mouse" && event.button !== 0) return;

    const target = event.target as HTMLElement | null;
    if (
      target?.closest(
        'button:not([data-expand-surface="true"]), a, [role="tab"], [data-no-carousel-swipe="true"]'
      )
    ) {
      return;
    }

    dragRef.current = {
      active: true,
      startX: event.clientX,
      startY: event.clientY,
      deltaX: 0,
      pointerId: event.pointerId,
      isHorizontalDrag: false,
      captured: false,
    };
    setIsPointerDown(true);
  }

  function handleStagePointerMove(event: React.PointerEvent<HTMLDivElement>) {
    if (
      !dragRef.current.active ||
      dragRef.current.pointerId !== event.pointerId
    ) {
      return;
    }

    const dx = event.clientX - dragRef.current.startX;
    const dy = event.clientY - dragRef.current.startY;

    if (!dragRef.current.isHorizontalDrag) {
      // Se o movimento for predominantemente vertical, libera o scroll nativo da pagina
      if (Math.abs(dy) >= DRAG_ACTIVATE_PX && Math.abs(dy) > Math.abs(dx) * 1.15) {
        dragRef.current.active = false;
        setIsPointerDown(false);
        return;
      }

      // Acima de 10px na horizontal, inicia o arraste efetivo do carrossel
      if (Math.abs(dx) >= DRAG_ACTIVATE_PX && Math.abs(dx) > Math.abs(dy)) {
        dragRef.current.isHorizontalDrag = true;
        setIsDragging(true);
        try {
          event.currentTarget.setPointerCapture(event.pointerId);
          dragRef.current.captured = true;
        } catch {
          // Alguns dispositivos touch podem recusar captura; fallback seguro
        }
      } else {
        return;
      }
    }

    dragRef.current.deltaX = dx;
    const dampedOffset = Math.max(-110, Math.min(110, dx * 0.38));
    setDragOffsetX(prefersReducedMotion ? 0 : dampedOffset);
  }

  function finishStageDrag(event: React.PointerEvent<HTMLDivElement>) {
    if (
      !dragRef.current.active ||
      dragRef.current.pointerId !== event.pointerId
    ) {
      return;
    }

    const { isHorizontalDrag, deltaX, captured, pointerId } = dragRef.current;

    if (captured) {
      try {
        event.currentTarget.releasePointerCapture(pointerId);
      } catch {
        // Ignora se o ponteiro ja foi liberado pelo navegador
      }
    }

    dragRef.current.active = false;
    dragRef.current.isHorizontalDrag = false;
    dragRef.current.captured = false;
    setIsPointerDown(false);
    setIsDragging(false);
    setDragOffsetX(0);

    if (isHorizontalDrag) {
      suppressNextClickRef.current = true;
      if (suppressClickTimerRef.current !== null) {
        window.clearTimeout(suppressClickTimerRef.current);
      }
      suppressClickTimerRef.current = window.setTimeout(() => {
        suppressNextClickRef.current = false;
      }, 120);

      if (deltaX <= -SWIPE_THRESHOLD_PX) {
        goNext();
      } else if (deltaX >= SWIPE_THRESHOLD_PX) {
        goPrev();
      }
    }
  }

  function handleStageClickCapture(event: React.MouseEvent<HTMLDivElement>) {
    if (suppressNextClickRef.current) {
      event.preventDefault();
      event.stopPropagation();
      suppressNextClickRef.current = false;
    }
  }

  const currentCaseMeta = CASE_ORDER[activeSlide] ?? CASE_ORDER[0];
  const slideOffset = prefersReducedMotion ? 0 : 28;

  return (
    <section
      id="portfolio"
      ref={sectionRef}
      className="bg-[#08090A] pt-24 sm:pt-32 lg:pt-36 pb-14 sm:pb-20 lg:pb-24"
    >
      <div className="mx-auto max-w-[1440px] px-4 sm:px-6 lg:px-10">
        {/* Cabecalho editorial da secao */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={OBZA_VIEWPORT}
          transition={SECTION_TRANSITION}
          className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10 sm:mb-14"
        >
          <div className="flex flex-col gap-3">
            <span className="text-xs uppercase tracking-[0.16em] text-[#8A8F98]">
              Portfólio
            </span>
            <h2 className="font-display font-semibold text-[clamp(2rem,4vw,3.35rem)] leading-[1.02] tracking-[-0.03em] text-[#F4F4F5]">
              Conheça nossos projetos
            </h2>
          </div>

          <p className="text-[16px] sm:text-[17px] leading-[1.45] text-[#8A8F98] max-w-[46ch]">
            Cada projeto abaixo foi desenhado e desenvolvido do zero pela Obza.
            Alterne entre as visões ou clique em qualquer tela para ampliar.
          </p>
        </motion.div>

        {/* Barra de navegacao do Carrossel Infinito: indicadores clicaveis + setas Anterior/Proximo */}
        <div className="border-t border-b border-white/[0.08] py-4 mb-10 sm:mb-12 flex flex-col md:flex-row md:items-center justify-between gap-4">
          <div
            role="tablist"
            aria-label="Selecionar projeto do portfólio"
            className="flex items-center gap-1.5 sm:gap-2 overflow-x-auto no-scrollbar pb-0.5 md:pb-0"
          >
            {CASE_ORDER.map((item, idx) => {
              const isActive = idx === activeSlide;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => goToSlide(idx)}
                  className={`relative shrink-0 inline-flex items-center gap-2.5 px-3.5 sm:px-4 py-2.5 text-xs sm:text-sm font-medium transition-tactile cursor-pointer active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
                    isActive
                      ? "text-[#08090A]"
                      : "text-[#8A8F98] hover:text-[#F4F4F5] bg-[#111214]/70 hover:bg-[#181A1E]"
                  }`}
                >
                  {isActive ? (
                    <motion.span
                      layoutId="portfolio-active-case-pill"
                      transition={{ duration: 0.3, ease: OBZA_EASE }}
                      className="absolute inset-0 bg-[#FFFFFF]"
                    />
                  ) : null}
                  <span
                    className={`relative z-10 text-[11px] tabular-nums ${
                      isActive ? "text-[#08090A]/65" : "text-[#8A8F98]/70"
                    }`}
                  >
                    {item.index}
                  </span>
                  <span className="relative z-10 whitespace-nowrap">
                    {item.shortLabel}
                  </span>
                </button>
              );
            })}
          </div>

          <div className="flex items-center justify-between md:justify-end gap-4 shrink-0">
            <span className="text-xs text-[#8A8F98] tabular-nums">
              {currentCaseMeta.index} / 0{totalSlides}
              <span className="hidden xl:inline text-[#8A8F98]/60">
                {" "}
                · Use ← → para navegar
              </span>
            </span>

            <div className="flex items-center gap-1.5">
              <motion.button
                type="button"
                onClick={goPrev}
                aria-label="Projeto anterior"
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2, ease: OBZA_EASE }}
                className="group h-11 w-11 flex items-center justify-center bg-[#111214] border border-white/[0.08] text-[#F4F4F5] hover:bg-[#FFFFFF] hover:text-[#08090A] hover:border-white transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-x-0.5"
                >
                  ←
                </span>
              </motion.button>
              <motion.button
                type="button"
                onClick={goNext}
                aria-label="Próximo projeto"
                whileTap={{ scale: 0.96 }}
                transition={{ duration: 0.2, ease: OBZA_EASE }}
                className="group h-11 w-11 flex items-center justify-center bg-[#111214] border border-white/[0.08] text-[#F4F4F5] hover:bg-[#FFFFFF] hover:text-[#08090A] hover:border-white transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-0.5"
                >
                  →
                </span>
              </motion.button>
            </div>
          </div>
        </div>

        {/* Palco do Carrossel Infinito: click & drag no desktop + swipe no mobile */}
        <div
          onPointerDown={handleStagePointerDown}
          onPointerMove={handleStagePointerMove}
          onPointerUp={finishStageDrag}
          onPointerCancel={finishStageDrag}
          onClickCapture={handleStageClickCapture}
          onDragStart={(event) => event.preventDefault()}
          className={`relative touch-pan-y lg:min-h-[560px] flex items-center ${
            isDragging
              ? "cursor-grabbing select-none"
              : isPointerDown
                ? "cursor-grab select-none"
                : "cursor-grab"
          }`}
        >
          <motion.div
            animate={{ x: dragOffsetX }}
            transition={{
              duration: isDragging ? 0 : 0.28,
              ease: OBZA_EASE,
            }}
            className="w-full will-change-transform"
          >
            <AnimatePresence mode="wait" initial={false}>
            {/* ==============================================================
                SLIDE 0: PLANETA MOTORES
               ============================================================== */}
            {currentCaseMeta.id === "planeta-motores" ? (
              <motion.article
                key="slide-planeta-motores"
                initial={{ opacity: 0, x: direction * slideOffset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * slideOffset }}
                transition={{ duration: 0.34, ease: OBZA_EASE }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className="lg:col-span-4">
                  <CaseEditorialMeta
                    index={planetaMotores.index}
                    category={planetaMotores.category}
                    title={planetaMotores.title}
                    subtitle={planetaMotores.subtitle}
                    description={planetaMotores.description}
                    highlights={planetaMotores.highlights}
                  />
                </div>

                <div className="lg:col-span-8 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SegmentedTabs
                      groupId="planeta"
                      ariaLabel="Alternar visualização do case Planeta Motores"
                      tabs={[
                        { id: "desktop", label: "Painel Desktop" },
                        { id: "mobile", label: "Versão Mobile" },
                      ]}
                      activeTab={planetaTab}
                      onChange={setPlanetaTab}
                    />

                    <span className="text-xs text-[#8A8F98] hidden sm:inline">
                      {planetaTab === "desktop"
                        ? "Demonstração em vídeo do sistema web"
                        : "3 telas essenciais da operação mobile"}
                    </span>
                  </div>

                  <div className="bg-[#0D0E10] border border-white/[0.06] p-4 sm:p-6 lg:p-7">
                    <AnimatePresence mode="wait">
                      {planetaTab === "desktop" ? (
                        <motion.div
                          key="planeta-desktop"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: OBZA_EASE }}
                        >
                          <DesktopBrowserMockup
                            url={
                              planetaMotores.desktop.browserUrl ??
                              "app.planetamotores.com.br"
                            }
                            label={planetaMotores.desktop.label}
                            onExpand={() =>
                              setLightboxItem({
                                projectTitle: planetaMotores.title,
                                title: planetaMotores.desktop.label,
                                caption: planetaMotores.desktop.caption,
                                src: planetaMotores.desktop.src,
                                kind: "video",
                              })
                            }
                          >
                            <SmartVideo
                              src={planetaMotores.desktop.src}
                              active={
                                activeSlide === 0 &&
                                planetaTab === "desktop" &&
                                !lightboxItem
                              }
                              ariaLabel="Vídeo do ERP desktop Planeta Motores"
                            />
                          </DesktopBrowserMockup>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="planeta-mobile"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: OBZA_EASE }}
                          className="flex flex-col gap-4"
                        >
                          {/* Marcado com data-no-carousel-swipe para swipe interno nao trocar de case */}
                          <div
                            data-no-carousel-swipe="true"
                            className="flex md:grid md:grid-cols-3 gap-4 lg:gap-5 overflow-x-auto md:overflow-visible snap-x snap-mandatory -mx-2 px-2 md:mx-0 md:px-0 pb-1 md:pb-0 no-scrollbar"
                          >
                            {planetaMotores.mobileScreens.map((screen, idx) => (
                              <div
                                key={screen.src}
                                className="w-[72%] max-w-[235px] md:w-full md:max-w-none shrink-0 snap-center flex flex-col gap-3"
                              >
                                <SmartphoneMockup
                                  aspect="9/16"
                                  label={screen.label}
                                  compact
                                  onExpand={() =>
                                    setLightboxItem({
                                      projectTitle: planetaMotores.title,
                                      title: screen.label,
                                      caption: screen.caption,
                                      src: screen.src,
                                      kind: "image",
                                    })
                                  }
                                >
                                  <img
                                    src={screen.src}
                                    alt={`${planetaMotores.title}: ${screen.label}`}
                                    loading="lazy"
                                    draggable={false}
                                    className="block w-full h-full object-cover"
                                  />
                                </SmartphoneMockup>

                                <div className="flex items-center justify-between px-1">
                                  <span className="text-xs font-medium text-[#D4D6DC]">
                                    {screen.label}
                                  </span>
                                  <span className="text-[11px] text-[#8A8F98] tabular-nums">
                                    0{idx + 1}
                                  </span>
                                </div>
                              </div>
                            ))}
                          </div>

                          <p className="text-[11px] text-[#8A8F98] text-center md:hidden">
                            Deslize para o lado para ver as 3 telas mobile
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            ) : null}

            {/* ==============================================================
                SLIDE 1: EROS KAYE NUTRICIONISTA
               ============================================================== */}
            {currentCaseMeta.id === "eros-kaye" ? (
              <motion.article
                key="slide-eros-kaye"
                initial={{ opacity: 0, x: direction * slideOffset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * slideOffset }}
                transition={{ duration: 0.34, ease: OBZA_EASE }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className="lg:col-span-4">
                  <CaseEditorialMeta
                    index={erosKaye.index}
                    category={erosKaye.category}
                    title={erosKaye.title}
                    subtitle={erosKaye.subtitle}
                    description={erosKaye.description}
                    highlights={erosKaye.highlights}
                  />
                </div>

                <div className="lg:col-span-8 flex flex-col gap-5">
                  <div className="flex flex-wrap items-center justify-between gap-3">
                    <SegmentedTabs
                      groupId="eros"
                      ariaLabel="Alternar visualização do case Eros Kaye Nutricionista"
                      tabs={[
                        { id: "site", label: "Site Desktop & Mobile" },
                        { id: "anamnese", label: "Fluxo de Pré-Anamnese" },
                        { id: "ficha", label: "Ficha Automática no E-mail" },
                      ]}
                      activeTab={erosTab}
                      onChange={setErosTab}
                    />
                  </div>

                  <div className="bg-[#0D0E10] border border-white/[0.06] p-4 sm:p-6 lg:p-7">
                    <AnimatePresence mode="wait">
                      {erosTab === "site" ? (
                        <motion.div
                          key="eros-site"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: OBZA_EASE }}
                          className="flex flex-col gap-4"
                        >
                          {/* Sub-controle enxuto apenas no mobile */}
                          <div
                            data-no-carousel-swipe="true"
                            className="flex md:hidden items-center justify-between gap-2"
                          >
                            <span className="text-[11px] uppercase tracking-[0.12em] text-[#8A8F98]">
                              Dispositivo
                            </span>
                            <div className="inline-flex items-center gap-1 bg-[#14161A] p-0.5 border border-white/[0.07]">
                              <button
                                type="button"
                                onClick={() => setErosSiteMobileView("desktop")}
                                className={`px-2.5 py-1 text-[11px] font-medium transition-tactile cursor-pointer ${
                                  erosSiteMobileView === "desktop"
                                    ? "bg-white text-[#08090A]"
                                    : "text-[#8A8F98]"
                                }`}
                              >
                                Desktop
                              </button>
                              <button
                                type="button"
                                onClick={() => setErosSiteMobileView("mobile")}
                                className={`px-2.5 py-1 text-[11px] font-medium transition-tactile cursor-pointer ${
                                  erosSiteMobileView === "mobile"
                                    ? "bg-white text-[#08090A]"
                                    : "text-[#8A8F98]"
                                }`}
                              >
                                Mobile
                              </button>
                            </div>
                          </div>

                          <div className="relative md:pb-8">
                            <div
                              className={`${
                                erosSiteMobileView === "desktop"
                                  ? "block"
                                  : "hidden"
                              } md:block md:w-[86%]`}
                            >
                              <DesktopBrowserMockup
                                url={
                                  erosKaye.siteDesktop.browserUrl ??
                                  "eroskaye.com.br"
                                }
                                label={erosKaye.siteDesktop.label}
                                onExpand={() =>
                                  setLightboxItem({
                                    projectTitle: erosKaye.title,
                                    title: erosKaye.siteDesktop.label,
                                    caption: erosKaye.siteDesktop.caption,
                                    src: erosKaye.siteDesktop.src,
                                    kind: "video",
                                  })
                                }
                              >
                                <SmartVideo
                                  src={erosKaye.siteDesktop.src}
                                  active={
                                    activeSlide === 1 &&
                                    erosTab === "site" &&
                                    !lightboxItem
                                  }
                                  ariaLabel="Vídeo da landing page desktop Eros Kaye Nutricionista"
                                />
                              </DesktopBrowserMockup>
                            </div>

                            <div
                              className={`${
                                erosSiteMobileView === "mobile"
                                  ? "mx-auto w-[240px]"
                                  : "hidden"
                              } md:block md:mx-0 md:absolute md:right-0 md:bottom-0 md:w-[25%] md:max-w-[190px] z-20`}
                            >
                              <SmartphoneMockup
                                aspect="9/19.5"
                                label={erosKaye.siteMobile.label}
                                compact
                                className="md:shadow-[0_20px_50px_rgba(0,0,0,0.75)]"
                                onExpand={() =>
                                  setLightboxItem({
                                    projectTitle: erosKaye.title,
                                    title: erosKaye.siteMobile.label,
                                    caption: erosKaye.siteMobile.caption,
                                    src: erosKaye.siteMobile.src,
                                    kind: "video",
                                  })
                                }
                              >
                                <SmartVideo
                                  src={erosKaye.siteMobile.src}
                                  active={
                                    activeSlide === 1 &&
                                    erosTab === "site" &&
                                    !lightboxItem
                                  }
                                  ariaLabel="Vídeo da landing page mobile Eros Kaye Nutricionista"
                                />
                              </SmartphoneMockup>
                            </div>
                          </div>

                          <div className="hidden md:flex items-center justify-between text-xs text-[#8A8F98] pt-1">
                            <span>
                              Experiência sincronizada entre desktop e celular
                            </span>
                            <span>Clique em qualquer tela para ampliar</span>
                          </div>
                        </motion.div>
                      ) : erosTab === "anamnese" ? (
                        <motion.div
                          key="eros-anamnese"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: OBZA_EASE }}
                          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-1"
                        >
                          <div className="md:col-span-6 flex justify-center">
                            <div className="w-full max-w-[235px] sm:max-w-[245px]">
                              <SmartphoneMockup
                                aspect="9/19.5"
                                label={erosKaye.anamneseFlow.label}
                                onExpand={() =>
                                  setLightboxItem({
                                    projectTitle: erosKaye.title,
                                    title: erosKaye.anamneseFlow.label,
                                    caption: erosKaye.anamneseFlow.caption,
                                    src: erosKaye.anamneseFlow.src,
                                    kind: "video",
                                  })
                                }
                              >
                                <SmartVideo
                                  src={erosKaye.anamneseFlow.src}
                                  active={
                                    activeSlide === 1 &&
                                    erosTab === "anamnese" &&
                                    !lightboxItem
                                  }
                                  ariaLabel="Vídeo do fluxo interativo de pré-anamnese"
                                />
                              </SmartphoneMockup>
                            </div>
                          </div>

                          <div className="md:col-span-6 flex flex-col gap-2.5 md:pr-4">
                            <h4 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                              Triagem no celular
                            </h4>
                            <p className="text-sm leading-[1.55] text-[#8A8F98]">
                              O paciente responde ao questionário de pré-anamnese direto pelo smartphone antes da consulta.
                            </p>
                          </div>
                        </motion.div>
                      ) : (
                        <motion.div
                          key="eros-ficha"
                          initial={{ opacity: 0, y: 8 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, y: -8 }}
                          transition={{ duration: 0.24, ease: OBZA_EASE }}
                          className="grid grid-cols-1 md:grid-cols-12 gap-6 items-center py-1"
                        >
                          <div className="md:col-span-6 flex justify-center">
                            <DocumentFrame
                              title="Ficha de Avaliação"
                              label={erosKaye.emailSheet.label}
                              className="w-full max-w-[360px] sm:max-w-[380px]"
                              onExpand={() =>
                                setLightboxItem({
                                  projectTitle: erosKaye.title,
                                  title: erosKaye.emailSheet.label,
                                  caption: erosKaye.emailSheet.caption,
                                  src: erosKaye.emailSheet.src,
                                  kind: "image",
                                })
                              }
                            >
                              <img
                                src={erosKaye.emailSheet.src}
                                alt="Ficha de avaliação recebida no e-mail do nutricionista"
                                loading="lazy"
                                draggable={false}
                                className="block w-full h-auto"
                              />
                            </DocumentFrame>
                          </div>

                          <div className="md:col-span-6 flex flex-col gap-2.5 md:pr-4">
                            <h4 className="font-display text-lg sm:text-xl font-semibold tracking-[-0.02em] text-[#F4F4F5]">
                              Ficha completa no e-mail
                            </h4>
                            <p className="text-sm leading-[1.55] text-[#8A8F98]">
                              O nutricionista recebe uma ficha personalizada no e-mail com todas as respostas da anamnese organizadas para o atendimento.
                            </p>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              </motion.article>
            ) : null}

            {/* ==============================================================
                SLIDE 2: OBZA EVENTOS
               ============================================================== */}
            {currentCaseMeta.id === "obza-eventos" ? (
              <motion.article
                key="slide-obza-eventos"
                initial={{ opacity: 0, x: direction * slideOffset }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -direction * slideOffset }}
                transition={{ duration: 0.34, ease: OBZA_EASE }}
                className="w-full grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center"
              >
                <div className="lg:col-span-5">
                  <CaseEditorialMeta
                    index={obzaEventos.index}
                    category={obzaEventos.category}
                    title={obzaEventos.title}
                    subtitle={obzaEventos.subtitle}
                    description={obzaEventos.description}
                    highlights={obzaEventos.highlights}
                  />
                </div>

                <div className="lg:col-span-7 flex flex-col gap-5">
                  {/* Mobile: tabs rapidas entre Convite e Portaria */}
                  <div className="flex md:hidden items-center justify-between gap-3">
                    <SegmentedTabs
                      groupId="eventos-mobile"
                      ariaLabel="Alternar entre convite do convidado e painel da portaria"
                      tabs={[
                        { id: "convite", label: "1. Convite" },
                        { id: "portaria", label: "2. Portaria" },
                      ]}
                      activeTab={eventosMobileTab}
                      onChange={setEventosMobileTab}
                    />
                  </div>

                  {/* Desktop: cabecalho de conexao entre as duas pontas */}
                  <div className="hidden md:flex items-center justify-between text-xs text-[#8A8F98] px-1">
                    <span>Fluxo conectado em tempo real</span>
                    <span className="inline-flex items-center gap-2 text-[#D4D6DC]">
                      <span>Convite do Convidado</span>
                      <span aria-hidden="true" className="text-[#8A8F98]">
                        →
                      </span>
                      <span>Painel da Portaria</span>
                    </span>
                  </div>

                  <div className="bg-[#0D0E10] border border-white/[0.06] p-5 sm:p-6 lg:p-7">
                    {/* Desktop/Tablet: 2 Smartphones lado a lado */}
                    <div className="hidden md:grid grid-cols-2 gap-6 lg:gap-8 max-w-[500px] mx-auto">
                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between px-1">
                          <span className="text-xs font-medium text-[#F4F4F5]">
                            {obzaEventos.invite.label}
                          </span>
                          <span className="text-[11px] text-[#8A8F98]">
                            Convidado
                          </span>
                        </div>

                        <SmartphoneMockup
                          aspect="9/19.5"
                          label={obzaEventos.invite.label}
                          onExpand={() =>
                            setLightboxItem({
                              projectTitle: obzaEventos.title,
                              title: obzaEventos.invite.label,
                              caption: obzaEventos.invite.caption,
                              src: obzaEventos.invite.src,
                              kind: "video",
                            })
                          }
                        >
                          <SmartVideo
                            src={obzaEventos.invite.src}
                            active={activeSlide === 2 && !lightboxItem}
                            ariaLabel="Vídeo do convite digital interativo Obza Eventos"
                          />
                        </SmartphoneMockup>
                      </div>

                      <div className="flex flex-col gap-3">
                        <div className="flex items-center justify-between px-1">
                          <span className="text-xs font-medium text-[#F4F4F5]">
                            {obzaEventos.checkinPanel.label}
                          </span>
                          <span className="text-[11px] text-[#8A8F98]">
                            Equipe
                          </span>
                        </div>

                        <SmartphoneMockup
                          aspect="9/19.5"
                          label={obzaEventos.checkinPanel.label}
                          onExpand={() =>
                            setLightboxItem({
                              projectTitle: obzaEventos.title,
                              title: obzaEventos.checkinPanel.label,
                              caption: obzaEventos.checkinPanel.caption,
                              src: obzaEventos.checkinPanel.src,
                              kind: "video",
                            })
                          }
                        >
                          <SmartVideo
                            src={obzaEventos.checkinPanel.src}
                            active={activeSlide === 2 && !lightboxItem}
                            ariaLabel="Vídeo do painel de portaria ao vivo Obza Eventos"
                          />
                        </SmartphoneMockup>
                      </div>
                    </div>

                    {/* Mobile: 1 smartphone por vez com DOM persistente para transicao instantanea sem tela preta */}
                    <div className="md:hidden relative min-h-[520px]">
                      {/* View 1: Convite */}
                      <div
                        className={`transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          eventosMobileTab === "convite"
                            ? "opacity-100 pointer-events-auto relative z-10"
                            : "opacity-0 pointer-events-none absolute inset-0 z-0 invisible"
                        }`}
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-full max-w-[255px]">
                            <SmartphoneMockup
                              aspect="9/19.5"
                              label={obzaEventos.invite.label}
                              onExpand={() =>
                                setLightboxItem({
                                  projectTitle: obzaEventos.title,
                                  title: obzaEventos.invite.label,
                                  caption: obzaEventos.invite.caption,
                                  src: obzaEventos.invite.src,
                                  kind: "video",
                                })
                              }
                            >
                              <SmartVideo
                                src={obzaEventos.invite.src}
                                active={
                                  activeSlide === 2 &&
                                  eventosMobileTab === "convite" &&
                                  !lightboxItem
                                }
                                ariaLabel="Vídeo do convite digital interativo Obza Eventos"
                              />
                            </SmartphoneMockup>
                          </div>
                          <p className="text-xs text-[#8A8F98] text-center max-w-[34ch]">
                            {obzaEventos.invite.caption}
                          </p>
                        </div>
                      </div>

                      {/* View 2: Portaria */}
                      <div
                        className={`transition-opacity duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] ${
                          eventosMobileTab === "portaria"
                            ? "opacity-100 pointer-events-auto relative z-10"
                            : "opacity-0 pointer-events-none absolute inset-0 z-0 invisible"
                        }`}
                      >
                        <div className="flex flex-col items-center gap-3">
                          <div className="w-full max-w-[255px]">
                            <SmartphoneMockup
                              aspect="9/19.5"
                              label={obzaEventos.checkinPanel.label}
                              onExpand={() =>
                                setLightboxItem({
                                  projectTitle: obzaEventos.title,
                                  title: obzaEventos.checkinPanel.label,
                                  caption: obzaEventos.checkinPanel.caption,
                                  src: obzaEventos.checkinPanel.src,
                                  kind: "video",
                                })
                              }
                            >
                              <SmartVideo
                                src={obzaEventos.checkinPanel.src}
                                active={
                                  activeSlide === 2 &&
                                  eventosMobileTab === "portaria" &&
                                  !lightboxItem
                                }
                                ariaLabel="Vídeo do painel de portaria ao vivo Obza Eventos"
                              />
                            </SmartphoneMockup>
                          </div>
                          <p className="text-xs text-[#8A8F98] text-center max-w-[34ch]">
                            {obzaEventos.checkinPanel.caption}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </motion.article>
            ) : null}
            </AnimatePresence>
          </motion.div>
        </div>

        {/* CTA sutil e direto de fechamento da secao de portfolio */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={OBZA_VIEWPORT}
          transition={SECTION_TRANSITION}
          className="mt-16 sm:mt-20 border-t border-white/[0.08] pt-10 sm:pt-12 flex flex-col lg:flex-row lg:items-center justify-between gap-6"
        >
          <div className="flex flex-col gap-2">
            <h3 className="font-display font-semibold text-[clamp(1.35rem,2.4vw,2rem)] leading-[1.1] tracking-[-0.025em] text-[#F4F4F5]">
              Quer um sistema ou automação sob medida para a sua empresa?
            </h3>
            <p className="text-[15px] sm:text-base text-[#8A8F98] max-w-[54ch]">
              Conte qual processo trava a sua rotina hoje e desenhamos uma
              solução própria com a Obza.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3 shrink-0">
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
              <span className="relative z-10 inline-flex items-center gap-1.5 transition-colors duration-[350ms] ease-[cubic-bezier(0.22,1,0.36,1)] md:group-hover:text-white">
                <span>Iniciar projeto</span>
                <span
                  aria-hidden="true"
                  className="inline-block transition-transform duration-200 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:translate-x-1"
                >
                  →
                </span>
              </span>
            </motion.a>
          </div>
        </motion.div>
      </div>

      {/* Modal / Lightbox para visualizacao ampliada sem sair da pagina */}
      <PortfolioLightbox
        item={lightboxItem}
        onClose={() => setLightboxItem(null)}
      />
    </section>
  );
}

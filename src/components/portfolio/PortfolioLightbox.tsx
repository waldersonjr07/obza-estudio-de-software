"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { LightboxItem } from "@/data/portfolio";
import { OBZA_EASE } from "@/lib/motion";

interface PortfolioLightboxProps {
  item: LightboxItem | null;
  onClose: () => void;
}

export function PortfolioLightbox({ item, onClose }: PortfolioLightboxProps) {
  useEffect(() => {
    if (!item) return;

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        onClose();
      }
    }

    document.body.style.overflowY = "hidden";
    window.addEventListener("keydown", handleKeyDown);

    return () => {
      document.body.style.overflowY = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [item, onClose]);

  return (
    <AnimatePresence>
      {item ? (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`${item.projectTitle}: ${item.title}`}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.24, ease: OBZA_EASE }}
          onClick={onClose}
          className="fixed inset-0 z-50 flex flex-col items-center justify-center bg-[#08090A]/92 backdrop-blur-md p-4 sm:p-8"
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.97, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.97, y: 10 }}
            transition={{ duration: 0.28, ease: OBZA_EASE }}
            onClick={(event) => event.stopPropagation()}
            className="w-full max-w-[1160px] flex flex-col gap-3.5"
          >
            {/* Cabecalho do modal */}
            <div className="flex items-start justify-between gap-4">
              <div className="flex flex-col gap-0.5 min-w-0">
                <span className="text-[11px] uppercase tracking-[0.14em] text-[#8A8F98]">
                  {item.projectTitle}
                </span>
                <h3 className="font-display text-base sm:text-lg font-semibold tracking-[-0.02em] text-[#F4F4F5] truncate">
                  {item.title}
                </h3>
              </div>

              <button
                type="button"
                onClick={onClose}
                aria-label="Fechar visualização ampliada"
                className="inline-flex items-center gap-2 bg-[#181A1E] px-3.5 py-2 text-xs font-medium text-[#F4F4F5] hover:bg-[#FFFFFF] hover:text-[#08090A] transition-tactile cursor-pointer shrink-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span>Fechar</span>
                <span aria-hidden="true">✕</span>
              </button>
            </div>

            {/* Area de midia ampliada respeitando proporcao natural */}
            <div className="flex items-center justify-center rounded-[12px] bg-[#0F1012] ring-1 ring-white/[0.1] p-2 sm:p-4 max-h-[78svh]">
              {item.kind === "video" ? (
                <video
                  key={item.src}
                  src={item.src}
                  autoPlay
                  loop
                  muted
                  playsInline
                  controls
                  className="max-h-[72svh] max-w-full w-auto h-auto rounded-[8px] bg-[#08090A]"
                />
              ) : (
                <img
                  src={item.src}
                  alt={`${item.projectTitle}: ${item.title}`}
                  className="max-h-[72svh] max-w-full w-auto h-auto object-contain rounded-[8px]"
                />
              )}
            </div>

            <p className="text-xs sm:text-sm text-[#8A8F98] text-center">
              {item.caption}
            </p>
          </motion.div>
        </motion.div>
      ) : null}
    </AnimatePresence>
  );
}

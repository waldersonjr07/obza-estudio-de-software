"use client";

import {
  createContext,
  useCallback,
  useContext,
  useEffect,
  useRef,
  useState,
} from "react";
import { AnimatePresence, motion } from "motion/react";
import { OBZA_LOGO_SVG, OBZA_WORDMARK_SVG } from "@/lib/brandSvg";
import { OBZA_EASE } from "@/lib/motion";

interface BrandMenuState {
  open: boolean;
  x: number;
  y: number;
}

interface BrandKitContextValue {
  openBrandMenu: (event: React.MouseEvent) => void;
}

const BrandKitContext = createContext<BrandKitContextValue>({
  openBrandMenu: () => {},
});

export function useBrandKit() {
  return useContext(BrandKitContext);
}

async function copyTextToClipboard(text: string) {
  if (typeof navigator !== "undefined" && navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Fallback below
    }
  }

  if (typeof document !== "undefined") {
    const textarea = document.createElement("textarea");
    textarea.value = text;
    textarea.setAttribute("readonly", "");
    textarea.style.position = "fixed";
    textarea.style.opacity = "0";
    document.body.appendChild(textarea);
    textarea.select();
    document.execCommand("copy");
    document.body.removeChild(textarea);
  }
}

export function BrandKitProvider({ children }: { children: React.ReactNode }) {
  const [menu, setMenu] = useState<BrandMenuState>({
    open: false,
    x: 0,
    y: 0,
  });
  const [toastVisible, setToastVisible] = useState(false);

  const menuRef = useRef<HTMLDivElement>(null);
  const toastTimerRef = useRef<number | null>(null);

  const closeMenu = useCallback(() => {
    setMenu((prev) => (prev.open ? { ...prev, open: false } : prev));
  }, []);

  const openBrandMenu = useCallback((event: React.MouseEvent) => {
    event.preventDefault();
    event.stopPropagation();

    const menuWidth = 232;
    const menuHeight = 104;
    const margin = 12;

    const clampedX =
      typeof window !== "undefined"
        ? Math.min(
            Math.max(margin, event.clientX),
            window.innerWidth - menuWidth - margin
          )
        : event.clientX;
    const clampedY =
      typeof window !== "undefined"
        ? Math.min(
            Math.max(margin, event.clientY),
            window.innerHeight - menuHeight - margin
          )
        : event.clientY;

    setMenu({ open: true, x: clampedX, y: clampedY });
  }, []);

  useEffect(() => {
    if (!menu.open) return;

    function handlePointerDown(event: PointerEvent) {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        closeMenu();
      }
    }

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        closeMenu();
      }
    }

    function handleScroll() {
      closeMenu();
    }

    window.addEventListener("pointerdown", handlePointerDown);
    window.addEventListener("keydown", handleKeyDown);
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      window.removeEventListener("pointerdown", handlePointerDown);
      window.removeEventListener("keydown", handleKeyDown);
      window.removeEventListener("scroll", handleScroll);
    };
  }, [menu.open, closeMenu]);

  useEffect(() => {
    return () => {
      if (toastTimerRef.current !== null) {
        window.clearTimeout(toastTimerRef.current);
      }
    };
  }, []);

  async function handleCopy(svgCode: string) {
    await copyTextToClipboard(svgCode);
    closeMenu();
    setToastVisible(true);

    if (toastTimerRef.current !== null) {
      window.clearTimeout(toastTimerRef.current);
    }
    toastTimerRef.current = window.setTimeout(() => {
      setToastVisible(false);
    }, 2200);
  }

  return (
    <BrandKitContext.Provider value={{ openBrandMenu }}>
      {children}

      {/* Menu contextual secreto de Brand Kit */}
      <AnimatePresence>
        {menu.open ? (
          <motion.div
            ref={menuRef}
            role="menu"
            aria-label="Kit de marca Obza"
            initial={{ opacity: 0, scale: 0.96 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.96 }}
            transition={{ duration: 0.15, ease: OBZA_EASE }}
            style={{ top: menu.y, left: menu.x }}
            className="fixed z-[70] min-w-[224px] rounded-lg border border-white/10 bg-[#111214]/90 p-1.5 backdrop-blur-[5px] origin-top-left will-change-transform"
          >
            <button
              type="button"
              role="menuitem"
              onClick={() => handleCopy(OBZA_LOGO_SVG)}
              className="w-full flex items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-xs font-medium text-[#F4F4F5] hover:bg-white/10 active:scale-[0.98] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span>Copiar símbolo (SVG)</span>
              <span className="text-[11px] text-[#8A8F98]">SVG</span>
            </button>

            <button
              type="button"
              role="menuitem"
              onClick={() => handleCopy(OBZA_WORDMARK_SVG)}
              className="w-full flex items-center justify-between gap-3 rounded-md px-3 py-2 text-left text-xs font-medium text-[#F4F4F5] hover:bg-white/10 active:scale-[0.98] transition-tactile cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
            >
              <span>Copiar wordmark (SVG)</span>
              <span className="text-[11px] text-[#8A8F98]">SVG</span>
            </button>
          </motion.div>
        ) : null}
      </AnimatePresence>

      {/* Toast discreto de confirmacao no canto inferior direito */}
      <AnimatePresence>
        {toastVisible ? (
          <motion.div
            role="status"
            aria-live="polite"
            initial={{ opacity: 0, y: 12, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.98 }}
            transition={{ duration: 0.2, ease: OBZA_EASE }}
            className="fixed bottom-5 right-5 z-[75] flex items-center gap-2.5 rounded-lg border border-white/10 bg-[#111214]/95 px-4 py-2.5 text-xs font-medium text-[#F4F4F5] backdrop-blur-[5px] will-change-transform"
          >
            <span
              className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#22C55E]"
              aria-hidden="true"
            />
            <span>SVG copiado para a área de transferência</span>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </BrandKitContext.Provider>
  );
}

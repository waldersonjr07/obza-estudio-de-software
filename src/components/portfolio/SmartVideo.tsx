"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface SmartVideoProps {
  src: string;
  active?: boolean;
  ariaLabel: string;
  className?: string;
}

/**
 * Video responsivo com IntersectionObserver:
 * inicia reproducao apenas quando visivel na viewport e na aba ativa,
 * pausando automaticamente ao sair de tela para economizar bateria e banda.
 */
export function SmartVideo({
  src,
  active = true,
  ariaLabel,
  className = "",
}: SmartVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (typeof IntersectionObserver === "undefined") {
      setIsInView(true);
      return;
    }

    const observer = new IntersectionObserver(
      (entries) => {
        const entry = entries[0];
        if (!entry) return;
        setIsInView(entry.isIntersecting);
      },
      {
        threshold: 0.2,
        rootMargin: "60px 0px",
      }
    );

    observer.observe(el);
    return () => {
      observer.disconnect();
    };
  }, []);

  useEffect(() => {
    const el = videoRef.current;
    if (!el) return;

    if (prefersReducedMotion) {
      el.pause();
      return;
    }

    if (isInView && active) {
      const playPromise = el.play();
      if (playPromise !== undefined) {
        playPromise.catch(() => {
          // Navegadores podem adiar autoplay em modo economia; mantemos fallback silencioso.
        });
      }
    } else {
      el.pause();
    }
  }, [isInView, active, prefersReducedMotion, src]);

  return (
    <video
      ref={videoRef}
      src={src}
      autoPlay={!prefersReducedMotion}
      loop
      muted
      playsInline
      controls={prefersReducedMotion}
      preload="metadata"
      draggable={false}
      aria-label={ariaLabel}
      className={`block w-full h-full object-cover bg-[#08090A] ${className}`}
    />
  );
}

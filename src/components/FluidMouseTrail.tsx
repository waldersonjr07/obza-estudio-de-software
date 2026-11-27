"use client";

import { useEffect, useRef, useState } from "react";
import { useReducedMotion } from "motion/react";

interface TrailPoint {
  x: number;
  y: number;
  radius: number;
  peakAlpha: number;
  bornAt: number;
}

interface FluidMouseTrailProps {
  containerRef: React.RefObject<HTMLElement | null>;
}

const TRAIL_LIFETIME_MS = 550;
const INTERPOLATION_STEP_PX = 12;
const MAX_POINTS = 180;

export function FluidMouseTrail({ containerRef }: FluidMouseTrailProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const prefersReducedMotion = useReducedMotion() ?? false;
  const [disabled, setDisabled] = useState(true);

  useEffect(() => {
    const isCoarse = window.matchMedia("(pointer: coarse)").matches;
    setDisabled(isCoarse || prefersReducedMotion);
  }, [prefersReducedMotion]);

  useEffect(() => {
    if (disabled) return;

    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;

    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let width = 0;
    let height = 0;
    let dpr = 1;
    let rafId: number | null = null;
    let lastPoint: { x: number; y: number } | null = null;
    const points: TrailPoint[] = [];

    function resize() {
      if (!container || !canvas || !ctx) return;
      width = container.clientWidth;
      height = container.clientHeight;
      dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.floor(width * dpr));
      canvas.height = Math.max(1, Math.floor(height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }

    resize();

    const resizeObserver = new ResizeObserver(() => {
      resize();
    });
    resizeObserver.observe(container);

    function render(now: number) {
      if (!ctx) return;
      ctx.clearRect(0, 0, width, height);

      let writeIdx = 0;
      for (let i = 0; i < points.length; i++) {
        const pt = points[i];
        const age = (now - pt.bornAt) / TRAIL_LIFETIME_MS;
        if (age >= 1) continue;

        points[writeIdx++] = pt;

        const eased = (1 - age) * (1 - age);
        const alpha = pt.peakAlpha * eased;
        if (alpha <= 0.002) continue;

        const radius = pt.radius * (0.92 + 0.14 * age);
        const gradient = ctx.createRadialGradient(
          pt.x,
          pt.y,
          0,
          pt.x,
          pt.y,
          radius
        );
        gradient.addColorStop(0, `rgba(255, 255, 255, ${alpha.toFixed(4)})`);
        gradient.addColorStop(
          0.45,
          `rgba(255, 255, 255, ${(alpha * 0.35).toFixed(4)})`
        );
        gradient.addColorStop(1, "rgba(255, 255, 255, 0)");

        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(pt.x, pt.y, radius, 0, Math.PI * 2);
        ctx.fill();
      }
      points.length = writeIdx;

      if (points.length > 0) {
        rafId = window.requestAnimationFrame(render);
      } else {
        rafId = null;
      }
    }

    function startLoop() {
      if (rafId === null) {
        rafId = window.requestAnimationFrame(render);
      }
    }

    function handlePointerMove(event: PointerEvent) {
      if (event.pointerType !== "mouse" || !container) return;

      const rect = container.getBoundingClientRect();
      const x = event.clientX - rect.left;
      const y = event.clientY - rect.top;
      const now = performance.now();

      if (lastPoint === null) {
        points.push({
          x,
          y,
          radius: 112,
          peakAlpha: 0.14,
          bornAt: now,
        });
      } else {
        const dx = x - lastPoint.x;
        const dy = y - lastPoint.y;
        const dist = Math.hypot(dx, dy);
        const steps = Math.max(1, Math.floor(dist / INTERPOLATION_STEP_PX));
        const clampedRadius = Math.min(130, Math.max(92, 102 + dist * 0.25));
        const perStampAlpha = Math.max(
          0.042,
          0.14 / Math.pow(steps, 0.5)
        );

        for (let s = 1; s <= steps; s++) {
          const t = s / steps;
          points.push({
            x: lastPoint.x + dx * t,
            y: lastPoint.y + dy * t,
            radius: clampedRadius,
            peakAlpha: perStampAlpha,
            bornAt: now,
          });
        }
      }

      if (points.length > MAX_POINTS) {
        points.splice(0, points.length - MAX_POINTS);
      }

      lastPoint = { x, y };
      startLoop();
    }

    function handlePointerLeave() {
      lastPoint = null;
    }

    container.addEventListener("pointermove", handlePointerMove, {
      passive: true,
    });
    container.addEventListener("pointerleave", handlePointerLeave);

    return () => {
      container.removeEventListener("pointermove", handlePointerMove);
      container.removeEventListener("pointerleave", handlePointerLeave);
      resizeObserver.disconnect();
      if (rafId !== null) {
        window.cancelAnimationFrame(rafId);
      }
    };
  }, [disabled, containerRef]);

  if (disabled) {
    return null;
  }

  return (
    <canvas
      ref={canvasRef}
      aria-hidden="true"
      className="absolute inset-0 w-full h-full pointer-events-none z-0"
    />
  );
}

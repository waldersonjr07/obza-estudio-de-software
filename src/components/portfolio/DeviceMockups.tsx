"use client";

import type { ReactNode } from "react";
import type { PhoneAspect } from "@/data/portfolio";

function ExpandIcon({ className = "h-3.5 w-3.5" }: { className?: string }) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 16 16"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.5"
      strokeLinecap="square"
      aria-hidden="true"
      className={className}
    >
      <path d="M9.5 2.5H13.5V6.5" />
      <path d="M13.5 2.5L9 7" />
      <path d="M6.5 13.5H2.5V9.5" />
      <path d="M2.5 13.5L7 9" />
    </svg>
  );
}

interface DesktopBrowserMockupProps {
  url?: string;
  label: string;
  onExpand: () => void;
  children: ReactNode;
  className?: string;
}

export function DesktopBrowserMockup({
  url,
  label,
  onExpand,
  children,
  className = "",
}: DesktopBrowserMockupProps) {
  const isExternalLink = Boolean(url && (url.startsWith("http") || url.includes(".")));
  const href = isExternalLink
    ? url?.startsWith("http")
      ? url
      : `https://${url}`
    : undefined;

  return (
    <div
      className={`group/frame relative overflow-hidden rounded-[12px] bg-[#0F1012] ring-1 ring-white/[0.09] ${className}`}
    >
      {/* Barra superior minimalista estilo navegador dark */}
      <div className="flex items-center justify-between gap-3 h-9 sm:h-10 px-3 sm:px-3.5 bg-[#121316] border-b border-white/[0.06]">
        <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
          <span className="h-2 w-2 rounded-full bg-white/[0.16]" />
          <span className="h-2 w-2 rounded-full bg-white/[0.11]" />
          <span className="h-2 w-2 rounded-full bg-white/[0.08]" />
        </div>

        <div className="min-w-0 flex-1 flex justify-center">
          {url ? (
            href ? (
              <a
                href={href}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                title={`Abrir ${url} em nova aba`}
                className="group/link inline-flex items-center gap-1.5 truncate max-w-[260px] rounded-[5px] bg-[#08090A]/80 px-3 py-1 text-[11px] text-[#8A8F98] hover:text-[#F4F4F5] hover:bg-[#181A1E] border border-transparent hover:border-white/10 tracking-[0.01em] transition-tactile focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
              >
                <span className="truncate group-hover/link:underline">{url}</span>
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 12 12"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.5"
                  className="w-2.5 h-2.5 opacity-60 group-hover/link:opacity-100 shrink-0 transition-opacity"
                  aria-hidden="true"
                >
                  <path d="M2.5 9.5L9.5 2.5" />
                  <path d="M4 2.5H9.5V8" />
                </svg>
              </a>
            ) : (
              <span className="truncate max-w-[260px] rounded-[5px] bg-[#08090A]/80 px-3 py-1 text-[11px] text-[#8A8F98] tracking-[0.01em]">
                {url}
              </span>
            )
          ) : (
            <div className="w-16 h-1.5 rounded-full bg-white/[0.04]" />
          )}
        </div>

        <button
          type="button"
          onClick={onExpand}
          aria-label={`Ampliar ${label}`}
          className="inline-flex items-center gap-1.5 px-2 py-1 text-[11px] font-medium text-[#8A8F98] hover:text-[#F4F4F5] hover:bg-white/[0.06] rounded-[4px] transition-tactile cursor-pointer shrink-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <ExpandIcon className="h-3 w-3" />
          <span className="hidden sm:inline">Ampliar</span>
        </button>
      </div>

      {/* Viewport 16:9 fiel aos gravadores 2560x1440 */}
      <div className="relative aspect-video w-full bg-[#08090A] overflow-hidden">
        {children}

        <button
          type="button"
          data-expand-surface="true"
          onClick={onExpand}
          aria-label={`Abrir ${label} em tela ampliada`}
          className="absolute inset-0 z-10 cursor-zoom-in bg-transparent focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
        >
          <span className="sr-only">Ampliar {label}</span>
        </button>
      </div>
    </div>
  );
}

interface SmartphoneMockupProps {
  aspect: PhoneAspect;
  label: string;
  onExpand: () => void;
  children: ReactNode;
  className?: string;
  compact?: boolean;
}

export function SmartphoneMockup({
  aspect,
  label,
  onExpand,
  children,
  className = "",
  compact = false,
}: SmartphoneMockupProps) {
  const aspectClass =
    aspect === "9/16" ? "aspect-[9/16]" : "aspect-[9/19.5]";

  return (
    <div
      className={`group/phone relative rounded-[26px] sm:rounded-[30px] bg-[#14161A] p-[6px] sm:p-[7px] ring-1 ring-white/[0.11] ${className}`}
    >
      {/* Fino recorte superior no chassi, sem obstruir a tela gravada */}
      <div
        aria-hidden="true"
        className="mx-auto mb-[5px] mt-[1px] h-[3px] w-10 sm:w-12 rounded-full bg-white/[0.14]"
      />

      <div
        className={`relative w-full ${aspectClass} overflow-hidden rounded-[20px] sm:rounded-[23px] bg-[#08090A] ring-1 ring-black/60`}
      >
        {children}

        <button
          type="button"
          data-expand-surface="true"
          onClick={onExpand}
          aria-label={`Ampliar ${label}`}
          className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
        >
          <span className="sr-only">Ampliar {label}</span>
        </button>

        {/* Botao discreto de ampliacao visivel no hover/focus ou em telas touch */}
        <button
          type="button"
          onClick={onExpand}
          aria-label={`Ampliar ${label}`}
          className={`absolute bottom-2.5 right-2.5 z-20 inline-flex items-center gap-1 rounded-md bg-[#08090A]/80 backdrop-blur-sm border border-white/[0.12] text-[#F4F4F5] transition-tactile cursor-pointer active:scale-[0.98] md:opacity-0 md:group-hover/phone:opacity-100 focus-visible:opacity-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 ${
            compact ? "p-1.5" : "px-2 py-1 text-[11px] font-medium"
          }`}
        >
          <ExpandIcon className="h-3 w-3" />
          {!compact ? <span>Ampliar</span> : null}
        </button>
      </div>
    </div>
  );
}

interface DocumentFrameProps {
  title: string;
  sender?: string;
  label: string;
  onExpand: () => void;
  children: ReactNode;
  className?: string;
}

export function DocumentFrame({
  title,
  sender,
  label,
  onExpand,
  children,
  className = "",
}: DocumentFrameProps) {
  return (
    <div
      className={`group/doc relative overflow-hidden rounded-[12px] bg-[#0F1012] ring-1 ring-white/[0.09] ${className}`}
    >
      {/* Cabecalho estilo documento limpo */}
      <div className="flex items-center justify-between gap-3 px-4 py-3 bg-[#121316] border-b border-white/[0.06]">
        <div className="min-w-0 flex flex-col">
          <span className="truncate text-xs font-medium text-[#F4F4F5]">
            {title}
          </span>
          {sender ? (
            <span className="truncate text-[11px] text-[#8A8F98]">{sender}</span>
          ) : null}
        </div>

        <button
          type="button"
          onClick={onExpand}
          aria-label={`Ampliar ${label}`}
          className="inline-flex items-center gap-1.5 px-2.5 py-1.5 text-[11px] font-medium text-[#8A8F98] hover:text-[#F4F4F5] hover:bg-white/[0.06] rounded-[4px] transition-tactile cursor-pointer shrink-0 active:scale-[0.98] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40"
        >
          <ExpandIcon className="h-3 w-3" />
          <span>Ampliar</span>
        </button>
      </div>

      <div className="relative bg-[#0B0C0E] p-3 sm:p-4">
        <div className="relative overflow-hidden rounded-[6px] ring-1 ring-white/[0.06]">
          {children}
          <button
            type="button"
            data-expand-surface="true"
            onClick={onExpand}
            aria-label={`Abrir ${label} em tela ampliada`}
            className="absolute inset-0 z-10 cursor-zoom-in focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-white/40"
          >
            <span className="sr-only">Ampliar {label}</span>
          </button>
        </div>
      </div>
    </div>
  );
}

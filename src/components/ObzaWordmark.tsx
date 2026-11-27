import type { SVGProps } from "react";

interface ObzaWordmarkProps extends SVGProps<SVGSVGElement> {
  /** Optional accessible title override; defaults to 'OBZA' */
  title?: string;
}

/**
 * Pure mathematical vector wordmark for "OBZA".
 * Built with clean elliptical/circular SVG arcs, cubic Beziers, and sharp geometric lines
 * for razor-sharp rendering at any scale (from 14px header to full-bleed monumental display).
 */
export function ObzaWordmark({
  className = "w-full h-auto",
  title = "Obza",
  ...props
}: ObzaWordmarkProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 832 206"
      fill="currentColor"
      shapeRendering="geometricPrecision"
      role="img"
      aria-label={title}
      className={className}
      {...props}
    >
      <title>{title}</title>

      {/* O: geométrico com corte diagonal e raio estilizado */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M194 36.7A109 101.5 0 1 1 160 11.8L176.5 6.5L143 68L208 6.5ZM162.5 70.5A61 61 0 1 1 140 49.4L105 109.5Z"
      />

      {/* B: sólido geométrico com curvas Bézier suaves */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M247 6H366C402 6 417 26 417 52C417 75 407 90 392 97C414 104 426 122 426 149C426 181 405 201 372 201H247ZM292 41V85H348C365 85 373 76 373 63C373 50 365 41 348 41ZM292 118V164H354C373 164 381 155 381 141C381 127 373 118 354 118Z"
      />

      {/* Z: largo e geométrico com diagonais paralelas */}
      <path d="M448 6H604V39L504 165H608V201H445V167L545 41H448Z" />

      {/* A: geométrico com topo plano e travessa sólida */}
      <path
        fillRule="evenodd"
        clipRule="evenodd"
        d="M702 6H748L830 201H787L770 161H680L663 201H620ZM725 54L695 126H755Z"
      />
    </svg>
  );
}

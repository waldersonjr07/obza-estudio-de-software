import type { SVGProps } from "react";

interface ObzaLogoProps extends SVGProps<SVGSVGElement> {
  /** Optional accessible label when used standalone */
  title?: string;
}

/**
 * Geometric split-diamond symbol of OBZA extracted from public/use_obza/obza_logo.png.
 * Pure inline SVG without background or wordmark text.
 */
export function ObzaLogo({
  className = "h-7 w-auto",
  title,
  ...props
}: ObzaLogoProps) {
  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 540 754"
      fill="none"
      className={className}
      role={title ? "img" : undefined}
      aria-label={title}
      aria-hidden={title ? undefined : true}
      {...props}
    >
      {title ? <title>{title}</title> : null}
      <path d="M481 0L0 216L62 664Z" fill="#FFFFFF" />
      <path d="M478 101L540 523L64 754Z" fill="#FFFFFF" />
    </svg>
  );
}

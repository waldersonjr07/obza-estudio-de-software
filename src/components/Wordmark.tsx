"use client";

import { ObzaWordmark } from "./ObzaWordmark";
import { useBrandKit } from "./BrandKitProvider";

interface WordmarkProps {
  className?: string;
  as?: "div" | "p";
}

/**
 * Monumental edge-to-edge OBZA wordmark spanning 100% container width
 * from 360px mobile to desktop without horizontal overflow.
 * Right-click opens the Brand Kit SVG copy menu.
 */
export function Wordmark({ className = "", as: Tag = "div" }: WordmarkProps) {
  const { openBrandMenu } = useBrandKit();

  return (
    <Tag
      onContextMenu={openBrandMenu}
      className={`w-full overflow-hidden select-none ${className}`}
    >
      <ObzaWordmark className="w-full h-auto text-[#FFFFFF] block" />
    </Tag>
  );
}

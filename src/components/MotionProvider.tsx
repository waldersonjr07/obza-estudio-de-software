"use client";

import { MotionConfig } from "motion/react";
import { BrandKitProvider } from "./BrandKitProvider";

export function MotionProvider({ children }: { children: React.ReactNode }) {
  return (
    <MotionConfig reducedMotion="user">
      <BrandKitProvider>{children}</BrandKitProvider>
    </MotionConfig>
  );
}

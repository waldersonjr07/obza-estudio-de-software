export const OBZA_EASE: [number, number, number, number] = [0.22, 1, 0.36, 1];

export const OBZA_VIEWPORT = {
  once: true,
  amount: 0.2,
} as const;

export const HERO_TRANSITION = {
  duration: 0.5,
  ease: OBZA_EASE,
} as const;

export const SECTION_TRANSITION = {
  duration: 0.5,
  ease: OBZA_EASE,
} as const;

export const UI_TRANSITION = {
  duration: 0.32,
  ease: OBZA_EASE,
} as const;

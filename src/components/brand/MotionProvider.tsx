"use client";

import { MotionConfig } from "motion/react";

/** Las animaciones respetan "reducir movimiento" del sistema. */
export function MotionProvider({ children }: { children: React.ReactNode }) {
  return <MotionConfig reducedMotion="user">{children}</MotionConfig>;
}

"use client";

import { motion, useMotionValue, useSpring } from "framer-motion";
import { useEffect } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function CustomCursor() {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(-100);
  const y = useMotionValue(-100);
  const springX = useSpring(x, { stiffness: 500, damping: 38, mass: 0.18 });
  const springY = useSpring(y, { stiffness: 500, damping: 38, mass: 0.18 });

  useEffect(() => {
    if (
      reduceMotion ||
      window.matchMedia("(max-width: 767px), (pointer: coarse)").matches
    ) {
      return;
    }

    const move = (event: PointerEvent) => {
      x.set(event.clientX);
      y.set(event.clientY);
    };
    window.addEventListener("pointermove", move, { passive: true });
    return () => window.removeEventListener("pointermove", move);
  }, [reduceMotion, x, y]);

  if (reduceMotion) return null;

  return (
    <motion.span
      aria-hidden="true"
      className="custom-cursor"
      style={{ x: springX, y: springY }}
    />
  );
}

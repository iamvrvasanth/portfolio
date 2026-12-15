"use client";

import {
  motion,
  useMotionValue,
  useSpring,
  type HTMLMotionProps,
} from "framer-motion";
import type { PointerEvent } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

type MagneticLinkProps = Omit<HTMLMotionProps<"a">, "style"> & {
  variant?: "primary" | "outline";
};

export function MagneticLink({
  children,
  className = "",
  variant = "primary",
  onPointerMove,
  onPointerLeave,
  ...props
}: MagneticLinkProps) {
  const reduceMotion = useReducedMotion();
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  const springX = useSpring(x, { stiffness: 220, damping: 18, mass: 0.2 });
  const springY = useSpring(y, { stiffness: 220, damping: 18, mass: 0.2 });

  const move = (event: PointerEvent<HTMLAnchorElement>) => {
    onPointerMove?.(event);
    if (reduceMotion || event.pointerType !== "mouse") return;
    const bounds = event.currentTarget.getBoundingClientRect();
    x.set((event.clientX - bounds.left - bounds.width / 2) * 0.12);
    y.set((event.clientY - bounds.top - bounds.height / 2) * 0.12);
  };

  const reset = (event: PointerEvent<HTMLAnchorElement>) => {
    onPointerLeave?.(event);
    x.set(0);
    y.set(0);
  };

  return (
    <motion.a
      {...props}
      onPointerMove={move}
      onPointerLeave={reset}
      style={{ x: springX, y: springY }}
      className={`magnetic-link magnetic-link-${variant} ${className}`}
    >
      {children}
    </motion.a>
  );
}

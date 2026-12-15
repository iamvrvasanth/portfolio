"use client";

import Image from "next/image";
import { motion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";

type ParallaxPortraitProps = {
  src: string;
  alt: string;
  sizes: string;
};

export function ParallaxPortrait({ src, alt, sizes }: ParallaxPortraitProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const { scrollYProgress } = useScroll({
    target: frameRef,
    offset: ["start end", "end start"],
  });
  const y = useTransform(
    scrollYProgress,
    [0, 1],
    reduceMotion ? [0, 0] : [8, -8],
  );

  return (
    <div ref={frameRef} className="absolute inset-0 overflow-hidden">
      <motion.div
        className="absolute inset-x-0 -inset-y-3"
        style={{ y }}
        aria-hidden
      >
        <Image
          src={src}
          alt={alt}
          fill
          priority
          quality={75}
          sizes={sizes}
          className="object-cover object-[50%_32%]"
        />
      </motion.div>
      <span className="sr-only">{alt}</span>
    </div>
  );
}

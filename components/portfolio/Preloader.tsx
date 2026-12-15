"use client";

import gsap from "gsap";
import { useEffect, useRef } from "react";

import { portfolioContent } from "@/data/profile";

export function Preloader() {
  const overlayRef = useRef<HTMLDivElement>(null);
  const counterRef = useRef<HTMLSpanElement>(null);

  useEffect(() => {
    const overlay = overlayRef.current;
    const counter = counterRef.current;
    if (!overlay || !counter) return;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      overlay.remove();
      return;
    }

    const progress = { value: 0 };
    const timeline = gsap.timeline({
      delay: 0.15,
      onComplete: () => overlay.remove(),
    });

    timeline.to(progress, {
      value: 100,
      duration: 1.15,
      ease: "power3.out",
      onUpdate: () => {
        counter.textContent = `${Math.round(progress.value)}`;
      },
    });
    timeline.to(
      overlay,
      {
        scaleY: 0,
        transformOrigin: "top",
        duration: 0.8,
        ease: "power3.inOut",
      },
      "-=0.1",
    );

    return () => {
      timeline.kill();
    };
  }, []);

  return (
    <div
      ref={overlayRef}
      className="preloader bg-background fixed inset-0 z-[100] grid place-items-center"
      aria-hidden="true"
    >
      <div className="flex items-end gap-2 font-mono">
        <span ref={counterRef} className="text-5xl font-medium tabular-nums">
          0
        </span>
        <span className="text-muted-foreground mb-1 text-sm">
          {portfolioContent.preloader.countLabel}
        </span>
      </div>
      <span className="text-muted-foreground absolute bottom-8 left-8 font-mono text-xs tracking-[0.2em] uppercase">
        {portfolioContent.preloader.marker}
      </span>
      <span className="text-accent-secondary absolute right-8 bottom-8 font-mono text-xs">
        {portfolioContent.preloader.message}
      </span>
    </div>
  );
}

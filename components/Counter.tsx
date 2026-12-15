"use client";

import { useEffect, useRef, useState } from "react";

import { useReducedMotion } from "@/hooks/use-reduced-motion";
import { cn } from "@/lib/utils";

type CounterProps = {
  value: number;
  decimals?: number;
  prefix?: string;
  suffix?: string;
  /** If set, shown instead of interpolating prefix+value+suffix after animation. */
  displayValue?: string;
  durationMs?: number;
  className?: string;
};

function formatNumber(value: number, decimals: number): string {
  return value.toLocaleString("en-US", {
    minimumFractionDigits: decimals,
    maximumFractionDigits: decimals,
  });
}

export function Counter({
  value,
  decimals = 0,
  prefix = "",
  suffix = "",
  displayValue,
  durationMs = 1400,
  className,
}: CounterProps) {
  const reducedMotion = useReducedMotion();
  const ref = useRef<HTMLSpanElement>(null);
  const [current, setCurrent] = useState(reducedMotion ? value : 0);
  const [hasStarted, setHasStarted] = useState(false);
  const [done, setDone] = useState(reducedMotion);

  useEffect(() => {
    const node = ref.current;
    if (!node) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry?.isIntersecting) {
          setHasStarted(true);
          observer.disconnect();
        }
      },
      { threshold: 0.4 },
    );

    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!hasStarted) return;

    if (reducedMotion) {
      return;
    }

    let frame = 0;
    const start = performance.now();

    const tick = (now: number) => {
      const t = Math.min(1, (now - start) / durationMs);
      const eased = 1 - Math.pow(1 - t, 3);
      setCurrent(value * eased);
      if (t < 1) {
        frame = requestAnimationFrame(tick);
      } else {
        setCurrent(value);
        setDone(true);
      }
    };

    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [hasStarted, reducedMotion, value, durationMs]);

  const text =
    (reducedMotion || done) && displayValue
      ? displayValue
      : `${prefix}${formatNumber(current, decimals)}${suffix}`;

  return (
    <span
      ref={ref}
      className={cn("text-metric tabular-nums", className)}
      aria-label={
        displayValue ?? `${prefix}${formatNumber(value, decimals)}${suffix}`
      }
    >
      {text}
    </span>
  );
}

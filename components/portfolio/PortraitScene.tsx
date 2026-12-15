"use client";

import Image from "next/image";
import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";
import gsap from "gsap";
import { useEffect, useRef, type PointerEvent } from "react";

import { portfolioContent, profile } from "@/data/profile";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

export function PortraitScene() {
  const sceneRef = useRef<HTMLDivElement>(null);
  const reduceMotion = useReducedMotion();
  const pointerX = useMotionValue(0);
  const pointerY = useMotionValue(0);
  const springX = useSpring(pointerX, { stiffness: 90, damping: 22 });
  const springY = useSpring(pointerY, { stiffness: 90, damping: 22 });
  const glowX = useTransform(springX, (value) => value * 12);
  const glowY = useTransform(springY, (value) => value * 12);
  const ringsX = useTransform(springX, (value) => value * 20);
  const ringsY = useTransform(springY, (value) => value * 18);
  const wordmarkX = useTransform(springX, (value) => value * 28);
  const wordmarkY = useTransform(springY, (value) => value * 22);
  const subjectX = useTransform(springX, (value) => value * 8);
  const subjectY = useTransform(springY, (value) => value * 8);
  const subjectRotateX = useTransform(springY, (value) => value * -4);
  const subjectRotateY = useTransform(springX, (value) => value * 4);
  const chipsX = useTransform(springX, (value) => value * 34);
  const chipsY = useTransform(springY, (value) => value * 28);

  useEffect(() => {
    const scene = sceneRef.current;
    if (
      !scene ||
      reduceMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      const intro = gsap.timeline({ delay: 0.15 });

      intro.fromTo(
        "[data-portrait-ring-path]",
        { strokeDashoffset: 1600, opacity: 0.2 },
        {
          strokeDashoffset: 0,
          opacity: 0.72,
          duration: 0.9,
          stagger: 0.12,
          ease: "power3.out",
        },
      );
      intro.fromTo(
        "[data-portrait-wordmark]",
        { autoAlpha: 0, scale: 0.96 },
        {
          autoAlpha: 0.18,
          scale: 1,
          duration: 0.8,
          ease: "power3.out",
        },
        0.2,
      );
      intro.fromTo(
        "[data-portrait-reveal]",
        { clipPath: "inset(100% 0 0 0)", yPercent: 10 },
        {
          clipPath: "inset(0% 0 0 0)",
          yPercent: 0,
          duration: 0.9,
          ease: "power3.out",
        },
        1.03,
      );
      intro.fromTo(
        "[data-portrait-chip]",
        { autoAlpha: 0, scale: 0.84, y: 16 },
        {
          autoAlpha: 1,
          scale: 1,
          y: 0,
          duration: 0.4,
          stagger: 0.1,
          ease: "back.out(1.7)",
        },
        1.95,
      );

      gsap.to('[data-portrait-ring="outer"]', {
        rotation: 360,
        duration: 58,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });
      gsap.to('[data-portrait-ring="inner"]', {
        rotation: -360,
        duration: 46,
        repeat: -1,
        ease: "none",
        transformOrigin: "50% 50%",
      });
      gsap.utils
        .toArray<HTMLElement>("[data-portrait-chip]")
        .forEach((chip, index) => {
          gsap.to(chip, {
            y: -6,
            delay: 2.8 + index * 0.12,
            duration: 2.4 + index * 0.18,
            repeat: -1,
            yoyo: true,
            ease: "sine.inOut",
          });
        });
    }, scene);

    return () => context.revert();
  }, [reduceMotion]);

  const handlePointerMove = (event: PointerEvent<HTMLDivElement>) => {
    if (
      reduceMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      event.pointerType !== "mouse" ||
      !window.matchMedia("(min-width: 1024px)").matches
    ) {
      return;
    }

    const bounds = event.currentTarget.getBoundingClientRect();
    pointerX.set(((event.clientX - bounds.left) / bounds.width - 0.5) * 2);
    pointerY.set(((event.clientY - bounds.top) / bounds.height - 0.5) * 2);
  };

  const resetPointer = () => {
    if (
      reduceMotion ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }
    pointerX.set(0);
    pointerY.set(0);
  };

  return (
    <div
      ref={sceneRef}
      data-shared-portrait
      className="portrait-scene"
      onPointerMove={handlePointerMove}
      onPointerLeave={resetPointer}
    >
      <motion.div
        aria-hidden="true"
        className="portrait-glow"
        style={{ x: glowX, y: glowY }}
      />

      <motion.div
        aria-hidden="true"
        className="portrait-orbits-depth"
        style={{ x: ringsX, y: ringsY }}
      >
        <div data-portrait-orbits className="portrait-orbits">
          <svg viewBox="0 0 500 700" preserveAspectRatio="none">
            <g data-portrait-ring="outer">
              <ellipse
                data-portrait-ring-path
                cx="250"
                cy="350"
                rx="220"
                ry="325"
                strokeDasharray="1600"
              />
              <circle cx="250" cy="25" r="5" />
            </g>
            <g data-portrait-ring="inner">
              <ellipse
                data-portrait-ring-path
                cx="250"
                cy="350"
                rx="185"
                ry="285"
                strokeDasharray="1600"
              />
              <circle cx="65" cy="350" r="4" />
            </g>
          </svg>
        </div>
      </motion.div>

      <motion.div
        aria-hidden="true"
        className="portrait-wordmark-depth"
        style={{ x: wordmarkX, y: wordmarkY }}
      >
        <span data-portrait-wordmark className="portrait-wordmark">
          DATA
        </span>
      </motion.div>

      <motion.div
        className="portrait-subject-depth"
        style={{
          x: subjectX,
          y: subjectY,
          rotateX: subjectRotateX,
          rotateY: subjectRotateY,
          transformPerspective: 1100,
        }}
      >
        <div data-portrait-reveal className="portrait-reveal">
          <Image
            src={profile.photoPath}
            alt={portfolioContent.hero.portraitAlt}
            width={2048}
            height={2048}
            preload
            sizes="(min-width: 1024px) 100vw, 200vw"
            className="portrait-image"
          />
        </div>
      </motion.div>

      <div
        aria-hidden="true"
        data-portrait-frame
        className="portrait-frame-morph"
      />

      <motion.div
        className="portrait-chips"
        role="list"
        aria-label="Featured skills"
        style={{ x: chipsX, y: chipsY }}
      >
        {portfolioContent.hero.chips.map((chip, index) => (
          <span
            key={chip}
            data-portrait-chip
            className={`portrait-chip portrait-chip-${index + 1}`}
            role="listitem"
          >
            {chip}
          </span>
        ))}
      </motion.div>
    </div>
  );
}

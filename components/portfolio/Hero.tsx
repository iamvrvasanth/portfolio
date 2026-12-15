"use client";

import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowDown, ArrowUpRight, MoveDownRight } from "lucide-react";
import { useEffect, useRef } from "react";

import { profile, portfolioContent } from "@/data/profile";
import { MagneticLink } from "@/components/portfolio/MagneticLink";
import { PortraitScene } from "@/components/portfolio/PortraitScene";
import { useReducedMotion } from "@/hooks/use-reduced-motion";

gsap.registerPlugin(ScrollTrigger);

const ABOUT_PORTRAIT_SCALE = 0.85;
const ABOUT_PORTRAIT_STICKY_TOP = 0.18;

function RevealedLine({
  text,
  delay,
  gradient = false,
}: {
  text: string;
  delay: number;
  gradient?: boolean;
}) {
  const reduceMotion = useReducedMotion();

  return (
    <span
      className={`block overflow-hidden pb-[0.08em] ${gradient ? "text-gradient" : ""}`}
    >
      <span className="inline-flex">
        {Array.from(text).map((letter, index) => (
          <motion.span
            key={`${letter}-${index}`}
            aria-hidden="true"
            className="inline-block"
            initial={reduceMotion ? false : { opacity: 0, y: "0.8em" }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              duration: reduceMotion ? 0 : 0.7,
              delay: reduceMotion ? 0 : delay + index * 0.018,
              ease: [0.22, 1, 0.36, 1],
            }}
          >
            {letter === " " ? "\u00a0" : letter}
          </motion.span>
        ))}
      </span>
    </span>
  );
}

export function Hero() {
  const rootRef = useRef<HTMLElement>(null);
  const reduceMotion = useReducedMotion();

  useEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const story = root.closest<HTMLElement>("[data-portrait-story]");
    const images = story ? Array.from(story.querySelectorAll("img")) : [];
    const pendingImages = new Set(images.filter((image) => !image.complete));
    const imageLoadHandlers = new Map<HTMLImageElement, () => void>();
    let active = true;
    let fontsReady = document.fonts.status === "loaded";

    const refreshAfterAssets = () => {
      if (active && fontsReady && pendingImages.size === 0) {
        ScrollTrigger.refresh();
      }
    };

    pendingImages.forEach((image) => {
      const handleImageSettled = () => {
        pendingImages.delete(image);
        refreshAfterAssets();
      };
      imageLoadHandlers.set(image, handleImageSettled);
      image.addEventListener("load", handleImageSettled, { once: true });
      image.addEventListener("error", handleImageSettled, { once: true });
    });

    void document.fonts.ready.then(() => {
      fontsReady = true;
      refreshAfterAssets();
    });

    const context = gsap.context(() => {
      if (
        !reduceMotion &&
        !window.matchMedia("(prefers-reduced-motion: reduce)").matches
      ) {
        const mm = gsap.matchMedia();
        mm.add("(min-width: 768px)", () => {
          gsap.to('[data-hero-layer="mesh"]', {
            yPercent: 8,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to('[data-hero-layer="grid"]', {
            yPercent: 18,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to('[data-hero-layer="shapes"]', {
            yPercent: 32,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
          gsap.to('[data-hero-layer="headline"]', {
            yPercent: 46,
            ease: "none",
            scrollTrigger: {
              trigger: root,
              start: "top top",
              end: "bottom top",
              scrub: true,
            },
          });
        });

        mm.add(
          "(min-width: 1024px) and (prefers-reduced-motion: no-preference)",
          () => {
            const about = story?.querySelector<HTMLElement>("#about");
            const sourceSlot = root.querySelector<HTMLElement>(
              "[data-hero-portrait-anchor]",
            );
            const targetSlot = about?.querySelector<HTMLElement>(
              "[data-about-portrait-anchor]",
            );
            const portrait = root.querySelector<HTMLElement>(
              "[data-shared-portrait]",
            );
            if (!about || !sourceSlot || !targetSlot || !portrait) return;

            const layoutPortrait = () => {
              const heroRect = root.getBoundingClientRect();
              const sourceRect = sourceSlot.getBoundingClientRect();
              gsap.set(portrait, {
                width: sourceRect.width,
                height: sourceRect.height,
                x: sourceRect.left - heroRect.left,
                y: sourceRect.top - heroRect.top,
                scale: 1,
                transformOrigin: "top left",
              });
            };

            layoutPortrait();

            gsap.to(portrait, {
              x: () => {
                const heroRect = root.getBoundingClientRect();
                const sourceRect = sourceSlot.getBoundingClientRect();
                const targetRect = targetSlot.getBoundingClientRect();
                return (
                  targetRect.left +
                  targetRect.width / 2 -
                  (sourceRect.width * ABOUT_PORTRAIT_SCALE) / 2 -
                  heroRect.left
                );
              },
              y: () =>
                root.offsetHeight +
                window.innerHeight * ABOUT_PORTRAIT_STICKY_TOP,
              scale: ABOUT_PORTRAIT_SCALE,
              ease: "none",
              scrollTrigger: {
                trigger: root,
                start: "top top",
                endTrigger: about,
                end: "top top",
                scrub: true,
                invalidateOnRefresh: true,
              },
            });

            gsap.fromTo(
              portrait,
              {
                y: () =>
                  root.offsetHeight +
                  window.innerHeight * ABOUT_PORTRAIT_STICKY_TOP,
              },
              {
                y: () =>
                  root.offsetHeight +
                  about.offsetHeight +
                  window.innerHeight * ABOUT_PORTRAIT_STICKY_TOP,
                ease: "none",
                immediateRender: false,
                scrollTrigger: {
                  trigger: about,
                  start: "top top",
                  end: "bottom top",
                  scrub: true,
                  invalidateOnRefresh: true,
                },
              },
            );

            const refreshAfterResize = () => {
              layoutPortrait();
              ScrollTrigger.refresh();
            };
            window.addEventListener("resize", refreshAfterResize);
            return () =>
              window.removeEventListener("resize", refreshAfterResize);
          },
        );
      }
    }, root);

    refreshAfterAssets();

    return () => {
      active = false;
      imageLoadHandlers.forEach((handler, image) => {
        image.removeEventListener("load", handler);
        image.removeEventListener("error", handler);
      });
      context.revert();
    };
  }, [reduceMotion]);

  return (
    <section
      ref={rootRef}
      id="hero"
      className="hero-section relative isolate grid min-h-[100svh]"
    >
      <div
        data-hero-layer="mesh"
        aria-hidden="true"
        className="hero-mesh pointer-events-none absolute inset-0"
      />
      <div
        data-hero-layer="grid"
        aria-hidden="true"
        className="hero-grid pointer-events-none absolute inset-0"
      />
      <div
        data-hero-layer="shapes"
        aria-hidden="true"
        className="hero-shapes pointer-events-none absolute inset-0"
      >
        <span className="hero-shape hero-shape-one" />
        <span className="hero-shape hero-shape-two" />
      </div>

      <div className="relative z-10 mx-auto grid w-full max-w-7xl grid-cols-4 items-center gap-12 px-5 pt-32 pb-20 md:grid-cols-8 md:px-8 lg:grid-cols-12 lg:px-12 lg:pt-20 lg:pb-3">
        <div className="col-span-4 md:col-span-8 lg:col-span-8">
          <motion.p
            className="section-kicker mb-8 flex items-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: 0.2 }}
          >
            <span className="bg-secondary h-px w-8" />
            {portfolioContent.hero.eyebrow}
          </motion.p>

          <h1
            data-hero-layer="headline"
            aria-label={portfolioContent.hero.headline.join(" ")}
            className="font-heading text-[clamp(2.8rem,5.4vw,6rem)] leading-[0.9] font-medium tracking-[-0.075em]"
          >
            {portfolioContent.hero.headline.map((line, index) => (
              <RevealedLine
                key={line}
                text={line}
                delay={0.28 + index * 0.38}
                gradient={index === 1}
              />
            ))}
          </h1>

          <motion.p
            className="text-muted-foreground mt-8 max-w-xl text-base leading-7 sm:text-lg sm:leading-8"
            initial={reduceMotion ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.7, delay: 1.2 }}
          >
            {portfolioContent.hero.description}
          </motion.p>

          <motion.div
            className="mt-9 flex flex-wrap items-center gap-3"
            initial={reduceMotion ? false : { opacity: 0, y: 14 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: 1.35 }}
          >
            <MagneticLink href="#projects" className="group">
              <span>{portfolioContent.hero.primaryAction}</span>
              <ArrowUpRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </MagneticLink>
            <MagneticLink
              href={`mailto:${profile.email}`}
              variant="outline"
              className="group"
            >
              <span>{portfolioContent.hero.secondaryAction}</span>
              <MoveDownRight className="size-4 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5" />
            </MagneticLink>
          </motion.div>

          <motion.a
            href="#about"
            className="text-muted-foreground hover:text-foreground mt-10 inline-flex items-center gap-3 text-xs transition-colors sm:mt-14"
            initial={reduceMotion ? false : { opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: reduceMotion ? 0 : 0.6, delay: 1.6 }}
          >
            <span className="border-border flex size-8 items-center justify-center rounded-full border">
              <ArrowDown className="size-3.5" />
            </span>
            {portfolioContent.hero.scrollLabel}
          </motion.a>
        </div>

        <div className="col-span-4 md:col-span-8 lg:col-span-4">
          <div
            data-hero-portrait-anchor
            className="hero-portrait-slot mx-auto max-w-[520px] lg:max-w-none"
          >
            <PortraitScene />
          </div>
          <p className="hero-status-pill mx-auto mt-3 w-fit max-w-full">
            <span className="bg-secondary size-1.5 shrink-0 rounded-full" />
            {profile.statusPill}
          </p>
        </div>
      </div>
    </section>
  );
}

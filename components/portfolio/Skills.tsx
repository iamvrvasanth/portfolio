"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";

import { Container } from "@/components/Container";
import { portfolioContent, profile } from "@/data/profile";

function Marquee({
  items,
  direction,
}: {
  items: readonly string[];
  direction: "left" | "right";
}) {
  const trackRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const track = trackRef.current;
    if (
      !track ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const tween =
      direction === "left"
        ? gsap.to(track, {
            xPercent: -50,
            duration: 32,
            repeat: -1,
            ease: "none",
          })
        : gsap.fromTo(
            track,
            { xPercent: -50 },
            { xPercent: 0, duration: 36, repeat: -1, ease: "none" },
          );
    return () => {
      tween.kill();
      gsap.set(track, { clearProps: "transform" });
    };
  }, [direction]);

  return (
    <>
      <p className="sr-only">{items.join(", ")}</p>
      <div className="marquee-viewport overflow-hidden" aria-hidden="true">
      <div
        ref={trackRef}
        className="marquee-track flex items-center gap-3 py-2"
      >
        {[0, 1].map((copy) => (
          <div
            key={copy}
            className={`marquee-copy flex items-center gap-3 ${copy === 1 ? "marquee-clone" : ""}`}
            aria-hidden={copy === 1}
          >
            {items.map((item) => (
              <span key={`${copy}-${item}`} className="marquee-chip">
                <span className="bg-secondary size-1.5 rounded-full" />
                {item}
              </span>
            ))}
          </div>
        ))}
      </div>
      </div>
    </>
  );
}

function SkillSpotlight({
  group,
}: {
  group: (typeof portfolioContent.skills.bento)[number];
}) {
  const spotlightRef = useRef<HTMLSpanElement>(null);
  const skills = profile.skills.filter(
    (skill) => skill.category === group.category,
  );

  const moveSpotlight = (event: React.PointerEvent<HTMLElement>) => {
    if (
      event.pointerType !== "mouse" ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches ||
      !spotlightRef.current
    ) {
      return;
    }
    const bounds = event.currentTarget.getBoundingClientRect();
    gsap.to(spotlightRef.current, {
      x: event.clientX - bounds.left,
      y: event.clientY - bounds.top,
      opacity: 1,
      duration: 0.28,
      ease: "power3.out",
    });
  };

  const resetSpotlight = () => {
    if (spotlightRef.current) {
      gsap.to(spotlightRef.current, { opacity: 0, duration: 0.25 });
    }
  };

  return (
    <article
      onPointerMove={moveSpotlight}
      onPointerLeave={resetSpotlight}
      className="skill-bento-card group border-border bg-card/60 relative isolate min-h-52 overflow-hidden rounded-3xl border p-6 sm:p-8"
    >
      <span ref={spotlightRef} aria-hidden="true" className="bento-spotlight" />
      <div className="relative z-10 flex h-full flex-col">
        <div className="mb-auto flex items-start justify-between gap-4">
          <div>
            <h3 className="font-heading text-xl font-medium tracking-tight">
              {group.title}
            </h3>
            <p className="text-muted-foreground mt-2 max-w-xs text-sm leading-6">
              {group.description}
            </p>
          </div>
          <span className="text-muted-foreground font-mono text-xs">
            {String(skills.length).padStart(2, "0")}
          </span>
        </div>
        <div className="mt-8 flex flex-wrap gap-2">
          {skills.slice(0, 8).map((skill) => (
            <span key={skill.id} className="skill-tag">
              {skill.name}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}

export function Skills() {
  return (
    <section
      id="skills"
      className="section-wrap border-border/70 overflow-hidden border-t"
    >
      <Container>
        <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12 lg:items-end">
          <div className="col-span-4 md:col-span-6 lg:col-span-7">
            <p className="section-kicker">{portfolioContent.skills.kicker}</p>
            <h2 className="font-heading mt-5 max-w-3xl text-3xl leading-tight tracking-[-0.055em] sm:text-5xl">
              {portfolioContent.skills.title}
            </h2>
          </div>
          <p className="text-muted-foreground col-span-4 max-w-md text-sm leading-7 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9">
            {portfolioContent.skills.description}
          </p>
        </div>

        <div className="mt-12 space-y-1">
          <Marquee
            items={portfolioContent.skills.firstMarquee}
            direction="left"
          />
          <Marquee
            items={portfolioContent.skills.secondMarquee}
            direction="right"
          />
        </div>

        <div className="mt-12 grid grid-cols-4 gap-3 md:grid-cols-8 lg:grid-cols-12 lg:gap-4">
          {portfolioContent.skills.bento.map((group, index) => (
            <div
              key={group.title}
              className={
                index === 0
                  ? "col-span-4 md:col-span-4 lg:col-span-7"
                  : index === 1
                    ? "col-span-4 md:col-span-4 lg:col-span-5"
                    : index === 2
                      ? "col-span-4 md:col-span-4 lg:col-span-5"
                      : "col-span-4 md:col-span-4 lg:col-span-7"
              }
            >
              <SkillSpotlight group={group} />
            </div>
          ))}
        </div>
      </Container>
    </section>
  );
}

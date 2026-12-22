"use client";

import { useRef, useState } from "react";
import gsap from "gsap";

import { Container } from "@/components/Container";
import { portfolioContent, profile, type SkillTier } from "@/data/profile";
import { cn } from "@/lib/utils";

type TierFilter = "all" | SkillTier;

const tierOptions: { id: TierFilter; label: string }[] = [
  { id: "all", label: "All tiers" },
  { id: 1, label: "Built with" },
  { id: 2, label: "Working knowledge" },
  { id: 3, label: "Learning" },
];

function Marquee({
  items,
  direction,
}: {
  items: readonly string[];
  direction: "left" | "right";
}) {
  return (
    <>
      <p className="sr-only">{items.join(", ")}</p>
      <div className="marquee-viewport overflow-hidden" aria-hidden="true">
        <div
          className={cn(
            "marquee-track gap-3 py-1.5",
            direction === "left" ? "marquee-track-left" : "marquee-track-right",
          )}
        >
          {[0, 1].map((copy) => (
            <div
              key={copy}
              className={cn(
                "flex items-center gap-3 pr-3",
                copy === 1 && "marquee-clone",
              )}
              aria-hidden={copy === 1}
            >
              {items.map((item) => (
                <span key={`${copy}-${item}`} className="marquee-chip">
                  <span className="bg-accent-secondary size-1.5 rounded-full" />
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
  tierFilter,
}: {
  group: (typeof portfolioContent.skills.bento)[number];
  tierFilter: TierFilter;
}) {
  const spotlightRef = useRef<HTMLSpanElement>(null);
  const skills = profile.skills.filter(
    (skill) =>
      skill.category === group.category &&
      (tierFilter === "all" || skill.tier === tierFilter),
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
      className="skill-bento-card border-border relative isolate flex h-full min-h-[16.5rem] flex-col overflow-hidden rounded-3xl border p-6 sm:p-7"
    >
      <span ref={spotlightRef} aria-hidden="true" className="bento-spotlight" />
      <div className="relative z-10 flex h-full flex-col">
        <div>
          <h3 className="font-heading text-xl font-medium tracking-tight">
            {group.title}
          </h3>
          <p className="text-muted-foreground mt-2 text-sm leading-6">
            {group.description}
          </p>
        </div>
        <div className="mt-auto flex flex-wrap gap-2 pt-7">
          {skills.length ? (
            skills.map((skill) => (
              <span
                key={skill.id}
                title={skill.tierLabel}
                className={cn(
                  "skill-tag",
                  skill.tier === 1 && "text-foreground border-border",
                )}
              >
                {skill.tier === 1 ? (
                  <span
                    className="bg-accent-secondary size-1.5 rounded-full"
                    aria-hidden="true"
                  />
                ) : null}
                {skill.name}
              </span>
            ))
          ) : (
            <p className="text-muted-foreground text-xs">
              No items in this tier for {group.title}.
            </p>
          )}
        </div>
      </div>
    </article>
  );
}

export function Skills() {
  const [tierFilter, setTierFilter] = useState<TierFilter>("all");

  return (
    <section
      id="skills"
      className="section-wrap border-border w-full overflow-hidden border-t"
    >
      <Container>
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="section-kicker">{portfolioContent.skills.kicker}</p>
            <h2 className="font-heading text-section mt-4 max-w-3xl text-balance">
              {portfolioContent.skills.title}
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-5 lg:justify-self-end">
            <p className="text-muted-foreground max-w-md text-sm leading-7">
              {portfolioContent.skills.description}
            </p>
            <div
              className="flex flex-wrap gap-2"
              role="group"
              aria-label="Filter skills by experience tier"
            >
              {tierOptions.map((option) => (
                <button
                  key={String(option.id)}
                  type="button"
                  onClick={() => setTierFilter(option.id)}
                  aria-pressed={tierFilter === option.id}
                  className={cn(
                    "min-h-9 rounded-full border px-3.5 text-xs font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97]",
                    tierFilter === option.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground",
                  )}
                >
                  {option.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        <div className="mt-10 space-y-1">
          <Marquee
            items={portfolioContent.skills.firstMarquee}
            direction="left"
          />
          <Marquee
            items={portfolioContent.skills.secondMarquee}
            direction="right"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-4">
          {portfolioContent.skills.bento.map((group) => (
            <SkillSpotlight
              key={group.title}
              group={group}
              tierFilter={tierFilter}
            />
          ))}
        </div>

        <div className="text-muted-foreground mt-6 flex flex-wrap items-center gap-6 text-xs">
          <span className="inline-flex items-center gap-2">
            <span
              className="bg-accent-secondary size-1.5 rounded-full"
              aria-hidden="true"
            />
            Dot indicates built in shipped portfolio projects
          </span>
          <span>Languages: Python · SQL · TypeScript · JavaScript · C/C++ · Java</span>
        </div>
      </Container>
    </section>
  );
}

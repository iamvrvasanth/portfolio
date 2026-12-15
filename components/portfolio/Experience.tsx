"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

import { Container } from "@/components/Container";
import { portfolioContent, profile } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const timeline = [
    ...profile.education.map((item) => ({
      id: item.id,
      title: item.degree,
      organization: item.school,
      date: item.endLabel,
      description: item.highlight
        ? `${item.highlight} · ${portfolioContent.experience.gradeLabel} ${item.cgpa}`
        : `${portfolioContent.experience.gradeLabel} ${item.cgpa}`,
      kind: portfolioContent.experience.educationLabel,
    })),
    ...profile.experience.map((item) => ({
      id: item.id,
      title: item.role,
      organization: item.company,
      date: `${item.start} — ${item.end}`,
      description: item.bullets[0],
      kind: portfolioContent.experience.experienceLabel,
    })),
  ];

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap.fromTo(
        "[data-timeline-line]",
        { scaleY: 0 },
        {
          scaleY: 1,
          transformOrigin: "top",
          ease: "none",
          scrollTrigger: {
            trigger: "[data-timeline]",
            start: "top 68%",
            end: "bottom 70%",
            scrub: true,
          },
        },
      );
      gsap.fromTo(
        "[data-timeline-item]",
        { opacity: 0.25, y: 18 },
        {
          opacity: 1,
          y: 0,
          stagger: 0.12,
          duration: 0.7,
          ease: "power3.out",
          scrollTrigger: {
            trigger: "[data-timeline]",
            start: "top 72%",
            end: "bottom 75%",
            scrub: 0.5,
          },
        },
      );
    }, section);

    return () => context.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      id="experience"
      className="section-wrap border-border/70 border-t"
    >
      <Container>
        <div className="grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
          <div className="col-span-4 md:col-span-3">
            <p className="section-kicker">
              {portfolioContent.experience.kicker}
            </p>
            <h2 className="font-heading mt-5 text-3xl leading-tight tracking-[-0.055em] sm:text-5xl">
              {portfolioContent.experience.title}
            </h2>
            <p className="text-muted-foreground mt-5 max-w-sm text-sm leading-7">
              {portfolioContent.experience.description}
            </p>
          </div>

          <div className="col-span-4 md:col-span-5 md:col-start-4 lg:col-span-7 lg:col-start-6">
            <div data-timeline className="relative space-y-0">
              <span
                data-timeline-line
                aria-hidden="true"
                className="timeline-line from-primary to-secondary absolute top-3 bottom-4 left-[5px] w-px origin-top bg-gradient-to-b"
              />
              {timeline.map((item) => (
                <article
                  key={item.id}
                  data-timeline-item
                  className="border-border relative grid grid-cols-[24px_1fr] gap-5 border-b py-7 first:pt-0 last:border-0"
                >
                  <span className="timeline-dot border-secondary bg-background relative z-10 mt-1.5 size-[11px] rounded-full border shadow-[0_0_16px_var(--glow-secondary)]" />
                  <div className="grid gap-3 sm:grid-cols-[1fr_auto]">
                    <div>
                      <p className="section-kicker !text-[0.58rem]">
                        {item.kind}
                      </p>
                      <h3 className="font-heading mt-2 text-xl font-medium">
                        {item.title}
                      </h3>
                      <p className="text-muted-foreground mt-1 text-sm">
                        {item.organization}
                      </p>
                      <p className="text-muted-foreground mt-3 max-w-lg text-sm leading-6">
                        {item.description}
                      </p>
                    </div>
                    <p className="text-muted-foreground font-mono text-[0.65rem] sm:text-right">
                      {item.date}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

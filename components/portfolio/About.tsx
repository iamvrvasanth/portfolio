"use client";

import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { useEffect, useRef } from "react";

import { Container } from "@/components/Container";
import { portfolioContent, profile } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function About() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const section = sectionRef.current;
    if (
      !section ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const context = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>("[data-about-line]").forEach((line) => {
        gsap.fromTo(
          line,
          { opacity: 0.24 },
          {
            opacity: 1,
            ease: "none",
            scrollTrigger: {
              trigger: line,
              start: "top 78%",
              end: "top 42%",
              scrub: true,
            },
          },
        );
      });
    }, section);

    return () => context.revert();
  }, []);

  const aboutLines = [
    portfolioContent.about.lead,
    ...profile.about.split(/(?<=[.!?])\s+/),
    portfolioContent.about.closing,
  ];

  return (
    <section
      ref={sectionRef}
      id="about"
      className="section-wrap border-border/70 border-t"
    >
      <Container className="grid grid-cols-4 gap-12 md:grid-cols-8 lg:grid-cols-12 lg:gap-16">
        <div className="hidden lg:col-span-5 lg:block">
          <div
            data-about-portrait-anchor
            aria-hidden="true"
            className="about-portrait-anchor lg:sticky lg:top-[18vh]"
          />
        </div>

        <div className="col-span-4 md:col-span-8 lg:col-span-6 lg:col-start-7">
          <p className="section-kicker">{portfolioContent.about.kicker}</p>
          <h2 className="font-heading mt-5 max-w-2xl text-3xl leading-tight tracking-[-0.055em] sm:text-5xl">
            {portfolioContent.about.title}
          </h2>
          <div className="mt-10 space-y-6">
            {aboutLines.map((line, index) => (
              <p
                key={`${index}-${line.slice(0, 20)}`}
                data-about-line
                className="text-foreground/75 max-w-2xl text-lg leading-8 sm:text-xl sm:leading-9"
              >
                {line}
              </p>
            ))}
          </div>

          <div className="border-border mt-14 border-t pt-7">
            <p className="section-kicker">
              {portfolioContent.about.educationLabel}
            </p>
            <div className="mt-5 space-y-6">
              {profile.education.map((item) => (
                <article
                  key={item.id}
                  className="grid gap-2 sm:grid-cols-[1fr_auto]"
                >
                  <div>
                    <h3 className="font-heading text-lg font-medium">
                      {item.degree}
                    </h3>
                    <p className="text-muted-foreground mt-1 text-sm">
                      {item.school}
                    </p>
                  </div>
                  <p className="text-muted-foreground font-mono text-xs sm:text-right">
                    {item.endLabel}
                    <br />
                    {portfolioContent.about.gradeLabel} {item.cgpa}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>
      </Container>
    </section>
  );
}

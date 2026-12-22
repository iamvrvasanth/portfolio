import Link from "next/link";
import { ArrowDown, ArrowUpRight, FolderGit, Link2 } from "lucide-react";

import { Container } from "@/components/Container";
import { PortraitScene } from "@/components/portfolio/PortraitScene";
import { portfolioContent, profile } from "@/data/profile";

const heroProof = [
  { label: "Verified tests", value: "77 + 92", detail: "Student Agent & HRONE" },
  { label: "PII stripped before AI", value: "38,735", detail: "0 identifiers exposed" },
  { label: "Emotion macro F1", value: "0.82", detail: "Full Sentiment AI" },
  { label: "Churn ROC-AUC", value: "0.74", detail: "7,043 customer records" },
];

export function Hero() {
  return (
    <section
      id="hero"
      className="hero-section relative isolate flex min-h-[100dvh] w-full flex-col overflow-hidden"
    >
      <div
        aria-hidden="true"
        className="bg-grid-architectural pointer-events-none absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="hero-mesh pointer-events-none absolute inset-0"
      />

      <Container className="relative z-10 flex flex-1 flex-col pt-20 pb-5 sm:pt-24 lg:pt-20">
        <div className="grid flex-1 grid-cols-1 items-end gap-8 lg:grid-cols-12 lg:gap-12">
          {/* Left editorial column */}
          <div className="flex flex-col justify-center pb-2 lg:col-span-7 lg:self-center lg:py-6">
            <p className="section-kicker mb-5 flex items-center gap-3">
              <span
                className="bg-accent-secondary h-px w-8"
                aria-hidden="true"
              />
              {portfolioContent.hero.eyebrow}
            </p>

            <h1
              aria-label={portfolioContent.hero.headline.join(" ")}
              className="font-heading text-[clamp(2.75rem,6vw,5.5rem)] leading-[0.96] font-medium tracking-[-0.045em]"
            >
              {portfolioContent.hero.headline.map((line, index) => (
                <span
                  key={line}
                  className={`block ${index === 1 ? "text-gradient" : "text-foreground"}`}
                >
                  {line}
                </span>
              ))}
            </h1>

            <p className="text-muted-foreground mt-6 max-w-2xl text-base leading-7 text-pretty sm:text-lg sm:leading-8">
              {portfolioContent.hero.description}
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="magnetic-link magnetic-link-primary group"
              >
                <span>{portfolioContent.hero.primaryAction}</span>
                <ArrowUpRight
                  className="size-4 transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  aria-hidden="true"
                />
              </a>
              <a
                href="#contact"
                className="magnetic-link magnetic-link-outline"
              >
                <span>{portfolioContent.hero.secondaryAction}</span>
              </a>
            </div>

            <div className="mt-7 flex flex-wrap items-center gap-5 text-sm">
              <a
                href={profile.github}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 transition-colors"
              >
                <FolderGit className="size-4" aria-hidden="true" />
                github.com/{profile.githubUsername}
              </a>
              <a
                href={profile.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 transition-colors"
              >
                <Link2 className="size-4" aria-hidden="true" />
                LinkedIn
              </a>
              <span className="text-muted-foreground hidden sm:inline">·</span>
              <span className="text-muted-foreground hidden sm:inline">
                {profile.location}
              </span>
            </div>
          </div>

          {/* Right portrait column — grounded to bottom edge */}
          <div className="relative flex items-end justify-center lg:col-span-5 lg:justify-end">
            <PortraitScene />
          </div>
        </div>

        {/* Full-width verified proof rail at bottom of fold */}
        <div className="border-border relative z-20 mt-auto grid grid-cols-2 gap-4 border-t pt-5 sm:grid-cols-4 lg:gap-8">
          {heroProof.map((item) => (
            <div key={item.label} className="space-y-0.5">
              <p className="font-heading text-foreground text-xl font-medium tracking-tight tabular-nums sm:text-2xl">
                {item.value}
              </p>
              <p className="text-foreground/85 text-xs font-medium">
                {item.label}
              </p>
              <p className="text-muted-foreground text-xs">{item.detail}</p>
            </div>
          ))}
        </div>

        <div className="mt-4 flex items-center justify-between">
          <a
            href="#about"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2.5 text-xs font-medium transition-colors"
          >
            <span className="border-border flex size-8 items-center justify-center rounded-full border">
              <ArrowDown className="size-3.5" aria-hidden="true" />
            </span>
            {portfolioContent.hero.scrollLabel}
          </a>
          <Link
            href="/projects"
            className="text-muted-foreground hover:text-foreground font-mono text-[0.7rem] tracking-[0.14em] uppercase transition-colors"
          >
            7 Case Studies →
          </Link>
        </div>
      </Container>
    </section>
  );
}

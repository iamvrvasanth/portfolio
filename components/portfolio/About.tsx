import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/Container";
import { Counter } from "@/components/Counter";
import { portfolioContent, profile } from "@/data/profile";

const aboutParagraphs = [
  portfolioContent.about.lead,
  profile.about,
  portfolioContent.about.closing,
];

export function About() {
  return (
    <section
      id="about"
      className="section-wrap border-border w-full border-t"
    >
      <Container className="space-y-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="space-y-6 lg:col-span-5">
            <p className="section-kicker">{portfolioContent.about.kicker}</p>
            <h2 className="font-heading text-section text-balance">
              {portfolioContent.about.title}
            </h2>
            <p className="text-muted-foreground font-mono text-xs tracking-[0.12em] uppercase">
              {profile.location} · Graduating 2027
            </p>
          </div>

          <div className="space-y-5 lg:col-span-7">
            {aboutParagraphs.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? "text-foreground max-w-[68ch] text-xl leading-8 font-medium text-pretty sm:text-2xl sm:leading-9"
                    : idx === 2
                      ? "text-accent-secondary font-mono text-sm font-medium tracking-wide"
                      : "text-muted-foreground max-w-[68ch] text-base leading-8 text-pretty sm:text-lg sm:leading-8"
                }
              >
                {paragraph}
              </p>
            ))}

            {/* How I work */}
            <div className="grid grid-cols-1 gap-4 pt-6 sm:grid-cols-3">
              {profile.howIWork.map((item, idx) => (
                <article
                  key={item.id}
                  className="border-border bg-card flex h-full flex-col rounded-2xl border p-5"
                >
                  <span className="text-accent-secondary font-mono text-[0.68rem] tracking-[0.16em]">
                    0{idx + 1}
                  </span>
                  <h3 className="font-heading mt-3 text-base font-medium">
                    {item.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">
                    {item.description}
                  </p>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Full-width verified metrics wall */}
        <div className="border-border border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <p className="section-kicker">Measured evidence across repositories</p>
            <Link
              href="/projects"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
            >
              Inspect source projects
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            {profile.metricsWall.map((metric) => {
              const card = (
                <div className="border-border bg-card hover:border-accent-secondary/40 flex h-full flex-col justify-between rounded-2xl border p-5 transition-colors duration-200">
                  <p className="font-heading text-foreground text-2xl font-medium tracking-tight sm:text-3xl">
                    <Counter
                      value={metric.value}
                      decimals={metric.decimals}
                      suffix={metric.suffix}
                      displayValue={metric.displayValue}
                    />
                  </p>
                  <p className="text-muted-foreground mt-3 text-xs leading-5">
                    {metric.label}
                  </p>
                </div>
              );

              return metric.sourceProjectSlug ? (
                <Link
                  key={metric.id}
                  href={`/projects/${metric.sourceProjectSlug}`}
                  className="block h-full"
                >
                  {card}
                </Link>
              ) : (
                <div key={metric.id}>{card}</div>
              );
            })}
          </div>
        </div>
      </Container>
    </section>
  );
}

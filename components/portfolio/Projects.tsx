"use client";

import Image from "next/image";
import Link from "next/link";
import { useState } from "react";
import { ArrowUpRight, Eye, FolderGit, Globe, X } from "lucide-react";

import { Container } from "@/components/Container";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  featuredProjects,
  portfolioContent,
  type Project,
} from "@/data/profile";
import { cn } from "@/lib/utils";

type FilterId = "all" | "ai" | "ml" | "engineering";

const filters: { id: FilterId; label: string }[] = [
  { id: "all", label: "All (7)" },
  { id: "ai", label: "AI, NLP & Agents" },
  { id: "ml", label: "ML & Analytics" },
  { id: "engineering", label: "Backend & Full-Stack" },
];

function matchesFilter(project: Project, filter: FilterId): boolean {
  if (filter === "all") return true;
  if (filter === "ai") {
    return ["student-agent", "rag-interviewer", "full-sentiment-ai"].includes(
      project.slug,
    );
  }
  if (filter === "ml") {
    return ["rfm-segmentation", "customer-churn-prediction"].includes(
      project.slug,
    );
  }
  return ["counter-visit", "hrone-attendance-api"].includes(project.slug);
}

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);
  const [activeFilter, setActiveFilter] = useState<FilterId>("all");

  const visibleProjects = featuredProjects.filter((project) =>
    matchesFilter(project, activeFilter),
  );

  const showLeadSplit = activeFilter === "all" && visibleProjects.length === 7;
  const leadProject = showLeadSplit ? visibleProjects[0] : null;
  const gridProjects = showLeadSplit
    ? visibleProjects.slice(1)
    : visibleProjects;

  return (
    <section
      id="projects"
      className="section-wrap border-border w-full border-t"
    >
      <Container>
        <div className="mb-10 grid grid-cols-1 gap-6 lg:grid-cols-12 lg:items-end lg:gap-12">
          <div className="lg:col-span-7">
            <p className="section-kicker">{portfolioContent.projects.kicker}</p>
            <h2 className="font-heading text-section mt-4 max-w-3xl text-balance">
              {portfolioContent.projects.title}
            </h2>
          </div>
          <div className="space-y-4 lg:col-span-5 lg:justify-self-end">
            <p className="text-muted-foreground max-w-md text-sm leading-7">
              {portfolioContent.projects.description}
            </p>
            <div className="flex flex-wrap items-center gap-2">
              {filters.map((filter) => (
                <button
                  key={filter.id}
                  type="button"
                  onClick={() => setActiveFilter(filter.id)}
                  aria-pressed={activeFilter === filter.id}
                  className={cn(
                    "min-h-9 rounded-full border px-3.5 text-xs font-medium transition-[color,background-color,border-color,transform] duration-150 active:scale-[0.97]",
                    activeFilter === filter.id
                      ? "border-primary bg-primary text-primary-foreground"
                      : "border-border bg-card text-muted-foreground hover:text-foreground",
                  )}
                >
                  {filter.label}
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Lead spotlight card (only in All view: 1 wide + 6 balanced grid = zero orphans) */}
        {leadProject ? (
          <article className="project-card-surface group mb-6 grid grid-cols-1 items-stretch overflow-hidden rounded-[1.75rem] lg:grid-cols-12">
            <div className="border-border flex items-center justify-center border-b bg-[#050508] lg:col-span-7 lg:border-r lg:border-b-0 xl:col-span-8">
              <div className="relative aspect-[2/1] w-full overflow-hidden">
                <Image
                  src={leadProject.image ?? portfolioContent.projects.image}
                  alt={`Screenshot of ${leadProject.title}`}
                  fill
                  sizes="(max-width: 1023px) 100vw, 66vw"
                  className="object-cover object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                />
              </div>
            </div>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 xl:col-span-4">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <div className="flex flex-wrap items-center gap-2">
                    <Badge variant="outline">Featured · 01</Badge>
                    <Badge variant="secondary">{leadProject.statusLabel}</Badge>
                  </div>
                  <span className="text-muted-foreground font-mono text-xs tabular-nums">
                    {leadProject.timeframe}
                  </span>
                </div>

                <h3 className="font-heading mt-5 text-2xl leading-tight font-medium tracking-[-0.03em] sm:text-3xl">
                  {leadProject.title}
                </h3>
                <p className="text-muted-foreground mt-3 text-sm leading-6 sm:text-base sm:leading-7">
                  {leadProject.outcome}
                </p>

                {leadProject.metrics.length ? (
                  <div className="mt-5 grid grid-cols-2 gap-2.5">
                    {leadProject.metrics.slice(0, 4).map((metric) => (
                      <div
                        key={metric.label}
                        className="border-border bg-background/70 rounded-xl border px-3.5 py-2.5"
                      >
                        <p className="text-muted-foreground text-[0.68rem] leading-4">
                          {metric.label}
                        </p>
                        <p className="font-heading text-foreground mt-1 text-base font-medium tabular-nums">
                          {metric.value}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}

                <div className="mt-5 flex flex-wrap gap-1.5">
                  {leadProject.stack.slice(0, 6).map((tech) => (
                    <span key={tech} className="skill-tag">
                      {tech}
                    </span>
                  ))}
                </div>
              </div>

              <div className="border-border mt-7 flex flex-wrap items-center gap-3 border-t pt-5">
                <Button asChild size="sm" className="h-10 rounded-full px-4">
                  <Link href={`/projects/${leadProject.slug}`}>
                    {portfolioContent.projects.caseStudyAction}
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  className="h-10 rounded-full px-4"
                  onClick={() => setSelectedProject(leadProject)}
                >
                  <Eye className="size-4" aria-hidden="true" />
                  {portfolioContent.projects.action}
                </Button>
              </div>
            </div>
          </article>
        ) : null}

        {/* Balanced grid for projects */}
        <div
          className={cn(
            "grid grid-cols-1 gap-5 md:grid-cols-2",
            gridProjects.length >= 3 && "xl:grid-cols-3",
          )}
        >
          {gridProjects.map((project, idx) => {
            const displayIndex = showLeadSplit ? idx + 2 : idx + 1;
            return (
              <article
                key={project.id}
                className="project-card-surface group flex h-full flex-col overflow-hidden rounded-[1.5rem]"
              >
                <div className="border-border bg-muted relative aspect-[2.15/1] overflow-hidden border-b">
                  <Image
                    src={project.image ?? portfolioContent.projects.image}
                    alt={`Screenshot of ${project.title}`}
                    fill
                    sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                    className="object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                  />
                </div>

                <div className="flex flex-1 flex-col p-5 sm:p-6">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-accent-secondary font-mono text-[0.68rem] font-medium tracking-[0.12em] uppercase">
                      {String(displayIndex).padStart(2, "0")} · {project.category}
                    </span>
                    <span className="text-muted-foreground shrink-0 font-mono text-[0.68rem] tabular-nums">
                      {project.timeframe}
                    </span>
                  </div>

                  <h3 className="font-heading mt-3.5 text-xl leading-snug font-medium tracking-[-0.02em]">
                    {project.title}
                  </h3>
                  <p className="text-muted-foreground mt-2 text-sm leading-6">
                    {project.outcome}
                  </p>

                  {project.metrics.length ? (
                    <div className="mt-4 flex flex-wrap gap-x-4 gap-y-1.5 font-mono text-xs">
                      {project.metrics.slice(0, 2).map((metric) => (
                        <span key={metric.label} className="text-foreground/90">
                          <span className="font-semibold tabular-nums">
                            {metric.value}
                          </span>{" "}
                          <span className="text-muted-foreground">
                            {metric.label}
                          </span>
                        </span>
                      ))}
                    </div>
                  ) : null}

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {project.stack.slice(0, 4).map((tech) => (
                      <span key={tech} className="skill-tag">
                        {tech}
                      </span>
                    ))}
                    {project.stack.length > 4 ? (
                      <span className="skill-tag">
                        +{project.stack.length - 4}
                      </span>
                    ) : null}
                  </div>

                  <div className="border-border mt-auto flex flex-wrap items-center justify-between gap-2 border-t pt-4">
                    <div className="flex items-center gap-2">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="text-foreground hover:text-accent-secondary inline-flex items-center gap-1 text-sm font-medium transition-colors"
                      >
                        {portfolioContent.projects.caseStudyAction}
                        <ArrowUpRight className="size-3.5" aria-hidden="true" />
                      </Link>
                      <span className="text-border">·</span>
                      <button
                        type="button"
                        onClick={() => setSelectedProject(project)}
                        className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-medium transition-colors"
                      >
                        <Eye className="size-3.5" aria-hidden="true" />
                        {portfolioContent.projects.action}
                      </button>
                    </div>
                    <div className="flex items-center gap-3">
                      {project.liveDemoUrl ? (
                        <a
                          href={project.liveDemoUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Open ${project.title} live link`}
                          className="border-accent-secondary/35 bg-accent-secondary/10 text-accent-secondary hover:bg-accent-secondary/20 inline-flex items-center gap-1 rounded-full border px-2.5 py-1 text-xs font-medium transition-colors"
                        >
                          <Globe className="size-3" aria-hidden="true" />
                          Live
                        </a>
                      ) : null}
                      {project.githubUrl ? (
                        <a
                          href={project.githubUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`View ${project.title} repository on GitHub`}
                          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-medium transition-colors"
                        >
                          <FolderGit className="size-3.5" aria-hidden="true" />
                          Code
                        </a>
                      ) : null}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}
        </div>

        <div className="mt-8 flex flex-wrap items-center justify-between gap-4">
          <p className="text-muted-foreground font-mono text-[0.68rem] tracking-[0.12em] uppercase">
            {portfolioContent.projects.mobileHint}
          </p>
          <Button asChild variant="outline" className="rounded-full">
            <Link href="/projects">
              Browse full project index
              <ArrowUpRight className="size-4" aria-hidden="true" />
            </Link>
          </Button>
        </div>
      </Container>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject ? (
          <DialogContent
            data-lenis-prevent
            className="border-border bg-card max-h-[88svh] overflow-y-auto rounded-3xl p-0 sm:max-w-3xl"
          >
            <div className="border-border bg-muted relative aspect-[2/1] overflow-hidden border-b">
              <Image
                src={selectedProject.image ?? portfolioContent.projects.image}
                alt={`Screenshot of ${selectedProject.title}`}
                fill
                sizes="(max-width: 640px) 100vw, 768px"
                className="object-cover object-top"
              />
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <Badge variant="outline">{selectedProject.category}</Badge>
                <Badge variant="secondary">{selectedProject.statusLabel}</Badge>
                <span className="text-muted-foreground font-mono text-xs tabular-nums">
                  {selectedProject.timeframe}
                </span>
              </div>

              <DialogHeader>
                <DialogTitle className="font-heading text-2xl leading-tight font-medium tracking-tight sm:text-3xl">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm leading-6">
                  {selectedProject.problem}
                </DialogDescription>
              </DialogHeader>

              <p className="text-foreground/85 text-sm leading-7">
                {selectedProject.solution}
              </p>

              {selectedProject.metrics.length ? (
                <div className="grid grid-cols-2 gap-3 sm:grid-cols-4">
                  {selectedProject.metrics.slice(0, 4).map((metric) => (
                    <div
                      key={metric.label}
                      className="border-border bg-background/70 rounded-2xl border p-4"
                    >
                      <p className="text-muted-foreground font-mono text-[0.65rem] tracking-[0.12em] uppercase">
                        {metric.label}
                      </p>
                      <p className="font-heading mt-1.5 text-lg font-medium tabular-nums">
                        {metric.value}
                      </p>
                    </div>
                  ))}
                </div>
              ) : null}

              <div className="flex flex-wrap gap-1.5">
                {selectedProject.stack.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-2">
                <Button asChild className="rounded-full">
                  <Link
                    href={`/projects/${selectedProject.slug}`}
                    onClick={() => setSelectedProject(null)}
                  >
                    Read full case study
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </Link>
                </Button>
                {selectedProject.liveDemoUrl ? (
                  <Button asChild variant="outline" className="rounded-full">
                    <a
                      href={selectedProject.liveDemoUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <Globe className="size-4" aria-hidden="true" />
                      Live demo
                    </a>
                  </Button>
                ) : null}
                {selectedProject.githubUrl ? (
                  <Button asChild variant="outline" className="rounded-full">
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FolderGit className="size-4" aria-hidden="true" />
                      Repository
                    </a>
                  </Button>
                ) : null}
                <Button
                  variant="ghost"
                  className="ml-auto rounded-full"
                  onClick={() => setSelectedProject(null)}
                >
                  Close
                  <X className="size-4" aria-hidden="true" />
                </Button>
              </div>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}

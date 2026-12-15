"use client";

import Image from "next/image";
import { useState } from "react";
import { ArrowUpRight, FolderGit, X } from "lucide-react";

import { Container } from "@/components/Container";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Button } from "@/components/ui/button";
import {
  featuredProjects,
  portfolioContent,
  type Project,
} from "@/data/profile";

export function Projects() {
  const [selectedProject, setSelectedProject] = useState<Project | null>(null);

  return (
    <section id="projects" className="section-wrap border-border/70 border-t">
      <Container className="mb-12 grid grid-cols-4 gap-8 md:grid-cols-8 lg:grid-cols-12">
        <div className="col-span-4 md:col-span-6 lg:col-span-7">
          <p className="section-kicker">{portfolioContent.projects.kicker}</p>
          <h2 className="font-heading mt-5 max-w-3xl text-3xl leading-tight tracking-[-0.055em] sm:text-5xl">
            {portfolioContent.projects.title}
          </h2>
        </div>
        <p className="text-muted-foreground col-span-4 max-w-md text-sm leading-7 md:col-span-5 md:col-start-4 lg:col-span-4 lg:col-start-9">
          {portfolioContent.projects.description}
        </p>
      </Container>

      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-5 md:grid-cols-2 md:px-8 lg:px-12">
        {featuredProjects.map((project, index) => (
          <article
            key={project.id}
            className="project-card group border-border bg-card/60 relative flex min-h-[480px] flex-col overflow-hidden rounded-[1.75rem] border p-5 sm:min-h-[560px] sm:p-7"
          >
            <div className="project-visual absolute inset-0">
              <Image
                src={portfolioContent.projects.image}
                alt={portfolioContent.projects.imageAlt}
                fill
                sizes="(max-width: 1023px) 90vw, 75vw"
                className="project-image object-cover opacity-25"
              />
              <div
                aria-hidden="true"
                className={`project-visual-tint project-visual-tint-${index % 4} absolute inset-0`}
              />
              <div className="project-visual-grid absolute inset-0" />
              <div className="from-background via-background/35 to-background/5 absolute inset-0 bg-gradient-to-t" />
              <div className="project-art absolute inset-0 grid place-items-center">
                <div className="project-art-orbit">
                  <span />
                  <span />
                  <span />
                </div>
                <div className="project-art-label">
                  <span>{portfolioContent.projects.caseStudyLabel}</span>
                  <strong>{String(index + 1).padStart(2, "0")}</strong>
                </div>
              </div>
            </div>

            <div className="relative z-10 flex items-center justify-between">
              <span className="project-category">{project.category}</span>
              <span className="text-muted-foreground font-mono text-xs">
                {project.timeframe}
              </span>
            </div>
            <div className="relative z-10 mt-auto max-w-2xl">
              <p className="text-secondary mb-3 font-mono text-xs tracking-[0.18em] uppercase">
                {project.statusLabel}
              </p>
              <h3 className="font-heading text-3xl leading-tight tracking-[-0.055em] sm:text-5xl">
                {project.title}
              </h3>
              <p className="text-muted-foreground mt-4 max-w-xl text-sm leading-6 sm:text-base">
                {project.outcome}
              </p>
              <div className="mt-6 flex flex-wrap gap-2">
                {project.stack.slice(0, 4).map((technology) => (
                  <span key={technology} className="skill-tag">
                    {technology}
                  </span>
                ))}
              </div>
              <div className="mt-7 flex flex-wrap items-center gap-5">
                <Button
                  type="button"
                  variant="link"
                  className="h-auto p-0 text-foreground"
                  onClick={() => setSelectedProject(project)}
                >
                  {portfolioContent.projects.action}
                  <ArrowUpRight className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                </Button>
                {project.githubUrl ? (
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={`View ${project.title} repository on GitHub`}
                    className="text-muted-foreground hover:text-foreground inline-flex items-center gap-2 text-sm transition-colors"
                  >
                    Repository <FolderGit className="size-4" />
                  </a>
                ) : null}
              </div>
            </div>
          </article>
        ))}
      </div>

      <div className="text-muted-foreground mx-auto mt-5 flex max-w-7xl justify-end px-5 font-mono text-[0.62rem] tracking-[0.15em] uppercase md:px-8 lg:px-12">
        <span>{portfolioContent.projects.mobileHint}</span>
      </div>

      <Dialog
        open={selectedProject !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedProject(null);
        }}
      >
        {selectedProject ? (
          <DialogContent
            data-lenis-prevent
            className="border-border bg-card max-h-[85svh] overflow-y-auto rounded-3xl p-0 sm:max-w-2xl"
          >
            <div className="border-border bg-muted relative h-48 overflow-hidden border-b sm:h-64">
              <Image
                src={portfolioContent.projects.image}
                alt={portfolioContent.projects.imageAlt}
                fill
                sizes="(max-width: 640px) 100vw, 672px"
                className="object-cover opacity-40"
              />
              <div className="from-card absolute inset-0 bg-gradient-to-t to-transparent" />
              <span className="section-kicker absolute bottom-5 left-6">
                {selectedProject.category}
              </span>
            </div>
            <div className="space-y-5 p-6 sm:p-8">
              <DialogHeader>
                <DialogTitle className="font-heading text-3xl tracking-tight sm:text-4xl">
                  {selectedProject.title}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-sm leading-6">
                  {selectedProject.problem}
                </DialogDescription>
              </DialogHeader>
              <p className="text-foreground/80 text-sm leading-7">
                {selectedProject.solution}
              </p>
              <div className="grid gap-3 sm:grid-cols-2">
                {selectedProject.metrics.slice(0, 4).map((metric) => (
                  <div
                    key={metric.label}
                    className="border-border bg-background/50 rounded-2xl border p-4"
                  >
                    <p className="text-muted-foreground font-mono text-[0.62rem] tracking-[0.15em] uppercase">
                      {metric.label}
                    </p>
                    <p className="font-heading mt-2 text-xl">{metric.value}</p>
                  </div>
                ))}
              </div>
              <div className="flex flex-wrap gap-2">
                {selectedProject.stack.map((item) => (
                  <span key={item} className="skill-tag">
                    {item}
                  </span>
                ))}
              </div>
              <div className="flex flex-wrap items-center gap-3 pt-2">
                {selectedProject.githubUrl ? (
                  <Button asChild>
                    <a
                      href={selectedProject.githubUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      Repository <ArrowUpRight className="size-4" />
                    </a>
                  </Button>
                ) : null}
                <Button
                  variant="outline"
                  onClick={() => setSelectedProject(null)}
                >
                  Close <X className="size-4" />
                </Button>
              </div>
              {selectedProject.verifyNotes?.length ? (
                <p className="text-muted-foreground text-xs leading-5">
                  {selectedProject.verifyNotes[0]}
                </p>
              ) : null}
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}

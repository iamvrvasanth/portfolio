import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit, Globe } from "lucide-react";

import { Container } from "@/components/Container";
import { Footer } from "@/components/portfolio/Footer";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "End-to-end data science, AI/ML, RAG, agentic AI, analytics, backend, and full-stack projects by Vasanth V R.",
};

export default function ProjectsPage() {
  return (
    <>
      <main
        id="main-content"
        className="relative z-10 min-h-screen pt-28 pb-20 sm:pt-32"
      >
        <Container className="space-y-10">
          <Reveal className="max-w-3xl space-y-4">
            <Button variant="ghost" asChild className="-ml-3 rounded-full">
              <Link href="/">
                <ArrowLeft className="size-4" aria-hidden="true" />
                Back home
              </Link>
            </Button>
            <p className="section-kicker">Project index · {profile.projects.length} systems</p>
            <h1 className="font-heading text-display text-balance">
              From first question to working result.
            </h1>
            <p className="text-muted-foreground max-w-2xl text-base leading-7 text-pretty sm:text-lg">
              Every project below includes its problem framing, architecture
              pipeline, verified repository metrics, and source links.
            </p>
          </Reveal>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-2 xl:grid-cols-3">
            {profile.projects.map((project, index) => (
              <Reveal key={project.id} delay={index * 0.03} y={16}>
                <article className="project-card-surface group flex h-full flex-col overflow-hidden rounded-[1.5rem]">
                  {project.image ? (
                    <div className="border-border bg-muted relative aspect-[2.15/1] overflow-hidden border-b">
                      <Image
                        src={project.image}
                        alt={`Screenshot of ${project.title}`}
                        fill
                        sizes="(max-width: 767px) 100vw, (max-width: 1279px) 50vw, 33vw"
                        className="object-contain object-center transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.02]"
                      />
                    </div>
                  ) : null}

                  <div className="flex flex-1 flex-col p-5 sm:p-6">
                    <div className="flex flex-wrap items-center gap-2">
                      <Badge variant="outline">{project.category}</Badge>
                      <Badge variant="secondary">{project.statusLabel}</Badge>
                    </div>

                    <h2 className="font-heading mt-4 text-xl leading-snug font-medium tracking-tight">
                      {project.title}
                    </h2>
                    <p className="text-muted-foreground mt-2 text-sm leading-6">
                      {project.problem}
                    </p>

                    <div className="mt-4 flex flex-wrap gap-1.5">
                      {project.stack.slice(0, 5).map((item) => (
                        <span key={item} className="skill-tag">
                          {item}
                        </span>
                      ))}
                    </div>

                    <div className="border-border mt-auto flex flex-wrap items-center gap-2 border-t pt-5">
                      <Button
                        variant="outline"
                        asChild
                        className="flex-1 rounded-full"
                      >
                        <Link href={`/projects/${project.slug}`}>
                          Case study
                          <ArrowUpRight className="size-4" aria-hidden="true" />
                        </Link>
                      </Button>
                      {project.liveDemoUrl ? (
                        <Button
                          variant="ghost"
                          size="icon"
                          asChild
                          className="rounded-full"
                        >
                          <a
                            href={project.liveDemoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`Open ${project.title} live demo`}
                          >
                            <Globe className="size-4" aria-hidden="true" />
                          </a>
                        </Button>
                      ) : null}
                      {project.githubUrl ? (
                        <Button
                          variant="ghost"
                          size="icon"
                          asChild
                          className="rounded-full"
                        >
                          <a
                            href={project.githubUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label={`View ${project.title} repository on GitHub`}
                          >
                            <FolderGit className="size-4" aria-hidden="true" />
                          </a>
                        </Button>
                      ) : null}
                    </div>
                  </div>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </main>
      <Footer />
    </>
  );
}

import type { Metadata } from "next";
import Link from "next/link";
import { ArrowUpRight, FolderGit } from "lucide-react";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { profile } from "@/data/profile";

export const metadata: Metadata = {
  title: "Projects",
  description:
    "End-to-end data science, AI/ML, RAG, backend, and full-stack projects by Vasanth V R.",
};

export default function ProjectsPage() {
  return (
    <main
      id="main-content"
      className="relative z-10 min-h-screen py-12 sm:py-16"
    >
      <Container className="space-y-8">
        <Reveal className="max-w-3xl space-y-4">
          <p className="text-accent-secondary font-mono text-xs tracking-[0.2em] uppercase">
            Project index
          </p>
          <h1 className="text-display text-balance">
            Work from the first question to a working result
          </h1>
          <p className="text-muted-foreground max-w-2xl text-lg text-pretty">
            Browse end-to-end systems across machine learning, NLP, RAG,
            analytics, backend engineering, and full-stack development.
          </p>
        </Reveal>

        <div className="grid gap-5 md:grid-cols-2 xl:grid-cols-3">
          {profile.projects.map((project, index) => (
            <Reveal key={project.id} delay={index * 0.04} y={18}>
              <article className="glass flex h-full flex-col rounded-[1.5rem] p-5">
                <div className="flex flex-wrap items-center gap-2">
                  <Badge variant="outline">{project.category}</Badge>
                  <Badge variant="secondary">{project.statusLabel}</Badge>
                </div>

                <h2 className="mt-5 text-xl font-semibold tracking-tight">
                  {project.title}
                </h2>
                <p className="text-muted-foreground mt-2 text-sm text-pretty">
                  {project.problem}
                </p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {project.stack.slice(0, 5).map((item) => (
                    <span
                      key={item}
                      className="border-border-subtle text-muted-foreground rounded-full border px-2.5 py-1 text-xs"
                    >
                      {item}
                    </span>
                  ))}
                </div>

                <div className="mt-auto flex flex-wrap gap-2 pt-6">
                  <Button
                    variant="outline"
                    asChild
                    className={project.githubUrl ? "flex-1" : "w-full"}
                  >
                    <Link href={`/projects/${project.slug}`}>
                      View case study <ArrowUpRight className="size-4" />
                    </Link>
                  </Button>
                  {project.githubUrl ? (
                    <Button variant="ghost" asChild>
                      <a
                        href={project.githubUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`View ${project.title} repository on GitHub`}
                      >
                        Repository <FolderGit className="size-4" />
                      </a>
                    </Button>
                  ) : null}
                </div>
              </article>
            </Reveal>
          ))}
        </div>
      </Container>
    </main>
  );
}

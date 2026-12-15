import type { Metadata } from "next";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit } from "lucide-react";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Reveal } from "@/components/Reveal";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Separator } from "@/components/ui/separator";
import { getProjectBySlug, profile, type Project } from "@/data/profile";

export const dynamicParams = false;

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return profile.projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    return {
      title: "Project not found",
    };
  }

  return {
    title: project.title,
    description: `${project.problem} ${project.outcome}`,
    openGraph: {
      title: project.title,
      description: project.outcome,
      type: "article",
    },
  };
}

function ProjectJsonLd({ project }: { project: Project }) {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "CreativeWork",
    name: project.title,
    description: project.outcome,
    creator: {
      "@type": "Person",
      name: profile.name,
      url: profile.linkedin,
    },
    keywords: project.stack.join(", "),
    ...(project.githubUrl ? { codeRepository: project.githubUrl } : {}),
    ...(project.liveDemoUrl ? { url: project.liveDemoUrl } : {}),
  };

  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);

  if (!project) {
    notFound();
  }

  const otherProjects = profile.projects
    .filter((item) => item.id !== project.id)
    .slice(0, 3);

  return (
    <main
      id="main-content"
      className="relative z-10 min-h-screen py-10 sm:py-16"
    >
      <ProjectJsonLd project={project} />
      <Container className="space-y-10">
        <Reveal className="space-y-5">
          <Button variant="ghost" asChild className="-ml-3">
            <Link href="/projects">
              <ArrowLeft className="size-4" />
              All projects
            </Link>
          </Button>

          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="outline">{project.category}</Badge>
            <Badge variant="secondary">{project.statusLabel}</Badge>
            <span className="text-muted-foreground text-xs">
              {project.timeframe}
            </span>
          </div>

          <h1 className="text-display max-w-4xl text-balance">
            {project.title}
          </h1>
          <p className="text-muted-foreground max-w-3xl text-lg text-pretty">
            {project.problem}
          </p>

          <div className="flex flex-wrap gap-3">
            {project.githubUrl ? (
              <Button asChild>
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <FolderGit className="size-4" />
                  View repository
                </a>
              </Button>
            ) : null}
            {project.liveDemoUrl ? (
              <Button variant="outline" asChild>
                <a
                  href={project.liveDemoUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  Open live project
                  <ArrowUpRight className="size-4" />
                </a>
              </Button>
            ) : null}
          </div>
        </Reveal>

        <section className="grid gap-5 lg:grid-cols-[minmax(0,1.15fr)_minmax(280px,0.85fr)]">
          <Reveal>
            <article className="glass h-full rounded-[1.75rem] p-6">
              <p className="text-accent-secondary font-mono text-xs tracking-[0.2em] uppercase">
                Solution
              </p>
              <p className="text-muted-foreground mt-4 text-base leading-7 text-pretty">
                {project.solution}
              </p>

              <Separator className="my-6" />

              <p className="text-accent-secondary font-mono text-xs tracking-[0.2em] uppercase">
                Outcome
              </p>
              <p className="text-foreground mt-3 text-base leading-7">
                {project.outcome}
              </p>

              {project.challenge ? (
                <>
                  <Separator className="my-6" />
                  <p className="text-accent-secondary font-mono text-xs tracking-[0.2em] uppercase">
                    Key challenge
                  </p>
                  <p className="text-foreground mt-3 text-base">
                    {project.challenge}
                  </p>
                  {project.challengeSolution ? (
                    <p className="text-muted-foreground mt-2 text-sm leading-6">
                      {project.challengeSolution}
                    </p>
                  ) : null}
                </>
              ) : null}
            </article>
          </Reveal>

          <Reveal delay={0.06}>
            <aside className="glass h-full rounded-[1.75rem] p-6">
              <p className="text-accent-secondary font-mono text-xs tracking-[0.2em] uppercase">
                Role
              </p>
              <p className="text-muted-foreground mt-3 text-sm">
                {project.role}
              </p>

              <Separator className="my-5" />

              <p className="text-accent-secondary font-mono text-xs tracking-[0.2em] uppercase">
                Technology
              </p>
              <div className="mt-4 flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <Badge key={item} variant="outline">
                    {item}
                  </Badge>
                ))}
              </div>
            </aside>
          </Reveal>
        </section>

        {project.metrics.length ? (
          <section className="space-y-5">
            <Reveal>
              <h2 className="text-2xl font-semibold">Measured outcomes</h2>
            </Reveal>
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {project.metrics.map((metric, index) => (
                <Reveal key={`${metric.label}-${index}`} delay={index * 0.04}>
                  <article className="glass h-full rounded-2xl p-5">
                    <p className="text-muted-foreground font-mono text-[0.65rem] tracking-[0.18em] uppercase">
                      {metric.label}
                    </p>
                    <p className="text-primary mt-3 text-2xl font-semibold">
                      {metric.value}
                    </p>
                    {metric.kind !== "measured" ? (
                      <p className="text-muted-foreground mt-2 text-xs">
                        {metric.kind === "projected"
                          ? "Projected"
                          : "Reported / self-measured"}
                      </p>
                    ) : null}
                  </article>
                </Reveal>
              ))}
            </div>
          </section>
        ) : null}

        <section className="space-y-5">
          <Reveal>
            <h2 className="text-2xl font-semibold">End-to-end pipeline</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
            {project.pipeline.map((node, index) => (
              <Reveal key={node.id} delay={index * 0.04} y={16}>
                <article className="glass h-full rounded-2xl p-5">
                  <div className="flex items-center gap-3">
                    <span className="border-primary/20 bg-primary/10 text-primary flex size-9 items-center justify-center rounded-full border font-mono text-xs">
                      {String(index + 1).padStart(2, "0")}
                    </span>
                    <div>
                      <h3 className="font-medium">{node.label}</h3>
                      <p className="text-muted-foreground text-xs">
                        {node.tech}
                      </p>
                    </div>
                  </div>
                  <p className="text-muted-foreground mt-4 text-sm leading-6">
                    {node.rationale}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </section>

        {project.verifyNotes?.length ? (
          <Reveal>
            <aside className="border-border-subtle bg-muted/30 rounded-2xl border p-5">
              <p className="text-accent-secondary font-mono text-xs tracking-[0.18em] uppercase">
                Verification notes
              </p>
              <ul className="text-muted-foreground mt-3 space-y-2 text-sm">
                {project.verifyNotes.map((note) => (
                  <li key={note}>• {note.replace("TODO(VERIFY): ", "")}</li>
                ))}
              </ul>
            </aside>
          </Reveal>
        ) : null}

        <section className="space-y-5">
          <Reveal>
            <h2 className="text-2xl font-semibold">More projects</h2>
          </Reveal>
          <div className="grid gap-4 md:grid-cols-3">
            {otherProjects.map((item) => (
              <Link
                key={item.id}
                href={`/projects/${item.slug}`}
                className="glass group rounded-2xl p-5 transition-transform hover:-translate-y-1"
              >
                <p className="text-accent-secondary text-xs">{item.category}</p>
                <h3 className="mt-2 font-medium">{item.title}</h3>
                <p className="text-muted-foreground group-hover:text-foreground mt-3 flex items-center gap-1 text-sm">
                  View project
                  <ArrowUpRight className="size-3.5" />
                </p>
              </Link>
            ))}
          </div>
        </section>
      </Container>
    </main>
  );
}

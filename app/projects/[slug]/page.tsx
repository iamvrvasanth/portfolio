import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowUpRight, FolderGit, Globe } from "lucide-react";
import { notFound } from "next/navigation";

import { Container } from "@/components/Container";
import { Footer } from "@/components/portfolio/Footer";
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
    <>
      <main
        id="main-content"
        className="relative z-10 min-h-screen pt-28 pb-20 sm:pt-32"
      >
        <ProjectJsonLd project={project} />
        <Container className="space-y-12">
          <Reveal className="space-y-5">
            <Button variant="ghost" asChild className="-ml-3 rounded-full">
              <Link href="/projects">
                <ArrowLeft className="size-4" aria-hidden="true" />
                All projects
              </Link>
            </Button>

            <div className="flex flex-wrap items-center gap-2.5">
              <Badge variant="outline">{project.category}</Badge>
              <Badge variant="secondary">{project.statusLabel}</Badge>
              <span className="text-muted-foreground font-mono text-xs tabular-nums">
                {project.timeframe}
              </span>
            </div>

            <h1 className="font-heading text-display max-w-5xl text-balance">
              {project.title}
            </h1>
            <p className="text-muted-foreground max-w-3xl text-lg leading-8 text-pretty">
              {project.problem}
            </p>

            <div className="flex flex-wrap gap-3 pt-1">
              {project.githubUrl ? (
                <Button asChild className="rounded-full">
                  <a
                    href={project.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <FolderGit className="size-4" aria-hidden="true" />
                    View repository
                  </a>
                </Button>
              ) : null}
              {project.liveDemoUrl ? (
                <Button variant="outline" asChild className="rounded-full">
                  <a
                    href={project.liveDemoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                  >
                    <Globe className="size-4" aria-hidden="true" />
                    Open live demo
                    <ArrowUpRight className="size-4" aria-hidden="true" />
                  </a>
                </Button>
              ) : null}
            </div>
          </Reveal>

          {project.image ? (
            <Reveal>
              <div className="border-border bg-card relative aspect-[2.15/1] overflow-hidden rounded-[1.75rem] border">
                <Image
                  src={project.image}
                  alt={`Screenshot of ${project.title}`}
                  fill
                  preload
                  sizes="(max-width: 1920px) 100vw, 1760px"
                  className="object-contain object-center"
                />
              </div>
            </Reveal>
          ) : null}

          <section className="grid grid-cols-1 gap-6 lg:grid-cols-12">
            <Reveal className="lg:col-span-8">
              <article className="border-border bg-card h-full rounded-[1.75rem] border p-6 sm:p-8">
                <p className="section-kicker">Solution</p>
                <p className="text-foreground/85 mt-4 text-base leading-8 text-pretty">
                  {project.solution}
                </p>

                <Separator className="my-7" />

                <p className="section-kicker">Outcome</p>
                <p className="text-foreground mt-3 text-base leading-8 font-medium">
                  {project.outcome}
                </p>

                {project.challenge ? (
                  <>
                    <Separator className="my-7" />
                    <p className="section-kicker">Key challenge & decision</p>
                    <p className="text-foreground mt-3 text-base font-medium">
                      {project.challenge}
                    </p>
                    {project.challengeSolution ? (
                      <p className="text-muted-foreground mt-2 text-sm leading-7">
                        {project.challengeSolution}
                      </p>
                    ) : null}
                  </>
                ) : null}
              </article>
            </Reveal>

            <Reveal delay={0.05} className="lg:col-span-4">
              <aside className="border-border bg-card h-full rounded-[1.75rem] border p-6 sm:p-8">
                <p className="section-kicker">Role</p>
                <p className="text-foreground mt-3 text-sm font-medium">
                  {project.role}
                </p>

                <Separator className="my-6" />

                <p className="section-kicker">Timeline</p>
                <p className="text-foreground mt-3 font-mono text-sm tabular-nums">
                  {project.timeframe}
                </p>

                <Separator className="my-6" />

                <p className="section-kicker">Technology</p>
                <div className="mt-4 flex flex-wrap gap-2">
                  {project.stack.map((item) => (
                    <span key={item} className="skill-tag text-foreground">
                      {item}
                    </span>
                  ))}
                </div>
              </aside>
            </Reveal>
          </section>

          {project.metrics.length ? (
            <section className="space-y-5">
              <Reveal>
                <h2 className="font-heading text-2xl font-medium tracking-tight sm:text-3xl">
                  Measured outcomes
                </h2>
              </Reveal>
              <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
                {project.metrics.map((metric, index) => (
                  <Reveal
                    key={`${metric.label}-${index}`}
                    delay={index * 0.03}
                  >
                    <article className="border-border bg-card h-full rounded-2xl border p-5 sm:p-6">
                      <p className="text-muted-foreground font-mono text-[0.68rem] tracking-[0.14em] uppercase">
                        {metric.label}
                      </p>
                      <p className="font-heading text-accent-secondary mt-3 text-2xl font-medium tabular-nums sm:text-3xl">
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
              <h2 className="font-heading text-2xl font-medium tracking-tight sm:text-3xl">
                End-to-end pipeline
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 xl:grid-cols-3">
              {project.pipeline.map((node, index) => (
                <Reveal key={node.id} delay={index * 0.03} y={14}>
                  <article className="border-border bg-card h-full rounded-2xl border p-6">
                    <div className="flex items-center gap-3.5">
                      <span className="border-accent-secondary/30 bg-accent-secondary/10 text-accent-secondary flex size-9 shrink-0 items-center justify-center rounded-full border font-mono text-xs font-medium tabular-nums">
                        {String(index + 1).padStart(2, "0")}
                      </span>
                      <div>
                        <h3 className="font-heading font-medium">
                          {node.label}
                        </h3>
                        <p className="text-muted-foreground font-mono text-xs">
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

          <section className="border-border space-y-6 border-t pt-12">
            <Reveal>
              <h2 className="font-heading text-2xl font-medium tracking-tight sm:text-3xl">
                More projects
              </h2>
            </Reveal>
            <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
              {otherProjects.map((item) => (
                <Link
                  key={item.id}
                  href={`/projects/${item.slug}`}
                  className="project-card-surface group flex flex-col overflow-hidden rounded-2xl"
                >
                  {item.image ? (
                    <div className="border-border bg-muted relative aspect-[2/1] overflow-hidden border-b">
                      <Image
                        src={item.image}
                        alt={`Screenshot of ${item.title}`}
                        fill
                        sizes="(max-width: 767px) 100vw, 33vw"
                        className="object-cover object-top transition-transform duration-500 ease-[cubic-bezier(0.23,1,0.32,1)] group-hover:scale-[1.03]"
                      />
                    </div>
                  ) : null}
                  <div className="p-5">
                    <p className="text-accent-secondary font-mono text-[0.68rem] tracking-[0.12em] uppercase">
                      {item.category}
                    </p>
                    <h3 className="font-heading mt-2 font-medium">
                      {item.title}
                    </h3>
                    <p className="text-muted-foreground group-hover:text-foreground mt-3 inline-flex items-center gap-1 text-sm font-medium transition-colors">
                      View case study
                      <ArrowUpRight className="size-3.5" aria-hidden="true" />
                    </p>
                  </div>
                </Link>
              ))}
            </div>
          </section>
        </Container>
      </main>
      <Footer />
    </>
  );
}

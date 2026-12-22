"use client";

import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight, Award, FileText, ShieldCheck, X } from "lucide-react";

import { Container } from "@/components/Container";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import {
  portfolioContent,
  profile,
  type Certification,
} from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function Experience() {
  const sectionRef = useRef<HTMLElement>(null);
  const [selectedCert, setSelectedCert] = useState<Certification | null>(null);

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
            start: "top 72%",
            end: "bottom 72%",
            scrub: true,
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
      className="section-wrap border-border w-full border-t"
    >
      <Container className="space-y-16">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:gap-16">
          <div className="lg:col-span-4">
            <p className="section-kicker">
              {portfolioContent.experience.kicker}
            </p>
            <h2 className="font-heading text-section mt-4 text-balance">
              {portfolioContent.experience.title}
            </h2>
            <p className="text-muted-foreground mt-5 max-w-sm text-sm leading-7">
              {portfolioContent.experience.description}
            </p>
          </div>

          <div className="lg:col-span-8">
            <div data-timeline className="relative space-y-0">
              <span
                data-timeline-line
                aria-hidden="true"
                className="timeline-line from-accent-primary to-accent-secondary absolute top-3 bottom-4 left-[5px] w-px origin-top bg-gradient-to-b"
              />

              {/* Work Experience */}
              {profile.experience.map((item) => (
                <article
                  key={item.id}
                  className="border-border relative grid grid-cols-[24px_1fr] gap-5 border-b pb-9"
                >
                  <span className="border-accent-secondary bg-background relative z-10 mt-1.5 size-[11px] rounded-full border-2 shadow-[0_0_12px_var(--glow-secondary)]" />
                  <div className="space-y-4">
                    <div className="flex flex-wrap items-start justify-between gap-3">
                      <div>
                        <p className="section-kicker !text-[0.65rem]">
                          {portfolioContent.experience.experienceLabel}
                        </p>
                        <h3 className="font-heading mt-1.5 text-2xl font-medium">
                          {item.role}
                        </h3>
                        <p className="text-muted-foreground mt-1 text-sm">
                          {item.company} · {item.location}
                        </p>
                      </div>
                      <span className="text-muted-foreground font-mono text-xs tabular-nums">
                        {item.start} — {item.end}
                      </span>
                    </div>
                    <ul className="text-foreground/85 space-y-2 text-sm leading-6">
                      {item.bullets.map((bullet) => (
                        <li key={bullet} className="flex gap-2.5">
                          <span
                            className="bg-accent-secondary mt-2.5 size-1 shrink-0 rounded-full"
                            aria-hidden="true"
                          />
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                    <p className="border-border bg-card text-muted-foreground rounded-xl border px-4 py-3 text-sm leading-6">
                      {item.bridgeNote}
                    </p>
                  </div>
                </article>
              ))}

              {/* Education */}
              {profile.education.map((item) => (
                <article
                  key={item.id}
                  className="border-border relative grid grid-cols-[24px_1fr] gap-5 border-b py-8 last:border-0"
                >
                  <span className="border-accent-primary bg-background relative z-10 mt-1.5 size-[11px] rounded-full border-2" />
                  <div className="flex flex-wrap items-start justify-between gap-3">
                    <div>
                      <p className="section-kicker !text-[0.65rem]">
                        {portfolioContent.experience.educationLabel}
                      </p>
                      <h3 className="font-heading mt-1.5 text-xl font-medium">
                        {item.degree}
                      </h3>
                      <p className="text-muted-foreground mt-1 text-sm">
                        {item.school}
                      </p>
                      {item.highlight ? (
                        <p className="text-accent-secondary mt-2 font-mono text-xs font-medium">
                          {item.highlight}
                        </p>
                      ) : null}
                    </div>
                    <p className="text-muted-foreground font-mono text-xs tabular-nums sm:text-right">
                      {item.endLabel}
                      <br />
                      {portfolioContent.experience.gradeLabel} {item.cgpa}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>

        {/* Certifications & Honors */}
        <div id="certifications" className="border-border border-t pt-12">
          <div className="mb-6 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="section-kicker">
                {portfolioContent.about.certificationsLabel}
              </p>
              <p className="text-muted-foreground mt-2 text-sm">
                {profile.certifications.length} credentials &amp; honors · Click
                any verified card to preview the certificate or verify online.
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {profile.certifications.map((cert) => (
              <article
                key={cert.id}
                className="project-card-surface flex h-full flex-col justify-between rounded-2xl p-5"
              >
                <div className="flex items-start justify-between gap-3">
                  <div>
                    <h3 className="font-heading text-base leading-snug font-medium">
                      {cert.title}
                    </h3>
                    <p className="text-muted-foreground mt-1.5 text-sm">
                      {cert.issuer}
                    </p>
                  </div>
                  {cert.verifyUrl ? (
                    <ShieldCheck
                      className="text-accent-secondary size-4 shrink-0"
                      aria-hidden="true"
                    />
                  ) : (
                    <Award
                      className="text-accent-primary size-4 shrink-0"
                      aria-hidden="true"
                    />
                  )}
                </div>

                <div className="mt-5 space-y-3">
                  <p className="text-muted-foreground font-mono text-xs tabular-nums">
                    {cert.date}
                    {cert.detail ? ` · ${cert.detail}` : ""}
                  </p>

                  {cert.certificatePdf || cert.verifyUrl ? (
                    <div className="border-border flex flex-wrap items-center gap-3 border-t pt-3.5">
                      {cert.certificatePdf ? (
                        <button
                          type="button"
                          onClick={() => setSelectedCert(cert)}
                          className="text-foreground hover:text-accent-secondary inline-flex items-center gap-1.5 text-xs font-medium transition-colors"
                        >
                          <FileText className="size-3.5" aria-hidden="true" />
                          View certificate
                        </button>
                      ) : null}
                      {cert.verifyUrl ? (
                        <a
                          href={cert.verifyUrl}
                          target="_blank"
                          rel="noopener noreferrer"
                          aria-label={`Verify ${cert.title} credential`}
                          className="text-accent-secondary hover:text-foreground inline-flex items-center gap-1 text-xs font-medium transition-colors"
                        >
                          Verify
                          <ArrowUpRight className="size-3.5" aria-hidden="true" />
                        </a>
                      ) : null}
                    </div>
                  ) : null}
                </div>
              </article>
            ))}
          </div>
        </div>
      </Container>

      <Dialog
        open={selectedCert !== null}
        onOpenChange={(open) => {
          if (!open) setSelectedCert(null);
        }}
      >
        {selectedCert ? (
          <DialogContent
            data-lenis-prevent
            showCloseButton={false}
            className="border-border bg-card max-h-[90svh] overflow-hidden rounded-3xl p-0 sm:max-w-4xl"
          >
            <div className="border-border flex items-start justify-between gap-4 border-b px-6 py-4">
              <DialogHeader className="text-left">
                <DialogTitle className="font-heading text-lg font-medium sm:text-xl">
                  {selectedCert.title}
                </DialogTitle>
                <DialogDescription className="text-muted-foreground text-xs sm:text-sm">
                  {selectedCert.issuer} · {selectedCert.date}
                  {selectedCert.detail ? ` · ${selectedCert.detail}` : ""}
                </DialogDescription>
              </DialogHeader>
              <Button
                type="button"
                variant="ghost"
                size="icon"
                className="shrink-0 rounded-full"
                aria-label="Close certificate preview"
                onClick={() => setSelectedCert(null)}
              >
                <X className="size-4" aria-hidden="true" />
              </Button>
            </div>

            {selectedCert.certificatePdf ? (
              <div className="bg-muted h-[62svh] w-full">
                <iframe
                  src={`${selectedCert.certificatePdf}#view=FitH`}
                  title={`${selectedCert.title} certificate PDF`}
                  className="h-full w-full border-0"
                />
              </div>
            ) : null}

            <div className="border-border flex flex-wrap items-center justify-between gap-3 border-t px-6 py-4">
              <div className="flex flex-wrap items-center gap-3">
                {selectedCert.verifyUrl ? (
                  <Button asChild size="sm" className="rounded-full">
                    <a
                      href={selectedCert.verifyUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <ShieldCheck className="size-4" aria-hidden="true" />
                      Verify online
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
                {selectedCert.certificatePdf ? (
                  <Button
                    asChild
                    variant="outline"
                    size="sm"
                    className="rounded-full"
                  >
                    <a
                      href={selectedCert.certificatePdf}
                      target="_blank"
                      rel="noopener noreferrer"
                    >
                      <FileText className="size-4" aria-hidden="true" />
                      Open PDF
                      <ArrowUpRight className="size-4" aria-hidden="true" />
                    </a>
                  </Button>
                ) : null}
              </div>
              <Button
                type="button"
                variant="ghost"
                size="sm"
                className="rounded-full"
                onClick={() => setSelectedCert(null)}
              >
                Close
              </Button>
            </div>
          </DialogContent>
        ) : null}
      </Dialog>
    </section>
  );
}

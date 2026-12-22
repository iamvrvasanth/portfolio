"use client";

import Link from "next/link";
import { ArrowUp, ArrowUpRight } from "lucide-react";

import { Container } from "@/components/Container";
import { portfolioContent, profile } from "@/data/profile";

export function Footer() {
  return (
    <footer className="border-border w-full overflow-hidden border-t pt-12">
      <Container>
        <div className="border-border flex flex-wrap items-center justify-between gap-6 border-b pb-8">
          <div className="space-y-1.5">
            <p className="section-kicker">{portfolioContent.footer.note}</p>
            <p className="text-muted-foreground text-sm">{profile.location}</p>
          </div>
          <div className="flex flex-wrap items-center gap-6">
            <Link
              href="/projects"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm transition-colors"
            >
              All projects
            </Link>
            {profile.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.id === "email" ? undefined : "_blank"}
                rel={social.id === "email" ? undefined : "noopener noreferrer"}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm transition-colors"
              >
                {social.label}
                <ArrowUpRight className="size-3.5" aria-hidden="true" />
              </a>
            ))}
          </div>
        </div>

        <div className="overflow-hidden py-6">
          <p
            className="footer-wordmark font-heading leading-[0.86] font-medium tracking-[-0.06em] whitespace-nowrap uppercase select-none"
            aria-label={portfolioContent.footer.wordmark}
          >
            {portfolioContent.footer.wordmark}
          </p>
        </div>

        <div className="border-border text-muted-foreground flex flex-wrap items-center justify-between gap-4 border-t py-6 text-xs">
          <span>
            {portfolioContent.footer.copyright} · {profile.name} · Updated{" "}
            {profile.lastUpdated}
          </span>
          <Link
            href="#hero"
            className="hover:text-foreground inline-flex items-center gap-1.5 font-medium transition-colors"
          >
            Back to top
            <ArrowUp className="size-3.5" aria-hidden="true" />
          </Link>
        </div>
      </Container>
    </footer>
  );
}

"use client";

import Link from "next/link";
import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ArrowUpRight } from "lucide-react";

import { Container } from "@/components/Container";
import { profile, portfolioContent } from "@/data/profile";

gsap.registerPlugin(ScrollTrigger);

export function Footer() {
  const wordmarkRef = useRef<HTMLParagraphElement>(null);

  useEffect(() => {
    const wordmark = wordmarkRef.current;
    if (
      !wordmark ||
      window.matchMedia("(prefers-reduced-motion: reduce)").matches
    ) {
      return;
    }

    const tween = gsap.fromTo(
      wordmark,
      { yPercent: 70, opacity: 0.2 },
      {
        yPercent: 0,
        opacity: 1,
        ease: "power3.out",
        scrollTrigger: {
          trigger: wordmark,
          start: "top 95%",
          end: "top 55%",
          scrub: true,
        },
      },
    );
    return () => tween.scrollTrigger?.kill();
  }, []);

  return (
    <footer className="border-border/70 overflow-hidden border-t pt-12">
      <Container>
        <div className="border-border flex flex-wrap items-center justify-between gap-5 border-b pb-7">
          <p className="section-kicker">{portfolioContent.footer.note}</p>
          <div className="flex gap-5">
            {profile.socials.map((social) => (
              <a
                key={social.id}
                href={social.href}
                target={social.id === "email" ? undefined : "_blank"}
                rel={social.id === "email" ? undefined : "noopener noreferrer"}
                className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs transition-colors"
              >
                {social.label}
                <ArrowUpRight className="size-3" />
              </a>
            ))}
          </div>
        </div>
        <div className="overflow-hidden pt-4">
          <p
            ref={wordmarkRef}
            className="footer-wordmark font-heading text-center leading-[0.8] font-medium tracking-[-0.09em] uppercase select-none"
            aria-label={portfolioContent.footer.wordmark}
          >
            {portfolioContent.footer.wordmark}
          </p>
        </div>
        <div className="text-muted-foreground flex flex-wrap justify-between gap-4 py-6 text-[0.65rem]">
          <span>
            {portfolioContent.footer.copyright} · {profile.name}
          </span>
          <Link
            href="#hero"
            className="hover:text-foreground transition-colors"
          >
            Back to top ↑
          </Link>
        </div>
      </Container>
    </footer>
  );
}

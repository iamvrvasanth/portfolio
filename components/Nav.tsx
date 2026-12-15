"use client";

import Link from "next/link";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";

import { ThemeToggle } from "@/components/ThemeToggle";
import { Button } from "@/components/ui/button";
import { Kbd } from "@/components/ui/kbd";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type NavProps = {
  onOpenCommand?: () => void;
};

const primaryLinks = profile.navSections.filter(
  (section) => section.id !== "hero",
);

export function Nav({ onOpenCommand }: NavProps) {
  const [activeId, setActiveId] = useState("hero");
  const [hidden, setHidden] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    let previousY = window.scrollY;
    let frame = 0;

    const handleScroll = () => {
      cancelAnimationFrame(frame);
      frame = requestAnimationFrame(() => {
        const currentY = window.scrollY;
        if (currentY < 48) {
          setHidden(false);
        } else if (Math.abs(currentY - previousY) > 5) {
          setHidden(currentY > previousY);
        }
        previousY = currentY;
      });
    };

    const sections = primaryLinks
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);
    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActiveId(current.target.id);
      },
      { rootMargin: "-30% 0px -60% 0px", threshold: [0, 0.1, 0.3, 0.6] },
    );

    sections.forEach((section) => observer.observe(section));
    window.addEventListener("scroll", handleScroll, { passive: true });

    return () => {
      cancelAnimationFrame(frame);
      observer.disconnect();
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  return (
    <header
      className={cn(
        "floating-nav fixed top-3 left-1/2 z-50 w-[calc(100%-1.25rem)] max-w-[920px] -translate-x-1/2 transition-[transform,opacity] duration-300 sm:top-5",
        hidden && !mobileOpen && "-translate-y-[150%] opacity-0",
      )}
      onFocusCapture={() => setHidden(false)}
    >
      <nav
        className="surface-glass flex min-h-14 items-center justify-between gap-3 rounded-full px-3 py-2 shadow-[0_12px_42px_-24px_rgba(0,0,0,0.8)] sm:px-5"
        aria-label="Primary navigation"
      >
        <Link
          href="/#hero"
          className="font-heading shrink-0 text-sm font-semibold tracking-[-0.04em] whitespace-nowrap"
        >
          {profile.name}
          <span className="text-secondary ml-1">.</span>
        </Link>

        <ul className="hidden items-center gap-1 lg:flex">
          {primaryLinks.map((section) => (
            <li key={section.id}>
              <Link
                href={section.href}
                aria-current={activeId === section.id ? "location" : undefined}
                className={cn(
                  "rounded-full px-3 py-2 text-xs transition-colors duration-200",
                  activeId === section.id
                    ? "text-foreground bg-white/10"
                    : "text-muted-foreground hover:text-foreground",
                )}
              >
                {section.label}
              </Link>
            </li>
          ))}
        </ul>

        <div className="flex items-center gap-1.5">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 rounded-full"
            onClick={onOpenCommand}
            aria-label="Open command palette"
          >
            <Search className="size-4" />
          </Button>
          <ThemeToggle />
          <Link
            href="#contact"
            className="magnetic-link magnetic-link-primary hidden !min-h-9 !px-4 sm:inline-flex"
          >
            Let&apos;s talk
            <ArrowUpRight className="size-3.5" />
          </Link>
          <Button
            type="button"
            variant="ghost"
            size="icon"
            className="size-9 rounded-full lg:hidden"
            aria-expanded={mobileOpen}
            aria-controls="mobile-nav"
            aria-label={mobileOpen ? "Close menu" : "Open menu"}
            onClick={() => setMobileOpen((open) => !open)}
          >
            {mobileOpen ? <X /> : <Menu />}
          </Button>
          <span className="hidden xl:inline-flex">
            <Kbd>⌘K</Kbd>
          </span>
        </div>
      </nav>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="surface-glass mt-2 overflow-hidden rounded-3xl p-2 shadow-2xl lg:hidden"
        >
          <ul className="grid gap-1">
            {primaryLinks.map((section) => (
              <li key={section.id}>
                <Link
                  href={section.href}
                  onClick={() => setMobileOpen(false)}
                  aria-current={
                    activeId === section.id ? "location" : undefined
                  }
                  className={cn(
                    "block rounded-2xl px-4 py-3 text-sm",
                    activeId === section.id
                      ? "text-foreground bg-white/10"
                      : "text-muted-foreground",
                  )}
                >
                  {section.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
      ) : null}
    </header>
  );
}

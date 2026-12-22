"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { ArrowUpRight, Menu, Search, X } from "lucide-react";

import { Container } from "@/components/Container";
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
  const pathname = usePathname();
  const [activeId, setActiveId] = useState("hero");
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 16);
      if (pathname === "/" && y < 160) {
        setActiveId("hero");
      }
    };
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, [pathname]);

  useEffect(() => {
    if (pathname !== "/") return;

    const sections = primaryLinks
      .map((section) => document.getElementById(section.id))
      .filter((element): element is HTMLElement => element !== null);

    if (!sections.length) return;

    const observer = new IntersectionObserver(
      (entries) => {
        const current = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
        if (current) setActiveId(current.target.id);
      },
      { rootMargin: "-25% 0px -60% 0px", threshold: [0, 0.15, 0.4, 0.7] },
    );

    sections.forEach((section) => observer.observe(section));
    return () => observer.disconnect();
  }, [pathname]);

  useEffect(() => {
    if (!mobileOpen) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setMobileOpen(false);
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [mobileOpen]);

  const isLinkActive = (id: string) => {
    if (pathname.startsWith("/projects")) return id === "projects";
    return activeId === id;
  };

  return (
    <header
      className={cn(
        "fixed inset-x-0 top-0 z-50 border-b transition-[background-color,border-color,backdrop-filter] duration-200",
        scrolled || mobileOpen
          ? "surface-glass border-border"
          : "border-transparent bg-transparent",
      )}
    >
      <Container>
        <nav
          className="flex h-16 items-center justify-between gap-4 sm:h-[4.25rem]"
          aria-label="Primary navigation"
        >
          <Link
            href="/#hero"
            className="font-heading text-foreground inline-flex shrink-0 items-center gap-1.5 text-[0.95rem] font-semibold tracking-[-0.03em] whitespace-nowrap"
          >
            <span>{profile.name}</span>
            <span
              className="bg-accent-secondary inline-block size-1.5 rounded-full"
              aria-hidden="true"
            />
          </Link>

          <ul className="hidden items-center gap-1 lg:flex">
            {primaryLinks.map((section) => {
              const active = isLinkActive(section.id);
              return (
                <li key={section.id}>
                  <Link
                    href={section.href}
                    aria-current={active ? "location" : undefined}
                    className={cn(
                      "rounded-full px-3.5 py-2 text-[0.8125rem] font-medium transition-colors duration-150",
                      active
                        ? "bg-muted text-foreground"
                        : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                    )}
                  >
                    {section.label}
                  </Link>
                </li>
              );
            })}
          </ul>

          <div className="flex items-center gap-2">
            <Button
              type="button"
              variant="ghost"
              size="sm"
              className="border-border bg-card/50 text-muted-foreground hover:bg-muted hover:text-foreground hidden h-9 gap-2 rounded-full border px-3 sm:inline-flex"
              onClick={onOpenCommand}
              aria-label="Open command palette"
            >
              <Search className="size-3.5" aria-hidden="true" />
              <span className="text-xs font-normal">Search</span>
              <Kbd className="ml-1 hidden md:inline-flex">⌘K</Kbd>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="border-border bg-card/50 hover:bg-muted size-9 rounded-full border sm:hidden"
              onClick={onOpenCommand}
              aria-label="Open command palette"
            >
              <Search className="size-4" aria-hidden="true" />
            </Button>
            <ThemeToggle />
            <Link
              href="/#contact"
              className="magnetic-link magnetic-link-primary hidden !min-h-9 !px-4 !text-[0.8125rem] sm:inline-flex"
            >
              Let&apos;s talk
              <ArrowUpRight className="size-3.5" aria-hidden="true" />
            </Link>
            <Button
              type="button"
              variant="ghost"
              size="icon"
              className="border-border bg-card/50 hover:bg-muted size-9 rounded-full border lg:hidden"
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav"
              aria-label={mobileOpen ? "Close menu" : "Open menu"}
              onClick={() => setMobileOpen((open) => !open)}
            >
              {mobileOpen ? (
                <X className="size-4" aria-hidden="true" />
              ) : (
                <Menu className="size-4" aria-hidden="true" />
              )}
            </Button>
          </div>
        </nav>
      </Container>

      {mobileOpen ? (
        <div
          id="mobile-nav"
          className="border-border bg-background/95 border-t backdrop-blur-xl lg:hidden"
        >
          <Container className="py-4">
            <ul className="grid gap-1">
              {primaryLinks.map((section) => {
                const active = isLinkActive(section.id);
                return (
                  <li key={section.id}>
                    <Link
                      href={section.href}
                      onClick={() => setMobileOpen(false)}
                      aria-current={active ? "location" : undefined}
                      className={cn(
                        "block rounded-xl px-4 py-3 text-sm font-medium transition-colors",
                        active
                          ? "bg-muted text-foreground"
                          : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                      )}
                    >
                      {section.label}
                    </Link>
                  </li>
                );
              })}
              <li>
                <Link
                  href="/projects"
                  onClick={() => setMobileOpen(false)}
                  className="text-muted-foreground hover:bg-muted/60 hover:text-foreground block rounded-xl px-4 py-3 text-sm font-medium transition-colors"
                >
                  All projects index
                </Link>
              </li>
            </ul>
            <div className="border-border mt-3 border-t pt-3 sm:hidden">
              <Link
                href="/#contact"
                onClick={() => setMobileOpen(false)}
                className="magnetic-link magnetic-link-primary w-full"
              >
                Let&apos;s talk
                <ArrowUpRight className="size-4" aria-hidden="true" />
              </Link>
            </div>
          </Container>
        </div>
      ) : null}
    </header>
  );
}

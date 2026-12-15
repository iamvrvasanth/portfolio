"use client";

import { useCallback, useEffect, useState } from "react";

import {
  CommandPalette,
  useCommandPaletteHotkeys,
} from "@/components/CommandPalette";
import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ShortcutsModal } from "@/components/ShortcutsModal";
import { CustomCursor } from "@/components/portfolio/CustomCursor";
import { LenisProvider } from "@/components/portfolio/LenisProvider";
import { Preloader } from "@/components/portfolio/Preloader";

type SiteChromeProps = {
  children: React.ReactNode;
};

export function SiteChrome({ children }: SiteChromeProps) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  const openShortcuts = useCallback(() => setShortcutsOpen(true), []);

  useCommandPaletteHotkeys(setCommandOpen, openShortcuts);

  useEffect(() => {
    let buffer = "";
    let timer: ReturnType<typeof setTimeout> | undefined;

    const onKey = (event: KeyboardEvent) => {
      const target = event.target as HTMLElement | null;
      const tag = target?.tagName?.toLowerCase();
      if (tag === "input" || tag === "textarea" || target?.isContentEditable) {
        return;
      }

      if (event.key.length !== 1 || event.metaKey || event.ctrlKey) return;

      buffer = (buffer + event.key.toLowerCase()).slice(-6);
      if (buffer === "konami") {
        setShortcutsOpen(true);
        buffer = "";
      }

      clearTimeout(timer);
      timer = setTimeout(() => {
        buffer = "";
      }, 1500);
    };

    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      clearTimeout(timer);
    };
  }, []);

  return (
    <LenisProvider>
      <Preloader />
      <CustomCursor />
      <ScrollProgress />
      <Nav onOpenCommand={() => setCommandOpen(true)} />
      {children}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenShortcuts={openShortcuts}
      />
      <ShortcutsModal open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </LenisProvider>
  );
}

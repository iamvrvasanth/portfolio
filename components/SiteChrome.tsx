"use client";

import { useState } from "react";

import {
  CommandPalette,
  useCommandPaletteHotkeys,
} from "@/components/CommandPalette";
import { Nav } from "@/components/Nav";
import { ScrollProgress } from "@/components/ScrollProgress";
import { ShortcutsModal } from "@/components/ShortcutsModal";
import { LenisProvider } from "@/components/portfolio/LenisProvider";

type SiteChromeProps = {
  children: React.ReactNode;
};

export function SiteChrome({ children }: SiteChromeProps) {
  const [commandOpen, setCommandOpen] = useState(false);
  const [shortcutsOpen, setShortcutsOpen] = useState(false);

  useCommandPaletteHotkeys(setCommandOpen, () => setShortcutsOpen(true));

  return (
    <LenisProvider>
      <ScrollProgress />
      <Nav onOpenCommand={() => setCommandOpen(true)} />
      {children}
      <CommandPalette
        open={commandOpen}
        onOpenChange={setCommandOpen}
        onOpenShortcuts={() => setShortcutsOpen(true)}
      />
      <ShortcutsModal open={shortcutsOpen} onOpenChange={setShortcutsOpen} />
    </LenisProvider>
  );
}

"use client";

import { useRouter } from "next/navigation";
import { useTheme } from "next-themes";
import { useCallback, useEffect, useMemo } from "react";
import { Command } from "cmdk";
import {
  ExternalLink,
  FileText,
  FolderGit,
  Link2,
  Mail,
  Moon,
  Sun,
  Navigation,
} from "lucide-react";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";
import { profile } from "@/data/profile";
import { cn } from "@/lib/utils";

type CommandPaletteProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  onOpenShortcuts?: () => void;
};

export function CommandPalette({
  open,
  onOpenChange,
  onOpenShortcuts,
}: CommandPaletteProps) {
  const router = useRouter();
  const { resolvedTheme, setTheme } = useTheme();

  const run = useCallback(
    (action: () => void) => {
      onOpenChange(false);
      action();
    },
    [onOpenChange],
  );

  const isDark = resolvedTheme === "dark";

  const groups = useMemo(
    () => [
      {
        heading: "Navigate",
        items: profile.navSections.map((section) => ({
          id: `nav-${section.id}`,
          label: section.label,
          icon: Navigation,
          onSelect: () => run(() => router.push(section.href)),
        })),
      },
      {
        heading: "Actions",
        items: [
          {
            id: "theme",
            label: isDark ? "Switch to light theme" : "Switch to dark theme",
            icon: isDark ? Sun : Moon,
            onSelect: () => run(() => setTheme(isDark ? "light" : "dark")),
          },
          {
            id: "shortcuts",
            label: "Keyboard shortcuts",
            icon: FileText,
            onSelect: () =>
              run(() => {
                onOpenShortcuts?.();
              }),
          },
        ],
      },
      {
        heading: "Links",
        items: [
          {
            id: "github",
            label: "Open GitHub",
            icon: FolderGit,
            onSelect: () =>
              run(() =>
                window.open(profile.github, "_blank", "noopener,noreferrer"),
              ),
          },
          {
            id: "linkedin",
            label: "Open LinkedIn",
            icon: Link2,
            onSelect: () =>
              run(() =>
                window.open(profile.linkedin, "_blank", "noopener,noreferrer"),
              ),
          },
          {
            id: "email",
            label: "Email Vasanth",
            icon: Mail,
            onSelect: () =>
              run(() => {
                window.location.href = `mailto:${profile.email}`;
              }),
          },
          {
            id: "projects",
            label: "All projects",
            icon: ExternalLink,
            onSelect: () => run(() => router.push("/projects")),
          },
        ],
      },
    ],
    [isDark, onOpenShortcuts, router, run, setTheme],
  );

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className="overflow-hidden p-0 sm:max-w-lg"
        showCloseButton={false}
      >
        <DialogHeader className="sr-only">
          <DialogTitle>Command palette</DialogTitle>
          <DialogDescription>
            Jump to sections, open links, toggle the theme, and view shortcuts.
          </DialogDescription>
        </DialogHeader>

        <Command className="bg-popover text-popover-foreground flex h-full w-full flex-col">
          <div className="flex items-center gap-2 border-b px-3">
            <Command.Input
              placeholder="Type a command or search…"
              className="placeholder:text-muted-foreground flex h-11 w-full bg-transparent text-sm outline-none"
            />
            <Kbd>Esc</Kbd>
          </div>
          <Command.List className="max-h-80 overflow-y-auto p-2">
            <Command.Empty className="text-muted-foreground py-6 text-center text-sm">
              No results.
            </Command.Empty>
            {groups.map((group) => (
              <Command.Group
                key={group.heading}
                heading={group.heading}
                className="text-muted-foreground [&_[cmdk-group-heading]]:px-2 [&_[cmdk-group-heading]]:py-1.5 [&_[cmdk-group-heading]]:text-xs [&_[cmdk-group-heading]]:font-medium"
              >
                {group.items.map((item) => (
                  <Command.Item
                    key={item.id}
                    value={item.label}
                    onSelect={item.onSelect}
                    className={cn(
                      "data-[selected=true]:bg-muted text-foreground flex cursor-pointer items-center gap-2 rounded-md px-2 py-2 text-sm outline-none",
                    )}
                  >
                    <item.icon className="text-muted-foreground size-4" />
                    {item.label}
                  </Command.Item>
                ))}
              </Command.Group>
            ))}
          </Command.List>
        </Command>
      </DialogContent>
    </Dialog>
  );
}

export function useCommandPaletteHotkeys(
  setOpen: (open: boolean | ((prev: boolean) => boolean)) => void,
  onOpenShortcuts?: () => void,
) {
  useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      const isMod = event.metaKey || event.ctrlKey;
      if (isMod && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setOpen((open) => !open);
        return;
      }

      if (
        event.key === "?" &&
        !event.metaKey &&
        !event.ctrlKey &&
        !event.altKey
      ) {
        const target = event.target as HTMLElement | null;
        const tag = target?.tagName?.toLowerCase();
        const editable =
          tag === "input" || tag === "textarea" || target?.isContentEditable;
        if (!editable) {
          event.preventDefault();
          onOpenShortcuts?.();
        }
      }
    };

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onOpenShortcuts, setOpen]);
}

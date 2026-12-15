"use client";

import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { Kbd } from "@/components/ui/kbd";

type ShortcutsModalProps = {
  open: boolean;
  onOpenChange: (open: boolean) => void;
};

const shortcuts = [
  { keys: ["⌘", "K"], description: "Open command palette" },
  { keys: ["?"], description: "Show keyboard shortcuts" },
  { keys: ["Esc"], description: "Close dialogs / palette" },
];

export function ShortcutsModal({ open, onOpenChange }: ShortcutsModalProps) {
  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Keyboard shortcuts</DialogTitle>
          <DialogDescription>
            Tip: type <span className="font-mono">konami</span> anywhere on the
            page for the same panel (easter egg).
          </DialogDescription>
        </DialogHeader>
        <ul className="space-y-3">
          {shortcuts.map((item) => (
            <li
              key={item.description}
              className="flex items-center justify-between gap-4 text-sm"
            >
              <span className="text-muted-foreground">{item.description}</span>
              <span className="flex items-center gap-1">
                {item.keys.map((key) => (
                  <Kbd key={key}>{key}</Kbd>
                ))}
              </span>
            </li>
          ))}
        </ul>
      </DialogContent>
    </Dialog>
  );
}

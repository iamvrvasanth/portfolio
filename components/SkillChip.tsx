"use client";

import type { Skill, SkillTier } from "@/data/profile";
import { cn } from "@/lib/utils";

type SkillChipProps = {
  skill: Skill;
  selected?: boolean;
  onSelect?: (skillId: string) => void;
  className?: string;
};

const tierStyles: Record<SkillTier, string> = {
  1: "border-primary/40 bg-primary/15 text-foreground hover:bg-primary/25",
  2: "border-border bg-muted/60 text-muted-foreground hover:bg-muted",
  3: "border-dashed border-border/80 bg-transparent text-muted-foreground/80 hover:bg-muted/40",
};

export function SkillChip({
  skill,
  selected = false,
  onSelect,
  className,
}: SkillChipProps) {
  const interactive = typeof onSelect === "function";

  return (
    <button
      type="button"
      disabled={!interactive}
      onClick={() => onSelect?.(skill.id)}
      title={`${skill.name} · ${skill.tierLabel}`}
      aria-pressed={interactive ? selected : undefined}
      className={cn(
        "inline-flex items-center gap-1.5 rounded-lg border px-2.5 py-1 font-mono text-xs transition-colors",
        tierStyles[skill.tier],
        selected && "ring-ring ring-2 ring-offset-2 ring-offset-background",
        !interactive && "cursor-default",
        className,
      )}
    >
      <span>{skill.name}</span>
      <span className="text-[0.65rem] opacity-70">T{skill.tier}</span>
    </button>
  );
}

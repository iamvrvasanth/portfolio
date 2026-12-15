import { cn } from "@/lib/utils";

type StatusPillProps = {
  label: string;
  className?: string;
  pulse?: boolean;
};

export function StatusPill({
  label,
  className,
  pulse = true,
}: StatusPillProps) {
  return (
    <span
      className={cn(
        "glass inline-flex items-center gap-2 rounded-full px-3 py-1.5 text-xs font-medium",
        className,
      )}
    >
      <span className="relative flex size-2">
        {pulse ? (
          <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent-secondary opacity-60" />
        ) : null}
        <span className="relative inline-flex size-2 rounded-full bg-accent-secondary" />
      </span>
      <span className="text-muted-foreground">{label}</span>
    </span>
  );
}

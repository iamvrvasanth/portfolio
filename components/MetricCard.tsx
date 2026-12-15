import { Counter } from "@/components/Counter";
import { Badge } from "@/components/ui/badge";
import type { Metric, MetricKind } from "@/data/profile";
import { metricKindLabel } from "@/data/profile";
import { cn } from "@/lib/utils";

type MetricCardProps = {
  metric: Metric;
  className?: string;
};

function kindVariant(kind: MetricKind): "default" | "secondary" | "outline" {
  if (kind === "projected") return "secondary";
  if (kind === "self-reported") return "outline";
  return "default";
}

export function MetricCard({ metric, className }: MetricCardProps) {
  const showKindBadge = metric.kind !== "measured";

  return (
    <article
      className={cn(
        "glass group relative overflow-hidden rounded-xl p-4 transition-shadow hover:shadow-[0_0_24px_var(--glow-primary)]",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-2">
        <p className="font-mono text-[0.65rem] tracking-wider text-muted-foreground uppercase">
          {metric.label}
        </p>
        {showKindBadge ? (
          <Badge variant={kindVariant(metric.kind)} className="shrink-0">
            {metricKindLabel(metric.kind)}
          </Badge>
        ) : null}
      </div>
      <p className="mt-2 text-2xl font-semibold text-primary sm:text-3xl">
        <Counter
          value={metric.value}
          decimals={metric.decimals ?? 0}
          prefix={metric.prefix}
          suffix={metric.suffix}
          displayValue={metric.displayValue}
        />
      </p>
    </article>
  );
}

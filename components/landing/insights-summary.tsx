import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { TrendingDown, TrendingUp } from "@/components/shared/site-icons";
import { insightsConfig } from "@/config/insights";
import type { InsightSummary } from "@/config/types";
import { cn } from "@/lib/utils";

const number = new Intl.NumberFormat("en-GB");
const percentage = new Intl.NumberFormat("en-GB", { maximumFractionDigits: 1 });

function duration(seconds: number) {
  const minutes = Math.floor(seconds / 60);
  return minutes
    ? `${number.format(minutes)}m ${seconds % 60}s`
    : `${seconds}s`;
}

function compare(current: number | null, before: number | null) {
  let change: number | null = null;
  if (current !== null && before !== null) {
    if (before > 0) change = ((current - before) / before) * 100;
    else if (current === 0) change = 0;
  }
  const isNew = current !== null && current > 0 && before === 0;
  const positive = isNew || (change !== null && change > 0);
  const negative = change !== null && change < 0;
  let label: string | null = null;
  if (isNew) label = insightsConfig.newActivity;
  else if (change !== null) label = `${percentage.format(Math.abs(change))}%`;
  return { label, positive, negative };
}

function Trend({
  current,
  before,
  className,
}: {
  current: number | null;
  before: number | null;
  className?: string;
}) {
  const { label, positive, negative } = compare(current, before);
  if (!label) return null;

  return (
    <span
      title={insightsConfig.comparisonLabel}
      className={cn(
        "text-muted-foreground inline-flex items-center gap-0.5 font-mono tabular-nums",
        positive && "text-success",
        negative && "text-destructive",
        className,
      )}
    >
      {positive ? (
        <TrendingUp className="size-3 shrink-0" />
      ) : negative ? (
        <TrendingDown className="size-3 shrink-0" />
      ) : null}
      <span className="sr-only">
        {positive ? "Up " : negative ? "Down " : ""}
      </span>
      {label}
    </span>
  );
}

function format(key: keyof InsightSummary, value: number | null) {
  if (value === null) return insightsConfig.noData;
  return key === "averageEngagedSeconds"
    ? duration(value)
    : number.format(value);
}

type Metric = (typeof insightsConfig.metrics)[number];

function MetricCard({
  metric,
  summary,
  previous,
}: {
  metric: Metric;
  summary: InsightSummary;
  previous: InsightSummary;
}) {
  const value = summary[metric.key];

  return (
    <div className="group hover:bg-muted/10 relative min-w-0 px-4.5 py-3.5 transition-colors">
      <div
        aria-hidden="true"
        className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100"
      />
      <div className="relative z-10">
        <p className="text-muted-foreground flex items-center justify-between gap-2 text-xs">
          <span>{metric.label}</span>
          {metric.key === "visitors" && (
            <PortfolioSticker name="bars" size={18} />
          )}
          {metric.key === "pageviews" && (
            <PortfolioSticker name="usage" size={18} />
          )}
        </p>
        <p className="mt-1.5 flex flex-wrap items-baseline gap-x-2">
          <span
            className={cn(
              "text-foreground text-[22px]/7 font-medium tracking-tight tabular-nums",
              value === null && "text-muted-foreground text-sm",
            )}
          >
            {format(metric.key, value)}
          </span>
          <Trend
            current={value}
            before={previous[metric.key]}
            className="text-[11px]"
          />
        </p>
      </div>
    </div>
  );
}

export function InsightsSummary({
  summary,
  previous,
}: {
  summary: InsightSummary;
  previous: InsightSummary;
}) {
  const rows = [
    insightsConfig.metrics.slice(0, 2),
    insightsConfig.metrics.slice(2, 4),
  ];

  return (
    <div
      role="group"
      aria-label={insightsConfig.periodLabel}
      className="sm:border-border relative mt-2.5 flex flex-col gap-[15px] sm:grid sm:grid-cols-4 sm:border-y"
    >
      <div
        aria-hidden="true"
        className="border-border pointer-events-none absolute inset-y-0 left-1/2 w-[15px] -translate-x-1/2 border-x"
      />
      <div
        aria-hidden="true"
        className="border-border pointer-events-none absolute inset-y-0 left-[calc(25%-11.25px)] hidden w-[15px] border-x sm:block"
      />
      <div
        aria-hidden="true"
        className="border-border pointer-events-none absolute inset-y-0 left-[calc(75%-3.75px)] hidden w-[15px] border-x sm:block"
      />
      {rows.map((row) => (
        <div
          key={row[0].key}
          className="border-border grid grid-cols-2 gap-[15px] border-y sm:contents"
        >
          {row.map((metric) => (
            <MetricCard
              key={metric.key}
              metric={metric}
              summary={summary}
              previous={previous}
            />
          ))}
        </div>
      ))}
    </div>
  );
}

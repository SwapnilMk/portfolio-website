"use client";

import {
  Area,
  AreaChart,
  ResponsiveContainer,
  Tooltip,
  XAxis,
} from "recharts";

const INSIGHTS_DATA = [
  { day: "Mon", visitors: 24, views: 88 },
  { day: "Tue", visitors: 31, views: 112 },
  { day: "Wed", visitors: 28, views: 96 },
  { day: "Thu", visitors: 42, views: 148 },
  { day: "Fri", visitors: 38, views: 134 },
  { day: "Sat", visitors: 22, views: 74 },
  { day: "Sun", visitors: 35, views: 118 },
];

export function Insights() {
  const totalVisitors = INSIGHTS_DATA.reduce((a, b) => a + b.visitors, 0);
  const totalViews = INSIGHTS_DATA.reduce((a, b) => a + b.views, 0);

  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <div className="flex items-baseline justify-between pr-6">
        <h2 className="section-heading">Insights</h2>
        <span className="font-mono text-[11px] text-muted-foreground">
          Last 7 days
        </span>
      </div>

      <div className="border-t">
        <div className="grid grid-cols-2 border-b">
          <div className="border-r px-6 py-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Visitors
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-semibold tabular-nums">
                {totalVisitors}
              </span>
              <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                +12.4%
              </span>
            </div>
          </div>

          <div className="px-6 py-4">
            <p className="font-mono text-[11px] uppercase tracking-wider text-muted-foreground">
              Views
            </p>
            <div className="mt-1 flex items-baseline gap-2">
              <span className="text-2xl font-semibold tabular-nums">
                {totalViews}
              </span>
              <span className="font-mono text-xs text-emerald-600 dark:text-emerald-400">
                +18.2%
              </span>
            </div>
          </div>
        </div>

        <div className="h-[160px] w-full px-4 py-4">
          <ResponsiveContainer width="100%" height="100%">
            <AreaChart
              data={INSIGHTS_DATA}
              margin={{ top: 6, right: 8, left: 8, bottom: 0 }}
            >
              <defs>
                <linearGradient id="insightsFill" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor="var(--primary)" stopOpacity={0.28} />
                  <stop offset="95%" stopColor="var(--primary)" stopOpacity={0} />
                </linearGradient>
              </defs>
              <XAxis
                dataKey="day"
                axisLine={false}
                tickLine={false}
                tick={{ fontSize: 11, fill: "var(--muted-foreground)" }}
              />
              <Tooltip
                contentStyle={{
                  backgroundColor: "var(--popover)",
                  borderColor: "var(--border)",
                  borderRadius: "8px",
                  fontSize: "12px",
                }}
              />
              <Area
                type="monotone"
                dataKey="views"
                stroke="var(--primary)"
                strokeWidth={2}
                fillOpacity={1}
                fill="url(#insightsFill)"
              />
            </AreaChart>
          </ResponsiveContainer>
        </div>
      </div>
    </section>
  );
}

import Link from "next/link";

import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import type { ComponentDoc } from "@/config/types";

interface ComponentsCatalogProps {
  components: ComponentDoc[];
}

export function ComponentsCatalog({ components }: ComponentsCatalogProps) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2">
      {components.map((c) => {
        return (
          <Link
            key={c.id}
            href={`/components/${c.id}`}
            className="group group/component-card relative flex items-stretch border-b sm:border-b-0"
          >
            <div className="hover:bg-muted/10 relative z-10 flex h-full w-full items-center gap-4 px-4 py-5 transition-colors">
              <PortfolioSticker
                name={c.icon}
                className="micro-transition size-9 shrink-0 motion-safe:pointer-fine:group-hover/component-card:[transform:translateY(-2px)_rotate(6deg)]"
              />
              <div className="flex min-w-0 grow flex-col">
                <div className="flex items-center gap-1.5">
                  <h3 className="text-foreground truncate text-sm font-medium tracking-tight">
                    {c.title}
                  </h3>
                  {c.new && (
                    <span className="bg-primary text-primary-foreground shrink-0 rounded-full px-1.5 py-0.5 font-mono text-[9px] leading-3 font-medium">
                      New
                    </span>
                  )}
                </div>
                <p className="text-muted-foreground mt-1 line-clamp-2 text-xs leading-relaxed">
                  {c.summary ?? c.description}
                </p>
              </div>
            </div>
            <div className="ring-muted-foreground/5 pointer-events-none absolute inset-0 ring-1 ring-inset" />
            <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100" />
          </Link>
        );
      })}
    </div>
  );
}

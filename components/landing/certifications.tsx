import {
  ExpandableGrid,
  type ExpandableCardItem,
} from "@/components/landing/expandable-grid";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { siteConfig } from "@/config/site";
import type { Certification } from "@/config/types";
import SoloLearnIcon from "@/public/sololearn-icon";
import BrandNextjs from "@/public/stacks/nextjs";
import Link from "next/link";
import {
  SiCoursera,
  SiFreecodecamp,
  SiHackerrank,
  SiUdemy,
} from "react-icons/si";

const DEFAULT_VISIBLE_ITEMS = 4;

function resolveCertificationIconKey(
  icon: Certification["icon"],
): ExpandableCardItem["iconKey"] {
  if (icon === SoloLearnIcon) return "sololearn";
  if (icon === BrandNextjs) return "nextjs";
  if (icon === SiFreecodecamp) return "freecodecamp";
  if (icon === SiCoursera) return "coursera";
  if (icon === SiHackerrank) return "hackerrank";
  if (icon === SiUdemy) return "udemy";
  return "bookmark";
}

export function Certifications({ showAll = false }: { showAll?: boolean }) {
  const { title, items } = siteConfig.certifications;

  if (!items || items.length === 0) return null;

  const cards: ExpandableCardItem[] = items.map((item) => ({
    id: item.id,
    url: item.url,
    title: item.title,
    domain: item.domain,
    date: item.date,
    iconKey: resolveCertificationIconKey(item.icon),
  }));

  const initialCards = showAll ? cards : cards.slice(0, DEFAULT_VISIBLE_ITEMS);
  const extraCards =
    !showAll && cards.length > DEFAULT_VISIBLE_ITEMS
      ? cards.slice(DEFAULT_VISIBLE_ITEMS)
      : undefined;

  return (
    <section className="cv-auto border-t border-dashed pt-8">
      {!showAll ? (
        <div className="mb-3 flex items-baseline justify-between pr-6">
          <h2 className="no-js-visible section-heading">{title}</h2>
          <Link
            href="/certifications"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <PortfolioSticker name="carousel" size={18} />
            View all
            <ArrowUpRight className="size-3.5" />
          </Link>
        </div>
      ) : (
        <h2 className="no-js-visible section-heading mb-3">{title}</h2>
      )}

      <ExpandableGrid
        initialCards={initialCards}
        extraCards={extraCards}
        totalCount={items.length}
        itemLabel="certifications"
      />
    </section>
  );
}

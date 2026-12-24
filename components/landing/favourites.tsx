import { PaperFrame } from "@/components/shared/paper-frame";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { getFavouriteMedia } from "@/lib/favourites";
import { Film } from "lucide-react";
import Link from "next/link";
import { Suspense } from "react";

async function FavouritesContent() {
  const { movies, series } = await getFavouriteMedia();
  const preview = [...movies.slice(0, 4), ...series.slice(0, 2)];

  return (
    <div className="grid grid-cols-3 gap-4 px-6 pb-6 sm:grid-cols-6">
      {preview.map((item) => (
        <a
          key={item.title}
          href={item.searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group focus-visible:outline-ring flex flex-col gap-1.5 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <PaperFrame className="bg-muted/20 relative aspect-[2/3] w-full overflow-hidden">
            {item.posterUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.posterUrl}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
              />
            ) : (
              <div className="text-muted-foreground flex size-full items-center justify-center p-2 text-center">
                <Film className="size-5 opacity-50" />
              </div>
            )}
          </PaperFrame>
          <span className="text-foreground group-hover:text-primary line-clamp-1 text-xs font-medium transition-colors">
            {item.title}
          </span>
        </a>
      ))}
    </div>
  );
}

export function Favourites() {
  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <div className="mb-3 flex items-baseline justify-between pr-6">
        <h2 className="section-heading">Favourites</h2>
        <Link
          href="/favourites"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
        >
          <PortfolioSticker name="sparkles" size={18} />
          View all
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>

      <Suspense
        fallback={
          <div className="grid grid-cols-3 gap-4 px-6 pb-6 sm:grid-cols-6">
            {Array.from({ length: 6 }).map((_, i) => (
              <div
                key={i}
                className="bg-muted aspect-[2/3] w-full animate-pulse rounded-md"
              />
            ))}
          </div>
        }
      >
        <FavouritesContent />
      </Suspense>
    </section>
  );
}

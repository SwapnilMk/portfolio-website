import { Footer } from "@/components/landing/footer";
import { PaperFrame } from "@/components/shared/paper-frame";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { getEnabledBooks } from "@/config/books";
import { musicTracks } from "@/config/music";
import {
  getFavouriteMedia,
  type ResolvedFavouriteMedia,
} from "@/lib/favourites";
import { ArrowLeft, Film, Music2 } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Favourites",
  description:
    "Stories, books, songs, movies, and series Swapnil Mahadik has enjoyed and connected with.",
};

function MediaGrid({ items }: { items: ResolvedFavouriteMedia[] }) {
  return (
    <div className="grid grid-cols-2 gap-x-5 gap-y-7 sm:grid-cols-3">
      {items.map((item) => (
        <a
          key={item.title}
          href={item.searchUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="group focus-visible:outline-ring flex flex-col gap-2 focus-visible:outline-2 focus-visible:outline-offset-4"
        >
          <PaperFrame className="bg-muted/20 relative aspect-[2/3] w-full overflow-hidden">
            {item.posterUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={item.posterUrl}
                alt={item.title}
                loading="lazy"
                referrerPolicy="no-referrer"
                className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            ) : (
              <div className="text-muted-foreground flex size-full flex-col items-center justify-center gap-2 p-3 text-center">
                <Film className="size-6 opacity-50" />
                <span className="font-mono text-[11px]">{item.title}</span>
              </div>
            )}
          </PaperFrame>
          <h3 className="text-foreground group-hover:text-primary inline-flex items-center gap-1 text-sm leading-snug font-medium transition-colors">
            <span className="line-clamp-1">{item.title}</span>
            <ArrowUpRight className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-80" />
          </h3>
        </a>
      ))}
    </div>
  );
}

export default async function FavouritesPage() {
  const [{ movies, series }, books] = await Promise.all([
    getFavouriteMedia(),
    Promise.resolve(getEnabledBooks()),
  ]);

  return (
    <>
      <main id="main-content" className="bg-background min-h-dvh pt-16">
        <div className="px-6 pb-6">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-medium italic">
            Favourites
          </h1>
          <p className="text-muted-foreground mt-1.5 max-w-xl text-sm leading-relaxed">
            Stories, books, and songs I&apos;ve enjoyed and connected with,
            across movies, series, reading, and playlists. Some inspired me,
            some made me think, and some I just genuinely loved.
          </p>
        </div>

        {/* Movies */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading mb-4">Movies ({movies.length})</h2>
          <div className="px-6 pb-8">
            <MediaGrid items={movies} />
          </div>
        </section>

        {/* Series */}
        <section className="border-t border-dashed pt-6">
          <h2 className="section-heading mb-4">Series ({series.length})</h2>
          <div className="px-6 pb-8">
            <MediaGrid items={series} />
          </div>
        </section>

        {/* Favourite Books */}
        <section className="border-t border-dashed pt-6">
          <div className="mb-4 flex items-baseline justify-between pr-6">
            <h2 className="section-heading">Books ({books.length})</h2>
            <Link
              href="/books"
              className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-mono text-xs transition-colors"
            >
              View shelf
              <ArrowUpRight className="size-3.5" />
            </Link>
          </div>
          <div className="grid grid-cols-2 gap-x-5 gap-y-7 px-6 pb-8 sm:grid-cols-3">
            {books.map((book) => (
              <a
                key={book.id}
                href={book.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group focus-visible:outline-ring flex flex-col gap-2 focus-visible:outline-2 focus-visible:outline-offset-4"
              >
                <PaperFrame className="bg-muted/20 aspect-[2/3] w-full overflow-hidden">
                  <Image
                    src={book.cover.src}
                    alt={book.cover.alt}
                    fill
                    sizes="(min-width: 640px) 200px, 45vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </PaperFrame>
                <div>
                  <h3 className="text-foreground group-hover:text-primary line-clamp-1 text-sm leading-snug font-medium transition-colors">
                    {book.title}
                  </h3>
                  <p className="text-muted-foreground font-mono text-xs">
                    {book.author}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>

        {/* Favourite Songs */}
        <section className="border-t border-dashed pt-6 pb-8">
          <h2 className="section-heading mb-4">Songs ({musicTracks.length})</h2>
          <div className="grid grid-cols-1 gap-3 px-6 sm:grid-cols-2">
            {musicTracks.map((song) => (
              <a
                key={song.id}
                href={song.spotifySearchUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group border-border bg-card/50 hover:bg-muted/30 flex items-center gap-3 rounded-xl border p-2.5 transition-colors"
              >
                <div className="bg-muted relative size-12 shrink-0 overflow-hidden rounded-lg border">
                  {song.coverUrl ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img
                      src={song.coverUrl}
                      alt={`${song.title} cover`}
                      className="size-full object-cover transition-transform duration-300 group-hover:scale-105"
                    />
                  ) : (
                    <div className="flex size-full items-center justify-center">
                      <Music2 className="text-muted-foreground size-5" />
                    </div>
                  )}
                </div>
                <div className="min-w-0 flex-1">
                  <p className="text-foreground group-hover:text-primary truncate text-sm font-medium transition-colors">
                    {song.title}
                  </p>
                  <p className="text-muted-foreground truncate text-xs">
                    {song.artist}
                  </p>
                </div>
                <ArrowUpRight className="text-muted-foreground size-4 shrink-0 opacity-50 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:opacity-100" />
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

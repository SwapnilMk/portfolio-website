import { BookshelfLazy } from "@/components/landing/bookshelf-lazy";
import { ArrowUpRight } from "@/components/shared/site-icons";
import type { BookshelfBook } from "@/components/ui/bookshelf";
import { bookshelfConfig } from "@/config/books";
import Link from "next/link";

export function Bookshelf({ books }: { books: readonly BookshelfBook[] }) {
  return (
    <section
      className="cv-auto border-t border-dashed pt-4"
      aria-label={bookshelfConfig.title}
    >
      <div className="flex justify-end px-6">
        <Link
          href="/books"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 font-mono text-xs transition-colors"
        >
          View all
          <ArrowUpRight className="size-3.5" />
        </Link>
      </div>
      <BookshelfLazy
        books={books}
        defaultBookId={bookshelfConfig.defaultBookId}
        label={bookshelfConfig.title}
        emptyMessage={bookshelfConfig.empty}
        coverUnavailableMessage={bookshelfConfig.coverUnavailable}
        revealOnScroll
      />
    </section>
  );
}

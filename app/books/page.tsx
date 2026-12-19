import { Footer } from "@/components/landing/footer";
import { PaperFrame } from "@/components/shared/paper-frame";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { getEnabledBooks } from "@/config/books";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Books",
  description:
    "A collection of books Swapnil Mahadik has read and genuinely enjoyed — software, psychology, philosophy, and biographies.",
};

export default function BooksPage() {
  const books = getEnabledBooks();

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
          <h1 className="mt-4 font-serif text-3xl font-medium italic">Books</h1>
          <p className="text-muted-foreground mt-1.5 max-w-xl text-sm leading-relaxed">
            A collection of books I&apos;ve read and genuinely enjoyed. Some
            changed how I think, some taught me something new, and some just
            stayed in my head long after I finished them.
          </p>
        </div>

        <section className="border-t border-dashed px-6 py-8">
          <div className="grid grid-cols-2 gap-x-5 gap-y-8 sm:grid-cols-3">
            {books.map((book) => (
              <a
                key={book.id}
                href={book.sourceUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="group flex flex-col gap-2.5 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-ring"
              >
                <PaperFrame className="aspect-[2/3] w-full overflow-hidden bg-muted/20">
                  <Image
                    src={book.cover.src}
                    alt={book.cover.alt}
                    fill
                    sizes="(min-width: 640px) 200px, 45vw"
                    className="object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                  />
                </PaperFrame>

                <div className="space-y-0.5">
                  <h2 className="text-foreground group-hover:text-primary inline-flex items-center gap-1 text-sm font-semibold leading-snug transition-colors">
                    <span>{book.title}</span>
                    <ArrowUpRight className="size-3 shrink-0 opacity-0 transition-opacity group-hover:opacity-80" />
                  </h2>
                  <p className="text-muted-foreground font-mono text-xs">
                    {book.author}
                  </p>
                </div>
              </a>
            ))}
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}

"use client";

import { PaperFrame } from "@/components/shared/paper-frame";
import { ArrowUpRight } from "@/components/shared/site-icons";
import type { BlogPost } from "@/config/blog";
import { cn } from "@/lib/utils";
import { AnimatePresence, motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useMemo, useState } from "react";

const BLOG_FILTER_PILLS = [
  "All",
  "AI",
  "Next.js",
  "TypeScript",
  "shadcn/ui",
  "Tailwind CSS",
  "React",
] as const;

export function BlogFilterList({ posts }: { posts: BlogPost[] }) {
  const [selected, setSelected] = useState<string>("All");

  const filtered = useMemo(() => {
    if (selected === "All") return posts;
    const q = selected.toLowerCase();
    return posts.filter(
      (post) =>
        post.tags.some((t) => t.toLowerCase().includes(q)) ||
        post.title.toLowerCase().includes(q) ||
        post.summary.toLowerCase().includes(q),
    );
  }, [posts, selected]);

  return (
    <>
      <div className="flex flex-wrap items-center gap-2 px-6 pb-5">
        {BLOG_FILTER_PILLS.map((pill) => {
          const active = selected === pill;
          return (
            <button
              key={pill}
              type="button"
              onClick={() => setSelected(pill)}
              aria-pressed={active}
              className={cn(
                "cursor-pointer rounded-full border px-3 py-1 font-mono text-xs transition-colors",
                active
                  ? "border-foreground bg-foreground text-background"
                  : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              {pill}
            </button>
          );
        })}
      </div>

      <section className="border-t border-dashed">
        {filtered.length === 0 ? (
          <p className="text-muted-foreground px-6 py-12 text-center font-mono text-xs">
            No articles match &ldquo;{selected}&rdquo;.
          </p>
        ) : (
          <motion.div
            key={selected}
            initial={{ opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -4 }}
            transition={{
              default: {
                type: "spring",
                stiffness: 420,
                damping: 34,
                mass: 0.7,
              },
              opacity: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
            }}
            className="divide-y"
          >
            <AnimatePresence initial={false}>
              {filtered.map((post) => (
                <Link
                  key={post.slug}
                  href={`/blog/${post.slug}`}
                  className="group hover:bg-muted/20 focus-visible:bg-muted/20 relative flex items-start gap-4 px-6 py-4 transition-colors focus-visible:outline-none"
                >
                  <PaperFrame className="hidden aspect-[16/10] w-28 shrink-0 overflow-hidden sm:block">
                    <Image
                      src={post.coverImage.src}
                      alt={post.coverImage.alt}
                      width={240}
                      height={150}
                      unoptimized
                      className="size-full object-cover transition-transform duration-300 ease-out group-hover:scale-[1.03]"
                    />
                  </PaperFrame>

                  <div className="min-w-0 flex-1">
                    <div className="flex items-baseline justify-between gap-4">
                      <h2 className="text-foreground group-hover:text-primary text-sm font-semibold transition-colors">
                        {post.title}
                      </h2>
                      <span className="text-muted-foreground shrink-0 font-mono text-[11px]">
                        {post.date}
                      </span>
                    </div>
                    <p className="text-muted-foreground mt-1 line-clamp-2 text-xs leading-relaxed">
                      {post.summary}
                    </p>
                    <div className="text-muted-foreground mt-2.5 flex flex-wrap items-center justify-between gap-2 font-mono text-[11px]">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span>{post.readingTime}</span>
                        {post.tags.slice(0, 3).map((tag) => (
                          <span
                            key={tag}
                            className="border-border bg-muted/40 rounded-full border px-2 py-0.5 text-[10px]"
                          >
                            {tag}
                          </span>
                        ))}
                      </div>
                      <span className="text-foreground/80 group-hover:text-primary inline-flex items-center gap-1 transition-colors">
                        Read more <ArrowUpRight className="size-3" />
                      </span>
                    </div>
                  </div>
                </Link>
              ))}
            </AnimatePresence>
          </motion.div>
        )}
      </section>
    </>
  );
}

import { ArrowUpRight } from "@/components/shared/site-icons";
import { blogPosts } from "@/config/blog";
import Link from "next/link";

export function Blog({ limit = 3 }: { limit?: number }) {
  const posts = limit > 0 ? blogPosts.slice(0, limit) : blogPosts;

  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <div className="flex items-baseline justify-between pr-6">
        <h2 className="section-heading">Blog</h2>
        {limit > 0 && (
          <Link
            href="/blog"
            className="inline-flex items-center gap-1 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            View all
            <ArrowUpRight className="size-3.5" />
          </Link>
        )}
      </div>

      <div className="divide-y border-t">
        {posts.map((post) => (
          <Link
            key={post.slug}
            href={`/blog/${post.slug}`}
            className="group relative block px-6 py-4 transition-colors hover:bg-muted/20 focus-visible:bg-muted/20 focus-visible:outline-none"
          >
            <div className="flex items-baseline justify-between gap-4">
              <h3 className="text-sm font-semibold text-foreground group-hover:text-primary transition-colors">
                {post.title}
              </h3>
              <span className="shrink-0 font-mono text-[11px] text-muted-foreground">
                {post.date}
              </span>
            </div>
            <p className="mt-1 line-clamp-2 text-xs leading-relaxed text-muted-foreground">
              {post.summary}
            </p>
            <div className="mt-2 flex items-center justify-between font-mono text-[11px] text-muted-foreground">
              <span>{post.readingTime}</span>
              <span className="inline-flex items-center gap-1 text-foreground/80 group-hover:text-primary">
                Read more <ArrowUpRight className="size-3" />
              </span>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

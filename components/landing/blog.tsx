import { PaperFrame } from "@/components/shared/paper-frame";
import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { blogPosts } from "@/config/blog";
import Image from "next/image";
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
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <PortfolioSticker name="rail" size={18} />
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
            className="group hover:bg-muted/20 focus-visible:bg-muted/20 relative flex items-start gap-4 px-6 py-4 transition-colors focus-visible:outline-none"
          >
            <PaperFrame className="hidden aspect-[16/10] w-24 shrink-0 overflow-hidden sm:block">
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                width={200}
                height={125}
                unoptimized
                className="size-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
              />
            </PaperFrame>

            <div className="min-w-0 flex-1">
              <div className="flex items-baseline justify-between gap-4">
                <h3 className="text-foreground group-hover:text-primary text-sm font-semibold transition-colors">
                  {post.title}
                </h3>
                <span className="text-muted-foreground shrink-0 font-mono text-[11px]">
                  {post.date}
                </span>
              </div>
              <p className="text-muted-foreground mt-1 line-clamp-2 text-xs leading-relaxed">
                {post.summary}
              </p>
              <div className="text-muted-foreground mt-2 flex items-center justify-between font-mono text-[11px]">
                <span>{post.readingTime}</span>
                <span className="text-foreground/80 group-hover:text-primary inline-flex items-center gap-1">
                  Read more <ArrowUpRight className="size-3" />
                </span>
              </div>
            </div>
          </Link>
        ))}
      </div>
    </section>
  );
}

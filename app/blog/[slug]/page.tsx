import { Footer } from "@/components/landing/footer";
import { blogPosts } from "@/config/blog";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) return { title: "Post not found" };
  return {
    title: post.title,
    description: post.summary,
  };
}

export default async function BlogPostPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = blogPosts.find((p) => p.slug === slug);
  if (!post) notFound();

  return (
    <>
      <main className="min-h-dvh bg-background px-6 pb-16 pt-16">
        <Link
          href="/blog"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          All posts
        </Link>

        <article className="mt-6 space-y-6">
          <header className="space-y-3 border-b border-dashed pb-6">
            <div className="flex items-center gap-2 font-mono text-xs text-muted-foreground">
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="font-serif text-3xl font-medium leading-tight">
              {post.title}
            </h1>
            <p className="text-sm leading-relaxed text-muted-foreground">
              {post.summary}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="rounded-md border border-dashed px-2 py-0.5 font-mono text-[11px] text-muted-foreground"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <div className="space-y-4">
            {post.content.map((para, idx) => (
              <p
                key={idx}
                className="text-sm leading-relaxed text-foreground sm:text-base"
              >
                {para}
              </p>
            ))}
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

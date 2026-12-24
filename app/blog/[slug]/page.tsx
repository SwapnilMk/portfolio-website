import { Footer } from "@/components/landing/footer";
import { PaperFrame } from "@/components/shared/paper-frame";
import { ReadingProgress } from "@/components/shared/reading-progress";
import { ShareActions } from "@/components/shared/share-actions";
import { blogPosts } from "@/config/blog";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Image from "next/image";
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
      <ReadingProgress />
      <main className="bg-background min-h-dvh px-6 pt-16 pb-16">
        <Link
          href="/blog"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
        >
          <ArrowLeft className="size-3.5" />
          All posts
        </Link>

        <article className="mt-6 space-y-8">
          <header className="space-y-3 border-b border-dashed pb-6">
            <div className="text-muted-foreground flex items-center gap-2 font-mono text-xs">
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>
            <h1 className="font-serif text-3xl leading-tight font-medium">
              {post.title}
            </h1>
            <p className="text-muted-foreground text-sm leading-relaxed">
              {post.summary}
            </p>
            <div className="flex flex-wrap gap-1.5 pt-1">
              {post.tags.map((tag) => (
                <span
                  key={tag}
                  className="text-muted-foreground rounded-md border border-dashed px-2 py-0.5 font-mono text-[11px]"
                >
                  {tag}
                </span>
              ))}
            </div>
          </header>

          <figure className="space-y-2">
            <PaperFrame className="aspect-[1200/630] w-full overflow-hidden">
              <Image
                src={post.coverImage.src}
                alt={post.coverImage.alt}
                width={1200}
                height={630}
                priority
                unoptimized
                className="size-full object-cover"
              />
            </PaperFrame>
            <figcaption className="text-muted-foreground text-center font-mono text-[11px]">
              {post.coverImage.caption}
            </figcaption>
          </figure>

          <div className="space-y-8">
            {post.sections.map((section) => (
              <section key={section.heading} className="space-y-3.5">
                <h2 className="text-foreground font-serif text-xl font-medium sm:text-2xl">
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, idx) => (
                  <p
                    key={idx}
                    className="text-muted-foreground text-sm leading-relaxed sm:text-base"
                  >
                    {para}
                  </p>
                ))}
                {section.code && (
                  <div className="bg-muted/30 overflow-hidden rounded-lg border">
                    <div className="text-muted-foreground border-b px-3.5 py-1.5 font-mono text-[11px]">
                      {section.code.title}
                    </div>
                    <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
                      <code>{section.code.snippet}</code>
                    </pre>
                  </div>
                )}
              </section>
            ))}
          </div>

          <div className="border-t border-dashed pt-6">
            <ShareActions title={post.title} path={`/blog/${post.slug}`} />
          </div>
        </article>
      </main>
      <Footer />
    </>
  );
}

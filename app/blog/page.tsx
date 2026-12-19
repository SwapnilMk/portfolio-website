import { BlogFilterList } from "@/components/landing/blog-filter-list";
import { Footer } from "@/components/landing/footer";
import { blogPosts } from "@/config/blog";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Blog",
  description: "Engineering notes and technical articles by Swapnil Mahadik.",
};

export default function BlogPage() {
  return (
    <>
      <main id="main-content" className="bg-background min-h-dvh pt-16">
        <div className="px-6 pb-4">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-medium italic">
            Engineering Notes
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Practical patterns from building full-stack SaaS apps, AI agents,
            shadcn/ui design systems, and backend architectures.
          </p>
        </div>

        <BlogFilterList posts={blogPosts} />
      </main>
      <Footer />
    </>
  );
}

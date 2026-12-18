import { Blog } from "@/components/landing/blog";
import { Footer } from "@/components/landing/footer";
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
      <main className="bg-background min-h-dvh pt-16">
        <div className="px-6 pb-6">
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
            Practical patterns from building full-stack SaaS apps, auth flows,
            and backend systems.
          </p>
        </div>
        <Blog limit={0} />
      </main>
      <Footer />
    </>
  );
}

import { Footer } from "@/components/landing/footer";
import { ArrowLeft, Download, ExternalLink } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Resume",
  description: "Resume of Swapnil Mahadik — Full Stack Developer.",
};

export default function ResumePage() {
  return (
    <>
      <main className="min-h-dvh bg-background px-6 pb-16 pt-16">
        <Link
          href="/"
          className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
        >
          <ArrowLeft className="size-3.5" />
          Back home
        </Link>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-b border-dashed pb-6">
          <div>
            <h1 className="font-serif text-3xl font-medium italic">Resume</h1>
            <p className="mt-1 text-sm text-muted-foreground">
              Swapnil Mahadik — Full Stack Developer
            </p>
          </div>

          <div className="flex items-center gap-2">
            <Link
              href="/resume.pdf"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex h-8 items-center gap-1.5 rounded-full border border-border bg-background px-3.5 font-mono text-xs text-foreground transition-colors hover:bg-muted"
            >
              <ExternalLink className="size-3.5" />
              Open PDF
            </Link>
            <a
              href="/resume.pdf"
              download="Swapnil-Mahadik-Resume.pdf"
              className="inline-flex h-8 items-center gap-1.5 rounded-full bg-foreground px-3.5 font-mono text-xs font-medium text-background transition-opacity hover:opacity-90"
            >
              <Download className="size-3.5" />
              Download
            </a>
          </div>
        </div>

        <div className="mt-6 overflow-hidden rounded-lg border bg-card">
          <iframe
            src="/resume.pdf"
            title="Swapnil Mahadik Resume"
            className="h-[780px] w-full border-0"
          />
        </div>
      </main>
      <Footer />
    </>
  );
}

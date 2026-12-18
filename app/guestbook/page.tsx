import { Footer } from "@/components/landing/footer";
import { Guestbook } from "@/components/landing/guestbook";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Guestbook",
  description: "Leave a note or say hello in Swapnil Mahadik's guestbook.",
};

export default function GuestbookPage() {
  return (
    <>
      <main className="min-h-dvh bg-background pt-16">
        <div className="px-6 pb-6">
          <Link
            href="/"
            className="inline-flex items-center gap-1.5 font-mono text-xs text-muted-foreground transition-colors hover:text-foreground"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-medium italic">
            Guestbook
          </h1>
          <p className="mt-1 text-sm text-muted-foreground">
            Leave a note, feedback on a project, or just say hello.
          </p>
        </div>
        <Guestbook limit={0} />
      </main>
      <Footer />
    </>
  );
}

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
            Guestbook
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            Leave a note, feedback on a project, or just say hello.
          </p>
        </div>
        <Guestbook limit={0} />
      </main>
      <Footer />
    </>
  );
}

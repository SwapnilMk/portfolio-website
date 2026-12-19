import { CertificationsGallery } from "@/components/landing/certifications-gallery";
import { Footer } from "@/components/landing/footer";
import { siteConfig } from "@/config/site";
import { ArrowLeft } from "lucide-react";
import type { Metadata } from "next";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Certifications",
  description:
    "Verified certifications and technical credentials earned by Swapnil Mahadik.",
};

export default function CertificationsPage() {
  const items = siteConfig.certifications.items.map((item) => ({
    id: item.id,
    title: item.title,
    domain: item.domain,
    date: item.date,
    url: item.url,
    image: item.image,
  }));

  return (
    <>
      <main id="main-content" className="bg-background min-h-dvh pt-16">
        <div className="px-6 pb-6">
          <Link
            href="/"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1.5 font-mono text-xs transition-colors"
          >
            <ArrowLeft className="size-3.5" />
            Back home
          </Link>
          <h1 className="mt-4 font-serif text-3xl font-medium italic">
            All Certifications
          </h1>
          <p className="text-muted-foreground mt-1 text-sm">
            {items.length} verified certifications and technical credentials
            across full-stack development, cloud, and algorithms.
          </p>
        </div>

        <CertificationsGallery items={items} />
      </main>
      <Footer />
    </>
  );
}

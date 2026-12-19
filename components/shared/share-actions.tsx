"use client";

import { siteConfig } from "@/config/site";
import { Check, Link2 } from "lucide-react";
import { useState } from "react";
import { FaLinkedin, FaXTwitter } from "react-icons/fa6";

export function ShareActions({
  title,
  path,
}: {
  title: string;
  path: string;
}) {
  const [copied, setCopied] = useState(false);

  const shareUrl = `${siteConfig.meta.url}${path}`;
  const xHref = `https://x.com/intent/tweet?text=${encodeURIComponent(title)}&url=${encodeURIComponent(shareUrl)}`;
  const linkedinHref = `https://www.linkedin.com/sharing/share-offsite/?url=${encodeURIComponent(shareUrl)}`;

  const handleCopy = async () => {
    const urlToCopy =
      typeof window !== "undefined" ? window.location.href : shareUrl;
    try {
      await navigator.clipboard.writeText(urlToCopy);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      // ignore clipboard errors
    }
  };

  return (
    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-dashed pt-5">
      <span className="text-muted-foreground font-mono text-xs">
        Share this page
      </span>
      <div className="flex flex-wrap items-center gap-2">
        <button
          type="button"
          onClick={handleCopy}
          className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-mono text-xs transition-colors"
        >
          {copied ? (
            <>
              <Check className="size-3.5 text-emerald-500" />
              <span className="text-foreground">Copied!</span>
            </>
          ) : (
            <>
              <Link2 className="size-3.5" />
              <span>Copy link</span>
            </>
          )}
        </button>
        <a
          href={xHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on X"
          className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-xs transition-colors"
        >
          <FaXTwitter className="size-3.5" />
          <span>Share on X</span>
        </a>
        <a
          href={linkedinHref}
          target="_blank"
          rel="noopener noreferrer"
          aria-label="Share on LinkedIn"
          className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 items-center gap-1.5 rounded-full border px-3 font-mono text-xs transition-colors"
        >
          <FaLinkedin className="size-3.5" />
          <span>LinkedIn</span>
        </a>
      </div>
    </div>
  );
}

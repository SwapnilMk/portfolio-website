"use client";

import { CopyStatusIcon } from "@/components/showcase/copy-status-icon";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { trackEvent } from "@/lib/analytics";
import { playCopySound } from "@/lib/copy-sound";
import { useCallback, useRef, useState, type ReactNode } from "react";

/**
 * Wraps a markdown-rendered <pre> with a copy button. The <pre> arrives via
 * `children` (see markdown-components.tsx), so this only adds the wrapper —
 * no second <pre>. Reads the text from the inner <code> via a ref so it never
 * needs to touch the raw markdown string.
 */
export function ProseCodeBlock({ children }: { children: ReactNode }) {
  const wrapperRef = useRef<HTMLDivElement>(null);
  const [copied, setCopied] = useState(false);
  const resetRef = useRef<number | undefined>(undefined);

  const handleCopy = useCallback(() => {
    const text = wrapperRef.current?.querySelector("code")?.innerText ?? "";
    if (!text || typeof navigator === "undefined") return;
    navigator.clipboard
      .writeText(text)
      .then(() => {
        playCopySound();
        setCopied(true);
        trackEvent("prose_code_copied", {
          page_path:
            typeof window !== "undefined"
              ? window.location.pathname
              : undefined,
        });
        window.clearTimeout(resetRef.current);
        resetRef.current = window.setTimeout(() => setCopied(false), 2000);
      })
      .catch(() => {});
  }, []);

  return (
    <div
      ref={wrapperRef}
      className="bg-muted/10 group/prose-code relative my-5 rounded-lg border p-0.5"
    >
      <div className="[&_pre]:no-scrollbar relative overflow-hidden rounded-lg border [&_pre]:[scrollbar-width:none] [&_pre::-webkit-scrollbar]:hidden">
        <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-40" />
        <div className="ring-muted-foreground/5 pointer-events-none absolute inset-0 rounded-md ring-1 ring-inset" />
        <div className="relative min-w-0">
          {children}
          <Tooltip>
            <TooltipTrigger asChild>
              <button
                type="button"
                onClick={handleCopy}
                aria-label="Copy code"
                className="text-muted-foreground hover:bg-muted/40 hover:text-foreground focus-visible:ring-ring absolute top-2.5 right-2.5 flex h-7 w-7 items-center justify-center rounded-sm opacity-0 transition-opacity group-hover/prose-code:opacity-100 focus-visible:opacity-100 focus-visible:ring-1 focus-visible:outline-none"
              >
                <CopyStatusIcon status={copied ? "copied" : "idle"} />
              </button>
            </TooltipTrigger>
            <TooltipContent>
              <p>{copied ? "Copied!" : "Copy"}</p>
            </TooltipContent>
          </Tooltip>
        </div>
      </div>
    </div>
  );
}

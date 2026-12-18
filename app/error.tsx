"use client";

import { RotateCcw } from "@/components/shared/site-icons";
import { Button } from "@/components/ui/button";
import { useEffect } from "react";

export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    console.error("Unhandled application error:", error);
  }, [error]);

  return (
    <main
      id="main-content"
      className="bg-background relative flex min-h-dvh flex-col items-center justify-center overflow-x-clip border-b-2 px-6 py-16 text-center"
    >
      <div className="space-y-3">
        <p className="text-destructive font-mono text-xs">
          Something went wrong
        </p>
        <h1 className="text-xl font-medium tracking-tight">
          An error occurred
        </h1>
        <p className="text-muted-foreground max-w-md text-sm">
          {error.message ||
            "An unexpected error occurred while loading this page."}
        </p>
        <div className="pt-4">
          <Button
            onClick={() => reset()}
            variant="outline"
            size="sm"
            className="gap-2 font-sans text-xs"
          >
            <RotateCcw className="size-3.5" />
            Try again
          </Button>
        </div>
      </div>
    </main>
  );
}

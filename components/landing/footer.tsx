import { VisitorCounter } from "@/components/landing/visitor-counter";
import { VisitorCounterSkeleton } from "@/components/skeletons/visitor-counter-skeleton";
import dynamic from "next/dynamic";
import { Suspense } from "react";

const FooterScene = dynamic(() =>
  import("@/components/landing/footer-scene").then((mod) => mod.FooterScene),
);

export function Footer() {
  return (
    <FooterScene>
      <Suspense fallback={<VisitorCounterSkeleton />}>
        <VisitorCounter />
      </Suspense>
    </FooterScene>
  );
}

"use client";

import styles from "@/components/shared/site-header.module.css";
import { SiteNavigationMenu } from "@/components/shared/site-navigation";
import { usePathname } from "next/navigation";

export function BottomNav() {
  const pathname = usePathname();

  return (
    <div
      key={pathname}
      className={`${styles.headerReveal} no-js-visible fixed bottom-[max(1.5rem,env(safe-area-inset-bottom))] left-6 z-50 md:hidden`}
    >
      <SiteNavigationMenu />
    </div>
  );
}

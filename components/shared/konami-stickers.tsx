"use client";

import {
  SiteSticker,
  type SiteStickerName,
} from "@/components/shared/site-sticker";
import { playCopySound } from "@/lib/copy-sound";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import { useCallback, useEffect, useRef, useState } from "react";

const KONAMI_SEQUENCE = [
  "arrowup",
  "arrowup",
  "arrowdown",
  "arrowdown",
  "arrowleft",
  "arrowright",
  "arrowleft",
  "arrowright",
  "b",
  "a",
] as const;

const PARTY_STICKERS: readonly SiteStickerName[] = [
  "pink-dino",
  "starfish",
  "lightning-bolt",
  "red-crab",
  "flower-yellow",
  "flower-red",
  "solid-star",
  "sun-burst",
  "earth",
  "coffee",
];

interface RainDrop {
  id: number;
  name: SiteStickerName;
  leftPct: number;
  delay: number;
  duration: number;
  rotate: number;
  size: number;
}

export function KonamiStickers() {
  const reduceMotion = useReducedMotion() ?? false;
  const [drops, setDrops] = useState<RainDrop[]>([]);
  const [bannerVisible, setBannerVisible] = useState(false);
  const indexRef = useRef(0);
  const timerRef = useRef<number | null>(null);

  const triggerParty = useCallback(() => {
    playCopySound();
    setBannerVisible(true);

    if (!reduceMotion) {
      const now = Date.now();
      const nextDrops: RainDrop[] = Array.from({ length: 18 }, (_, i) => ({
        id: now + i,
        name: PARTY_STICKERS[i % PARTY_STICKERS.length],
        leftPct: 4 + ((i * 19) % 92),
        delay: (i % 6) * 0.08,
        duration: 2.2 + (i % 4) * 0.35,
        rotate: (i % 2 === 0 ? 1 : -1) * (120 + (i % 5) * 45),
        size: 28 + (i % 3) * 8,
      }));
      setDrops(nextDrops);
    }

    if (timerRef.current) window.clearTimeout(timerRef.current);
    timerRef.current = window.setTimeout(() => {
      setDrops([]);
      setBannerVisible(false);
    }, 3400);
  }, [reduceMotion]);

  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return;
      }

      const key = e.key.toLowerCase();
      if (key === KONAMI_SEQUENCE[indexRef.current]) {
        indexRef.current += 1;
        if (indexRef.current === KONAMI_SEQUENCE.length) {
          indexRef.current = 0;
          triggerParty();
        }
      } else {
        indexRef.current = key === KONAMI_SEQUENCE[0] ? 1 : 0;
      }
    };

    const onCustomParty = () => triggerParty();

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("swapnil:sticker-party", onCustomParty);
    return () => {
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("swapnil:sticker-party", onCustomParty);
      if (timerRef.current) window.clearTimeout(timerRef.current);
    };
  }, [triggerParty]);

  if (!bannerVisible && drops.length === 0) return null;

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-[80] overflow-hidden"
    >
      {drops.map((drop) => (
        <motion.div
          key={drop.id}
          initial={{ y: -64, opacity: 0, rotate: 0, scale: 0.7 }}
          animate={{
            y: "105vh",
            opacity: [0, 1, 1, 0],
            rotate: drop.rotate,
            scale: 1,
          }}
          transition={{
            duration: drop.duration,
            delay: drop.delay,
            ease: "easeIn",
          }}
          style={{ left: `${drop.leftPct}%` }}
          className="absolute top-0"
        >
          <SiteSticker name={drop.name} size={drop.size} loading="eager" />
        </motion.div>
      ))}

      <AnimatePresence>
        {bannerVisible && (
          <motion.div
            initial={{ opacity: 0, y: 12, scale: 0.94 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 8, scale: 0.94 }}
            className="bg-popover text-popover-foreground fixed bottom-6 left-1/2 -translate-x-1/2 rounded-full border px-4 py-1.5 font-mono text-xs shadow-lg"
          >
            Sticker party unlocked!
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

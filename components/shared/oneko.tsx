"use client";

import { useEffect, useRef, useState } from "react";

type SpriteCoord = [number, number];

const SPRITE_SETS: Record<string, SpriteCoord[]> = {
  idle: [[-3, -3]],
  alert: [[-7, -3]],
  scratchSelf: [
    [-5, 0],
    [-6, 0],
    [-7, 0],
  ],
  tired: [[-3, -2]],
  sleeping: [
    [-2, 0],
    [-2, -1],
  ],
  N: [
    [-1, -2],
    [-1, -3],
  ],
  NE: [
    [0, -2],
    [0, -3],
  ],
  E: [
    [-3, 0],
    [-3, -1],
  ],
  SE: [
    [-5, -1],
    [-5, -2],
  ],
  S: [
    [-6, -3],
    [-7, -2],
  ],
  SW: [
    [-5, -3],
    [-6, -1],
  ],
  W: [
    [-4, -2],
    [-4, -3],
  ],
  NW: [
    [-1, 0],
    [-1, -1],
  ],
};

const PET_STORAGE_KEY = "swapnil:oneko-pets";
const PET_MESSAGES = [
  "purr!",
  "ship it!",
  "meow~",
  "npm run dev",
  "zZz...",
] as const;

export function OnekoCat() {
  const nekoRef = useRef<HTMLDivElement>(null);
  const [sleeping, setSleeping] = useState(false);
  const [hovered, setHovered] = useState(false);
  const [petCount, setPetCount] = useState(0);
  const [bubble, setBubble] = useState<string | null>(null);
  const bubbleTimerRef = useRef<number | null>(null);
  const stateRef = useRef({
    nekoPosX: 48,
    nekoPosY: 180,
    mousePosX: 48,
    mousePosY: 180,
    frameCount: 0,
    idleTime: 0,
    idleAnimation: null as string | null,
    idleAnimationFrame: 0,
    forceSleep: false,
  });

  useEffect(() => {
    if (typeof window === "undefined") return;
    const reduced = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;
    if (reduced) return;

    const s = stateRef.current;
    s.nekoPosX = Math.max(48, window.innerWidth - 80);
    s.nekoPosY = Math.max(48, window.innerHeight - 100);
    s.mousePosX = s.nekoPosX;
    s.mousePosY = s.nekoPosY;

    const setSprite = (name: string, frame: number) => {
      const el = nekoRef.current;
      if (!el) return;
      const set = SPRITE_SETS[name] ?? SPRITE_SETS.idle;
      const [col, row] = set[frame % set.length];
      el.style.backgroundPosition = `${col * 32}px ${row * 32}px`;
    };

    const resetIdle = () => {
      s.idleAnimation = null;
      s.idleAnimationFrame = 0;
    };

    const onMouseMove = (e: MouseEvent) => {
      s.mousePosX = e.clientX;
      s.mousePosY = e.clientY;
    };

    window.addEventListener("mousemove", onMouseMove, { passive: true });

    let lastTimestamp = 0;
    let rafId = 0;

    const frame = (timestamp: number) => {
      rafId = window.requestAnimationFrame(frame);
      if (timestamp - lastTimestamp < 100) return;
      lastTimestamp = timestamp;

      const el = nekoRef.current;
      if (!el) return;

      s.frameCount += 1;
      const diffX = s.nekoPosX - s.mousePosX;
      const diffY = s.nekoPosY - s.mousePosY;
      const distance = Math.hypot(diffX, diffY);

      if (s.forceSleep || distance < 48) {
        s.idleTime += 1;
        if (
          s.idleTime > 10 &&
          Math.floor(Math.random() * 200) === 0 &&
          !s.idleAnimation
        ) {
          s.idleAnimation = Math.random() > 0.5 ? "sleeping" : "scratchSelf";
        }
        if (s.forceSleep) {
          s.idleAnimation = "sleeping";
        }

        if (s.idleAnimation === "sleeping" || s.idleTime > 40) {
          setSleeping(true);
          if (s.idleAnimationFrame < 8 && !s.forceSleep) {
            setSprite("tired", 0);
          } else {
            setSprite("sleeping", Math.floor(s.idleAnimationFrame / 4));
          }
          s.idleAnimationFrame += 1;
        } else if (s.idleAnimation === "scratchSelf") {
          setSleeping(false);
          setSprite("scratchSelf", s.idleAnimationFrame);
          s.idleAnimationFrame += 1;
          if (s.idleAnimationFrame > 9) resetIdle();
        } else {
          setSleeping(false);
          setSprite("idle", 0);
        }
        return;
      }

      setSleeping(false);
      resetIdle();

      if (s.idleTime > 1) {
        setSprite("alert", 0);
        s.idleTime = Math.min(s.idleTime, 7) - 1;
        return;
      }

      let direction = "";
      direction += diffY / distance > 0.5 ? "N" : "";
      direction += diffY / distance < -0.5 ? "S" : "";
      direction += diffX / distance > 0.5 ? "W" : "";
      direction += diffX / distance < -0.5 ? "E" : "";
      setSprite(direction || "idle", s.frameCount);

      const speed = 10;
      s.nekoPosX -= (diffX / distance) * speed;
      s.nekoPosY -= (diffY / distance) * speed;
      s.nekoPosX = Math.min(Math.max(16, s.nekoPosX), window.innerWidth - 16);
      s.nekoPosY = Math.min(Math.max(16, s.nekoPosY), window.innerHeight - 16);

      el.style.left = `${s.nekoPosX - 16}px`;
      el.style.top = `${s.nekoPosY - 16}px`;
    };

    rafId = window.requestAnimationFrame(frame);
    return () => {
      window.removeEventListener("mousemove", onMouseMove);
      window.cancelAnimationFrame(rafId);
      if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    };
  }, []);

  useEffect(() => {
    try {
      const saved = Number(localStorage.getItem(PET_STORAGE_KEY) || "0");
      if (Number.isFinite(saved) && saved > 0) {
        queueMicrotask(() => setPetCount(saved));
      }
    } catch {
      // ignore storage errors
    }
  }, []);

  const handleClick = () => {
    const s = stateRef.current;
    const nextSleeping = !(sleeping || s.forceSleep);
    if (nextSleeping) {
      s.forceSleep = true;
      setSleeping(true);
    } else {
      s.forceSleep = false;
      s.idleTime = 0;
      s.idleAnimation = null;
      setSleeping(false);
    }

    const nextPets = petCount + 1;
    setPetCount(nextPets);
    try {
      localStorage.setItem(PET_STORAGE_KEY, String(nextPets));
    } catch {
      // ignore storage errors
    }

    const msg = nextSleeping
      ? "nap time"
      : PET_MESSAGES[nextPets % PET_MESSAGES.length];
    setBubble(`${msg} ×${nextPets}`);
    if (bubbleTimerRef.current) window.clearTimeout(bubbleTimerRef.current);
    bubbleTimerRef.current = window.setTimeout(() => setBubble(null), 1600);
  };

  return (
    <div
      ref={nekoRef}
      id="oneko"
      role="button"
      tabIndex={0}
      aria-label={sleeping ? "Wake up cat" : "Put cat to sleep"}
      onClick={handleClick}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          handleClick();
        }
      }}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className="fixed z-50 size-8 cursor-pointer select-none"
      style={{
        left: 48,
        top: 180,
        backgroundImage: "url('/oneko/oneko.gif')",
        imageRendering: "pixelated",
      }}
    >
      {sleeping && (
        <span className="text-muted-foreground pointer-events-none absolute -top-4 left-6 animate-pulse font-mono text-[10px] font-medium">
          zzz
        </span>
      )}
      {bubble ? (
        <span className="bg-popover text-popover-foreground pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-md border px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap shadow-sm">
          {bubble}
        </span>
      ) : (
        hovered && (
          <span className="bg-popover text-popover-foreground pointer-events-none absolute -top-7 left-1/2 -translate-x-1/2 rounded-md border px-1.5 py-0.5 font-mono text-[10px] whitespace-nowrap shadow-sm">
            {sleeping
              ? "Wake up!"
              : petCount > 0
                ? `Pet (${petCount})`
                : "Sleep"}
          </span>
        )
      )}
    </div>
  );
}

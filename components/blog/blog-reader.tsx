"use client";

import {
  EvidenceOrbGL,
  drawOverlayCanvas,
  readThemePalette,
  rgbCss,
  type AgentCursor,
  type RectBox,
  type Rgb,
  type TransferPulse,
} from "@/components/evidence-lens-gl";
import { PaperFrame } from "@/components/shared/paper-frame";
import { useMusic } from "@/components/shared/music-provider";
import { ShareActions } from "@/components/shared/share-actions";
import { playSound } from "@/components/ui-sounds";
import type { BlogPost } from "@/config/blog";
import { Pause, Play, RotateCcw, Square, Volume2 } from "lucide-react";
import Image from "next/image";
import * as React from "react";

interface LineUnit {
  id: string;
  text: string;
  words: number;
  isHeading?: boolean;
  isCode?: boolean;
}

/** Split a paragraph into sentence/line-sized units for line-by-line TTS & highlighting. */
function splitIntoSentences(text: string): string[] {
  const raw = text.match(/[^.!?]+[.!?]+(?:\s+|$)|[^.!?]+$/g);
  if (!raw) return [text];
  const out = raw.map((s) => s.trim()).filter(Boolean);
  return out.length > 0 ? out : [text];
}

function countWords(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function getEnglishVoices(): SpeechSynthesisVoice[] {
  if (typeof window === "undefined" || !("speechSynthesis" in window)) {
    return [];
  }
  const voices = window.speechSynthesis.getVoices();
  const english = voices.filter((v) => v.lang.toLowerCase().startsWith("en"));
  return english.length > 0 ? english : voices;
}

function pickBestVoice(
  voices: SpeechSynthesisVoice[],
): SpeechSynthesisVoice | null {
  if (!voices.length) return null;
  const neural = voices.find((v) =>
    /natural|neural|online|google|samantha|aria|jenny|guy|daniel/i.test(v.name),
  );
  return neural ?? voices.find((v) => v.localService) ?? voices[0] ?? null;
}

/** Paint a lightweight viewport snapshot of readable text for WebGL2 optical loupe magnification. */
function paintViewportTextMirror(
  unitsMap: Map<string, HTMLElement>,
  bgRgb: Rgb,
  dark: boolean,
): HTMLCanvasElement | null {
  if (typeof document === "undefined") return null;
  const w = Math.max(1, window.innerWidth);
  const h = Math.max(1, window.innerHeight);
  const canvas = document.createElement("canvas");
  const scale = Math.min(window.devicePixelRatio || 1, 1.5);
  canvas.width = Math.round(w * scale);
  canvas.height = Math.round(h * scale);
  const ctx = canvas.getContext("2d");
  if (!ctx) return null;

  ctx.scale(scale, scale);
  ctx.fillStyle = rgbCss(bgRgb);
  ctx.fillRect(0, 0, w, h);

  // Subtle emerald dot grid
  ctx.fillStyle = dark
    ? "rgba(52, 211, 153, 0.14)"
    : "rgba(16, 185, 129, 0.12)";
  for (let gx = 8; gx < w; gx += 20) {
    for (let gy = 8; gy < h; gy += 20) {
      ctx.fillRect(gx, gy, 1.5, 1.5);
    }
  }

  ctx.textBaseline = "top";
  for (const el of unitsMap.values()) {
    const rect = el.getBoundingClientRect();
    if (rect.bottom < 0 || rect.top > h) continue;
    const style = getComputedStyle(el);
    ctx.font = `${style.fontWeight} ${style.fontSize} ${style.fontFamily}`;
    ctx.fillStyle = dark
      ? "rgba(244, 244, 245, 0.92)"
      : "rgba(24, 24, 27, 0.92)";

    const firstChild = el.firstChild;
    if (firstChild && firstChild.nodeType === Node.TEXT_NODE) {
      const textNode = firstChild as Text;
      const text = textNode.data;
      const range = document.createRange();
      let lineStart = 0;
      let prevTop: number | null = null;

      for (let i = 0; i <= text.length; i++) {
        if (i < text.length && text[i] !== " " && text[i] !== "\n") continue;
        range.setStart(textNode, lineStart);
        range.setEnd(textNode, i);
        const rects = range.getClientRects();
        const last = rects[rects.length - 1];
        if (last && prevTop !== null && Math.abs(last.top - prevTop) > 4) {
          const prevRange = document.createRange();
          prevRange.setStart(textNode, lineStart);
          prevRange.setEnd(textNode, Math.max(lineStart, i - 1));
          const pr = prevRange.getClientRects()[0];
          if (pr) {
            ctx.fillText(text.slice(lineStart, i - 1).trim(), pr.left, pr.top);
          }
          lineStart = i;
        }
        if (last) prevTop = last.top;
      }
      if (lineStart < text.length) {
        range.setStart(textNode, lineStart);
        range.setEnd(textNode, text.length);
        const r = range.getClientRects()[0];
        if (r) ctx.fillText(text.slice(lineStart).trim(), r.left, r.top);
      }
    } else {
      ctx.fillText(el.textContent ?? "", rect.left, rect.top);
    }
  }
  return canvas;
}

const RATES = [1, 1.25, 1.5, 0.9] as const;
const subscribeNoop = () => () => {};

export function BlogReader({ post }: { post: BlogPost }) {
  const [isReading, setIsReading] = React.useState(false);
  const [isPaused, setIsPaused] = React.useState(false);
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [rate, setRate] = React.useState<number>(1);
  const [voices, setVoices] = React.useState<SpeechSynthesisVoice[]>([]);
  const [selectedVoiceURI, setSelectedVoiceURI] = React.useState<string>("");

  const { isPlaying: isMusicPlaying, togglePlay: toggleMusicPlay } = useMusic();
  const isMusicPlayingRef = React.useRef(isMusicPlaying);
  const toggleMusicPlayRef = React.useRef(toggleMusicPlay);
  const pausedMusicForReadingRef = React.useRef(false);

  React.useEffect(() => {
    isMusicPlayingRef.current = isMusicPlaying;
  }, [isMusicPlaying]);

  React.useEffect(() => {
    toggleMusicPlayRef.current = toggleMusicPlay;
  }, [toggleMusicPlay]);

  const pauseMusicForReading = React.useCallback(() => {
    if (isMusicPlayingRef.current && !pausedMusicForReadingRef.current) {
      pausedMusicForReadingRef.current = true;
      toggleMusicPlayRef.current();
    }
  }, []);

  const resumeMusicIfPaused = React.useCallback(() => {
    if (pausedMusicForReadingRef.current) {
      pausedMusicForReadingRef.current = false;
      if (!isMusicPlayingRef.current) {
        toggleMusicPlayRef.current();
      }
    }
  }, []);

  const ttsSupported = React.useSyncExternalStore(
    subscribeNoop,
    () => typeof window !== "undefined" && "speechSynthesis" in window,
    () => true,
  );

  const bookmarkKey = `blog-reader:bookmark:${post.slug}`;
  const savedBookmarkId = React.useSyncExternalStore(
    React.useCallback((cb) => {
      if (typeof window === "undefined") return () => {};
      window.addEventListener("storage", cb);
      return () => window.removeEventListener("storage", cb);
    }, []),
    () => {
      try {
        return typeof window !== "undefined"
          ? window.localStorage.getItem(bookmarkKey)
          : null;
      } catch {
        return null;
      }
    },
    () => null,
  );

  const abortRef = React.useRef<AbortController | null>(null);
  const unitRefs = React.useRef<Map<string, HTMLElement>>(new Map());
  const orbCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const glassOrbRef = React.useRef<HTMLDivElement>(null);
  const overlayCanvasRef = React.useRef<HTMLCanvasElement>(null);
  const dragHandleRef = React.useRef<HTMLDivElement>(null);
  const readBtnRef = React.useRef<HTMLButtonElement>(null);
  const containerRef = React.useRef<HTMLElement>(null);

  const activeIdRef = React.useRef<string | null>(null);
  const isReadingRef = React.useRef(false);
  const isPausedRef = React.useRef(false);
  const rateRef = React.useRef(1);
  const voiceRef = React.useRef<SpeechSynthesisVoice | null>(null);
  const glOrbRef = React.useRef<EvidenceOrbGL | null>(null);
  const themeRef = React.useRef<{ dark: boolean; bgRgb: Rgb; accent: Rgb }>({
    dark: true,
    bgRgb: [0.05, 0.07, 0.06],
    accent: [0.16, 0.82, 0.56],
  });
  const resumeResolversRef = React.useRef<Array<() => void>>([]);

  const dragRef = React.useRef<{
    active: boolean;
    x: number;
    y: number;
    startX: number;
    startY: number;
  }>({
    active: false,
    x: 0,
    y: 0,
    startX: 0,
    startY: 0,
  });
  const wakeOrbRef = React.useRef<(() => void) | null>(null);
  const lineStartAtRef = React.useRef<number>(0);
  const wordPulseRef = React.useRef<number>(0);
  const speechProgressRef = React.useRef<{
    charEnd: number;
    textLen: number;
    hasBoundary: boolean;
  }>({ charEnd: 0, textLen: 1, hasBoundary: false });
  const waveRef = React.useRef<{ progress: number; strength: number }>({
    progress: 0,
    strength: 0,
  });
  const pulsesRef = React.useRef<TransferPulse[]>([]);

  React.useEffect(() => {
    activeIdRef.current = activeId;
    lineStartAtRef.current = performance.now();
    if (activeId && isReadingRef.current) {
      try {
        window.localStorage.setItem(bookmarkKey, activeId);
      } catch {
        // ignore storage errors
      }
    }
  }, [activeId, bookmarkKey]);

  React.useEffect(() => {
    isReadingRef.current = isReading;
    if (isReading) wakeOrbRef.current?.();
  }, [isReading]);

  React.useEffect(() => {
    isPausedRef.current = isPaused;
  }, [isPaused]);

  React.useEffect(() => {
    rateRef.current = rate;
  }, [rate]);

  React.useEffect(() => {
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;
    const syncVoices = () => {
      const list = getEnglishVoices();
      setVoices(list);
      const best = pickBestVoice(list);
      if (best && !voiceRef.current) {
        voiceRef.current = best;
        setSelectedVoiceURI(best.voiceURI);
      }
    };
    syncVoices();
    window.speechSynthesis.addEventListener("voiceschanged", syncVoices);
    return () => {
      window.speechSynthesis.removeEventListener("voiceschanged", syncVoices);
    };
  }, []);

  React.useEffect(() => {
    if (!selectedVoiceURI || voices.length === 0) return;
    const found = voices.find((v) => v.voiceURI === selectedVoiceURI);
    if (found) voiceRef.current = found;
  }, [selectedVoiceURI, voices]);

  const setUnitRef = React.useCallback(
    (id: string) => (el: HTMLElement | null) => {
      if (el) {
        unitRefs.current.set(id, el);
      } else {
        unitRefs.current.delete(id);
      }
    },
    [],
  );

  const { sectionSentences, units, indexById, remainingWordsById } =
    React.useMemo(() => {
      const list: LineUnit[] = [
        {
          id: "title",
          text: post.title,
          words: countWords(post.title),
          isHeading: true,
        },
        ...splitIntoSentences(post.summary).map((s, idx) => ({
          id: `summary-${idx}`,
          text: s,
          words: countWords(s),
        })),
      ];

      const secMap = post.sections.map((section, sIdx) => {
        list.push({
          id: `s-${sIdx}-h`,
          text: section.heading,
          words: countWords(section.heading),
          isHeading: true,
        });
        const paraSentences = section.paragraphs.map((para, pIdx) => {
          const parts = splitIntoSentences(para);
          parts.forEach((s, lIdx) => {
            list.push({
              id: `s-${sIdx}-p-${pIdx}-l-${lIdx}`,
              text: s,
              words: countWords(s),
            });
          });
          return parts;
        });
        if (section.code) {
          list.push({
            id: `s-${sIdx}-code`,
            text: `Code example: ${section.code.title}`,
            words: countWords(section.code.title) + 2,
            isCode: true,
          });
        }
        return paraSentences;
      });

      const idMap = new Map<string, number>();
      const remMap = new Map<string, number>();
      let runningWords = 0;
      for (let i = list.length - 1; i >= 0; i--) {
        runningWords += list[i].words;
        idMap.set(list[i].id, i);
        remMap.set(list[i].id, runningWords);
      }

      return {
        sectionSentences: secMap,
        units: list,
        indexById: idMap,
        remainingWordsById: remMap,
      };
    }, [post]);

  const summarySentences = React.useMemo(
    () => splitIntoSentences(post.summary),
    [post.summary],
  );

  const remainingMinutesLabel = React.useMemo(() => {
    if (!isReading || !activeId) return null;
    const words = remainingWordsById.get(activeId) ?? 0;
    const mins = words / (165 * rate);
    if (mins < 1) return "<1m left";
    return `${Math.ceil(mins)}m left`;
  }, [isReading, activeId, remainingWordsById, rate]);

  const activeSectionIdx = React.useMemo(() => {
    if (!activeId) return -1;
    const m = activeId.match(/^s-(\d+)-/);
    return m ? Number(m[1]) : -1;
  }, [activeId]);

  // WebGL2 58px refractive companion orb (44px mobile) + optical loupe drag + 2D overlay
  React.useEffect(() => {
    const orbCanvas = orbCanvasRef.current;
    const glassOrb = glassOrbRef.current;
    const overlayCanvas = overlayCanvasRef.current;
    const dragHandle = dragHandleRef.current;
    const host = containerRef.current;
    if (!orbCanvas || !glassOrb || !overlayCanvas || !dragHandle || !host) {
      return;
    }

    const glOrb = new EvidenceOrbGL(orbCanvas);
    if (!glOrb.isReady()) return;
    glOrbRef.current = glOrb;

    const palette = readThemePalette(document.body);
    const dark = palette.dark;
    const bgRgb: Rgb = dark ? [0.05, 0.07, 0.06] : [0.96, 0.98, 0.97];
    const accent: Rgb = dark ? [0.16, 0.82, 0.56] : [0.06, 0.66, 0.44];
    themeRef.current = { dark, bgRgb, accent };

    const uploadDotGrid = () => {
      const bgCanvas = document.createElement("canvas");
      bgCanvas.width = 64;
      bgCanvas.height = 64;
      const bgCtx = bgCanvas.getContext("2d");
      if (bgCtx) {
        bgCtx.fillStyle = rgbCss(bgRgb);
        bgCtx.fillRect(0, 0, 64, 64);
        bgCtx.fillStyle = dark
          ? "rgba(52, 211, 153, 0.14)"
          : "rgba(16, 185, 129, 0.12)";
        for (let gx = 8; gx < 64; gx += 16) {
          for (let gy = 8; gy < 64; gy += 16) {
            bgCtx.fillRect(gx, gy, 1.5, 1.5);
          }
        }
        glOrb.uploadMirror(bgCanvas, 256, 256);
      }
    };
    uploadDotGrid();

    const reducedMotion = window.matchMedia(
      "(prefers-reduced-motion: reduce)",
    ).matches;

    const getOrbSize = () => (window.innerWidth < 640 ? 44 : 58);

    const getIdleAnchor = () => {
      const btnRect = readBtnRef.current?.getBoundingClientRect();
      const orbSize = getOrbSize();
      const offset = orbSize * 0.5 + 10;
      if (btnRect && btnRect.width > 0) {
        const fitsRight =
          btnRect.right + offset + orbSize * 0.5 <= window.innerWidth - 8;
        return {
          x: fitsRight
            ? btnRect.right + offset
            : Math.max(orbSize * 0.5 + 8, btnRect.left - offset),
          y: btnRect.top + btnRect.height * 0.5,
        };
      }
      return { x: window.innerWidth - 56, y: 120 };
    };

    const initial = getIdleAnchor();
    let rafId = 0;
    let running = false;
    let lastTime = performance.now();
    let curX = initial.x;
    let curY = initial.y;
    let velX = 0;
    let velY = 0;
    const restMorph = 0;
    let cursorX = 0;
    let cursorY = 0;
    let hasCursor = false;
    let nextBlinkAt = lastTime + 2200;
    let blink = 0;
    let hadOverlay = false;
    let wasDragging = false;

    const tick = (now: number) => {
      const dt = Math.min(0.05, (now - lastTime) / 1000);
      lastTime = now;

      if (wasDragging && !dragRef.current.active) {
        uploadDotGrid();
      }
      wasDragging = dragRef.current.active;

      const activeEl = activeIdRef.current
        ? unitRefs.current.get(activeIdRef.current)
        : null;

      const idle = getIdleAnchor();
      let targetX = idle.x;
      let targetY = idle.y;
      const cursors: AgentCursor[] = [];
      let hiRects: RectBox[] = [];

      if (dragRef.current.active) {
        targetX = Math.max(
          32,
          Math.min(window.innerWidth - 32, dragRef.current.x),
        );
        targetY = Math.max(
          32,
          Math.min(window.innerHeight - 32, dragRef.current.y),
        );
      }

      if (activeEl) {
        const clientRects = Array.from(activeEl.getClientRects());
        const rect = activeEl.getBoundingClientRect();

        const sp = speechProgressRef.current;
        const charEnd = sp.hasBoundary
          ? sp.charEnd
          : Math.min(
              sp.textLen,
              Math.max(
                1,
                Math.round(
                  ((now - lineStartAtRef.current) / 1000) *
                    14 *
                    rateRef.current,
                ),
              ),
            );

        let spokenRects = clientRects;
        const firstChild = activeEl.firstChild;
        if (firstChild && firstChild.nodeType === Node.TEXT_NODE) {
          const textNode = firstChild as Text;
          const clampedEnd = Math.min(textNode.length, Math.max(1, charEnd));
          try {
            const range = document.createRange();
            range.setStart(textNode, 0);
            range.setEnd(textNode, clampedEnd);
            const r = Array.from(range.getClientRects());
            if (r.length > 0) spokenRects = r;
          } catch {
            // Fallback to full element rects
          }
        }

        hiRects = spokenRects.map((r) => ({
          x: r.left,
          y: r.top,
          w: r.width,
          h: r.height,
        }));

        const activeLineRect = spokenRects[spokenRects.length - 1] ?? rect;
        if (!dragRef.current.active) {
          const rightGutter = Math.min(window.innerWidth - 40, rect.right + 38);
          const clampedY = Math.max(
            72,
            Math.min(
              window.innerHeight - 72,
              activeLineRect.top + activeLineRect.height * 0.5,
            ),
          );
          targetX = rightGutter;
          targetY = clampedY;
        }

        if (!reducedMotion && spokenRects.length > 0 && !isPausedRef.current) {
          const targetCX = activeLineRect.right;
          const targetCY = activeLineRect.top + activeLineRect.height * 0.5;
          if (!hasCursor) {
            cursorX = activeLineRect.left;
            cursorY = targetCY;
            hasCursor = true;
          } else {
            const alpha = 1 - Math.exp(-14 * dt);
            cursorX += (targetCX - cursorX) * alpha;
            cursorY += (targetCY - cursorY) * alpha;
          }
          cursors.push({
            id: "reading",
            x: cursorX,
            y: cursorY,
            painted: hiRects,
            color: accent,
            label: "Reading",
            alpha: 0.94,
          });
        }
      } else {
        hasCursor = false;
      }

      if (reducedMotion) {
        curX = targetX;
        curY = targetY;
        velX = 0;
        velY = 0;
      } else if (dragRef.current.active) {
        const alpha = 1 - Math.exp(-28 * dt);
        const nextX = curX + (targetX - curX) * alpha;
        const nextY = curY + (targetY - curY) * alpha;
        velX = (nextX - curX) / Math.max(dt, 0.001);
        velY = (nextY - curY) / Math.max(dt, 0.001);
        curX = nextX;
        curY = nextY;
      } else {
        const stiffness = 140;
        const damping = 18;
        const ax = (targetX - curX) * stiffness - velX * damping;
        const ay = (targetY - curY) * stiffness - velY * damping;
        velX += ax * dt;
        velY += ay * dt;
        curX += velX * dt;
        curY += velY * dt;
      }

      if (!reducedMotion && now >= nextBlinkAt) {
        const elapsed = now - nextBlinkAt;
        if (elapsed < 160) {
          blink = Math.sin((elapsed / 160) * Math.PI);
        } else {
          blink = 0;
          nextBlinkAt = now + 2600 + Math.random() * 1800;
        }
      }

      if (waveRef.current.strength > 0.005) {
        waveRef.current.progress = Math.min(
          1,
          waveRef.current.progress + dt * 1.9,
        );
        waveRef.current.strength = Math.max(
          0,
          waveRef.current.strength - dt * 1.4,
        );
      } else {
        waveRef.current.strength = 0;
        waveRef.current.progress = 0;
      }

      wordPulseRef.current = Math.max(0, wordPulseRef.current - dt * 5.2);

      if (pulsesRef.current.length > 0) {
        pulsesRef.current = pulsesRef.current
          .map((p) => ({ ...p, t: p.t + dt }))
          .filter((p) => p.t < p.duration);
      }

      const dpr = window.devicePixelRatio || 1;
      hadOverlay = drawOverlayCanvas(
        overlayCanvas,
        window.innerWidth,
        window.innerHeight,
        0,
        curX,
        curY,
        cursors,
        pulsesRef.current,
        null,
        palette.dark,
        dpr,
        hadOverlay,
      );

      const orbSize = getOrbSize();
      const canvasSize = 128;
      orbCanvas.style.transform = `translate3d(${Math.round(curX - canvasSize / 2)}px, ${Math.round(curY - canvasSize / 2)}px, 0)`;
      glassOrb.style.opacity = dragRef.current.active ? "0" : "1";
      glassOrb.style.width = `${orbSize}px`;
      glassOrb.style.height = `${orbSize}px`;
      glassOrb.style.transform = `translate3d(${Math.round(curX - orbSize / 2)}px, ${Math.round(curY - orbSize / 2)}px, 0)`;
      dragHandle.style.width = `${orbSize}px`;
      dragHandle.style.height = `${orbSize}px`;
      dragHandle.style.transform = `translate3d(${Math.round(curX - orbSize / 2)}px, ${Math.round(curY - orbSize / 2)}px, 0)`;

      const combinedPulse = Math.min(
        1,
        0.35 + 0.15 * Math.sin(now * 0.004) + wordPulseRef.current * 0.65,
      );

      glOrb.render(
        {
          docX: curX,
          docY: curY,
          radius: orbSize * 0.5,
          restMorph,
          velX: velX * 0.015,
          velY: velY * 0.015,
          eyeX: Math.max(-1, Math.min(1, -0.35 + velX * 0.002)),
          eyeY: Math.max(-1, Math.min(1, velY * 0.002)),
          blink,
          squint: dragRef.current.active ? 0.35 : wordPulseRef.current * 0.18,
          waveProgress: waveRef.current.progress,
          waveStrength: waveRef.current.strength,
          pulse: combinedPulse,
          time: now * 0.001,
          dark: palette.dark ? 1 : 0,
          loupe: dragRef.current.active ? 1 : 0,
          baseColor: accent,
          waveColor: accent,
          bgColor: bgRgb,
          hiRects: hiRects.slice(0, 2),
          hiColor: accent,
        },
        canvasSize,
        dpr,
      );

      const settled =
        !isReadingRef.current &&
        !dragRef.current.active &&
        Math.hypot(targetX - curX, targetY - curY) < 0.5 &&
        Math.hypot(velX, velY) < 2 &&
        waveRef.current.strength === 0 &&
        wordPulseRef.current === 0 &&
        pulsesRef.current.length === 0 &&
        !hadOverlay;

      if (!settled) {
        rafId = requestAnimationFrame(tick);
      } else {
        running = false;
      }
    };

    const wake = () => {
      if (running) return;
      running = true;
      lastTime = performance.now();
      rafId = requestAnimationFrame(tick);
    };

    wakeOrbRef.current = wake;
    wake();
    window.addEventListener("scroll", wake, { passive: true });
    window.addEventListener("resize", wake);
    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", wake);
      window.removeEventListener("resize", wake);
      wakeOrbRef.current = null;
      glOrbRef.current = null;
    };
  }, []);

  const stopReading = React.useCallback(() => {
    abortRef.current?.abort();
    abortRef.current = null;
    isPausedRef.current = false;
    const resolvers = resumeResolversRef.current.splice(0);
    for (const r of resolvers) r();
    if (typeof window !== "undefined" && "speechSynthesis" in window) {
      window.speechSynthesis.cancel();
    }
    pulsesRef.current = [];
    setIsReading(false);
    setIsPaused(false);
    setActiveId(null);
    resumeMusicIfPaused();
  }, [resumeMusicIfPaused]);

  const togglePause = React.useCallback(() => {
    if (!isReadingRef.current) return;
    if (typeof window === "undefined" || !("speechSynthesis" in window)) return;

    if (isPausedRef.current) {
      isPausedRef.current = false;
      setIsPaused(false);
      pauseMusicForReading();
      window.speechSynthesis.resume();
      const resolvers = resumeResolversRef.current.splice(0);
      for (const r of resolvers) r();
      wakeOrbRef.current?.();
      try {
        playSound("tick", 0.2);
      } catch {
        // ignore audio errors
      }
    } else {
      isPausedRef.current = true;
      setIsPaused(true);
      window.speechSynthesis.pause();
      resumeMusicIfPaused();
    }
  }, [pauseMusicForReading, resumeMusicIfPaused]);

  const waitWhilePaused = React.useCallback((signal: AbortSignal) => {
    if (!isPausedRef.current || signal.aborted) return Promise.resolve();
    return new Promise<void>((resolve) => {
      const onAbort = () => {
        signal.removeEventListener("abort", onAbort);
        resolve();
      };
      signal.addEventListener("abort", onAbort, { once: true });
      resumeResolversRef.current.push(() => {
        signal.removeEventListener("abort", onAbort);
        resolve();
      });
    });
  }, []);

  React.useEffect(() => {
    return () => {
      abortRef.current?.abort();
      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }
      resumeMusicIfPaused();
    };
  }, [resumeMusicIfPaused]);

  React.useEffect(() => {
    if (!isReading) return;
    const onKeyDown = (e: KeyboardEvent) => {
      const tag = (e.target as HTMLElement | null)?.tagName;
      if (tag === "INPUT" || tag === "TEXTAREA" || tag === "SELECT") return;
      if (e.code === "Escape") {
        e.preventDefault();
        stopReading();
      } else if (e.code === "Space") {
        e.preventDefault();
        togglePause();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [isReading, stopReading, togglePause]);

  const speakLine = React.useCallback(
    (text: string, signal: AbortSignal) =>
      new Promise<void>((resolve) => {
        if (
          signal.aborted ||
          typeof window === "undefined" ||
          !("speechSynthesis" in window)
        ) {
          resolve();
          return;
        }

        const synth = window.speechSynthesis;
        speechProgressRef.current = {
          charEnd: 0,
          textLen: Math.max(1, text.length),
          hasBoundary: false,
        };
        const utterance = new SpeechSynthesisUtterance(text);
        utterance.rate = rateRef.current;
        if (voiceRef.current) {
          utterance.voice = voiceRef.current;
        }

        utterance.onboundary = (event) => {
          if (event.name === "word" || event.charLength > 0) {
            const end = Math.min(
              text.length,
              event.charIndex + (event.charLength || 1),
            );
            speechProgressRef.current = {
              charEnd: end,
              textLen: Math.max(1, text.length),
              hasBoundary: true,
            };
            wordPulseRef.current = 1;
          }
        };

        const finish = () => {
          signal.removeEventListener("abort", onAbort);
          resolve();
        };
        const onAbort = () => {
          synth.cancel();
          finish();
        };

        utterance.onend = finish;
        utterance.onerror = finish;
        signal.addEventListener("abort", onAbort, { once: true });
        synth.speak(utterance);
      }),
    [],
  );

  const startReadingFrom = React.useCallback(
    async (startIdx = 0) => {
      abortRef.current?.abort();
      const ac = new AbortController();
      abortRef.current = ac;

      isPausedRef.current = false;
      setIsPaused(false);
      const resolvers = resumeResolversRef.current.splice(0);
      for (const r of resolvers) r();

      if (typeof window !== "undefined" && "speechSynthesis" in window) {
        window.speechSynthesis.cancel();
      }

      setIsReading(true);
      pauseMusicForReading();
      try {
        playSound("tick", 0.25);
      } catch {
        // ignore audio errors
      }

      const palette = containerRef.current
        ? readThemePalette(containerRef.current)
        : null;
      const accent: Rgb = palette?.emerald ?? [0.22, 0.82, 0.58];

      for (let i = Math.max(0, startIdx); i < units.length; i++) {
        const unit = units[i];
        if (ac.signal.aborted) return;
        await waitWhilePaused(ac.signal);
        if (ac.signal.aborted) return;

        setActiveId(unit.id);
        const el = unitRefs.current.get(unit.id);
        el?.scrollIntoView({ behavior: "smooth", block: "center" });

        if (unit.isHeading && i > startIdx) {
          try {
            playSound("pop", 0.18);
          } catch {
            // ignore
          }
        }

        await speakLine(unit.text, ac.signal);
        if (ac.signal.aborted) return;
        await waitWhilePaused(ac.signal);
        if (ac.signal.aborted) return;

        if (el) {
          const r = el.getBoundingClientRect();
          pulsesRef.current.push({
            x0: r.right,
            y0: r.top + r.height * 0.5,
            cx: r.right + 28,
            cy: r.top - 18,
            t: 0,
            duration: 0.42,
            color: accent,
          });
        }
        waveRef.current = { progress: 0, strength: 1 };
      }

      if (!ac.signal.aborted) {
        pulsesRef.current = [];
        setIsReading(false);
        setIsPaused(false);
        setActiveId(null);
        resumeMusicIfPaused();
        try {
          window.localStorage.removeItem(bookmarkKey);
          playSound("success", 0.28);
        } catch {
          // ignore
        }
      }
    },
    [
      units,
      speakLine,
      waitWhilePaused,
      bookmarkKey,
      pauseMusicForReading,
      resumeMusicIfPaused,
    ],
  );

  const handleReadButtonClick = React.useCallback(() => {
    if (isReading) {
      stopReading();
      return;
    }
    void startReadingFrom(0);
  }, [isReading, stopReading, startReadingFrom]);

  const handleResumeBookmark = React.useCallback(() => {
    if (!savedBookmarkId) return;
    const idx = indexById.get(savedBookmarkId) ?? 0;
    void startReadingFrom(idx);
  }, [savedBookmarkId, indexById, startReadingFrom]);

  const cycleRate = React.useCallback(() => {
    setRate(
      (prev) =>
        RATES[
          (RATES.indexOf(prev as (typeof RATES)[number]) + 1) % RATES.length
        ],
    );
  }, []);

  const handleUnitClick = React.useCallback(
    (id: string) => {
      if (!isReading) return;
      const idx = indexById.get(id);
      if (idx !== undefined) {
        void startReadingFrom(idx);
      }
    },
    [isReading, indexById, startReadingFrom],
  );

  const inlineLineClass = (id: string) => {
    if (!isReading) return "transition-opacity duration-300";
    if (activeId === id) {
      return "opacity-100 text-foreground bg-emerald-500/12 decoration-emerald-500/70 underline decoration-2 underline-offset-4 rounded-xs px-0.5 -mx-0.5 cursor-pointer transition-[opacity,background-color,color] duration-200 ease-out";
    }
    return "opacity-25 hover:opacity-60 cursor-pointer transition-opacity duration-300";
  };

  const blockFocusClass = (id: string) => {
    if (!isReading) return "transition-opacity duration-300";
    if (activeId === id) {
      return "opacity-100 border-l-2 border-emerald-500 pl-3 -ml-3.5 bg-emerald-500/[0.06] rounded-r-md py-0.5 cursor-pointer transition-[opacity,background-color,border-color] duration-200 ease-out";
    }
    return "opacity-25 hover:opacity-60 cursor-pointer transition-opacity duration-300";
  };

  const handleOrbPointerDown = React.useCallback(
    (e: React.PointerEvent<HTMLDivElement>) => {
      e.preventDefault();
      // Mirror visible article prose so dragging activates a real magnifying loupe
      const mirror = paintViewportTextMirror(
        unitRefs.current,
        themeRef.current.bgRgb,
        themeRef.current.dark,
      );
      if (mirror && glOrbRef.current) {
        glOrbRef.current.uploadMirror(
          mirror,
          window.innerWidth,
          window.innerHeight,
        );
      }

      dragRef.current = {
        active: true,
        x: e.clientX,
        y: e.clientY,
        startX: e.clientX,
        startY: e.clientY,
      };
      wakeOrbRef.current?.();

      const onMove = (ev: PointerEvent) => {
        dragRef.current.x = ev.clientX;
        dragRef.current.y = ev.clientY;
      };
      const onUp = (ev: PointerEvent) => {
        const moved = Math.hypot(
          ev.clientX - dragRef.current.startX,
          ev.clientY - dragRef.current.startY,
        );
        dragRef.current.active = false;
        window.removeEventListener("pointermove", onMove);
        window.removeEventListener("pointerup", onUp);
        window.removeEventListener("pointercancel", onUp);

        if (moved > 8) {
          const hit = document
            .elementsFromPoint(ev.clientX, ev.clientY)
            .find((el) => el.hasAttribute("data-unit-id"));
          const unitId = hit?.getAttribute("data-unit-id");
          if (unitId) {
            const idx = indexById.get(unitId);
            if (idx !== undefined) {
              try {
                playSound("drop", 0.25);
              } catch {
                // ignore
              }
              void startReadingFrom(idx);
            }
          }
        }
      };

      window.addEventListener("pointermove", onMove);
      window.addEventListener("pointerup", onUp);
      window.addEventListener("pointercancel", onUp);
    },
    [indexById, startReadingFrom],
  );

  return (
    <>
      <canvas
        ref={overlayCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed inset-0 z-40 size-full"
      />
      <div
        ref={glassOrbRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 rounded-full bg-emerald-500/20 shadow-[0_0_24px_rgba(16,185,129,0.28)] ring-1 ring-emerald-400/45 backdrop-blur-md transition-opacity duration-150"
      />
      <canvas
        ref={orbCanvasRef}
        aria-hidden="true"
        className="pointer-events-none fixed top-0 left-0 z-50 size-32 opacity-75"
      />
      <div
        ref={dragHandleRef}
        role="presentation"
        title="Drag companion orb to magnify or drop on any sentence to read from there"
        onPointerDown={handleOrbPointerDown}
        className="fixed top-0 left-0 z-50 size-[58px] cursor-grab touch-none rounded-full active:cursor-grabbing"
      />

      {/* Right-edge hairline section minimap ticks */}
      <nav
        aria-label="Article sections"
        className="fixed top-1/2 right-3 z-30 hidden -translate-y-1/2 flex-col items-end gap-1.5 sm:flex"
      >
        {post.sections.map((section, sIdx) => {
          const isCurrent = activeSectionIdx === sIdx;
          return (
            <button
              key={section.heading}
              type="button"
              title={section.heading}
              onClick={() => {
                const idx = indexById.get(`s-${sIdx}-h`);
                if (idx !== undefined) void startReadingFrom(idx);
              }}
              className={`h-0.5 cursor-pointer rounded-full transition-[width,background-color] duration-200 ease-out ${
                isCurrent
                  ? "w-5 bg-emerald-500"
                  : "bg-muted-foreground/30 hover:bg-foreground/60 w-2.5 hover:w-4"
              }`}
            />
          );
        })}
      </nav>

      <article ref={containerRef} className="mt-6 space-y-8">
        <header className="space-y-3 border-b border-dashed pb-6">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="text-muted-foreground flex items-center gap-2 font-mono text-xs">
              <span>{post.date}</span>
              <span>·</span>
              <span>{post.readingTime}</span>
            </div>

            {ttsSupported && (
              <div className="flex flex-wrap items-center gap-1.5">
                {!isReading && savedBookmarkId && (
                  <button
                    type="button"
                    onClick={handleResumeBookmark}
                    title="Resume from where you left off"
                    className="inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border border-emerald-500/40 bg-emerald-500/10 px-2.5 font-mono text-xs text-emerald-600 transition-colors hover:bg-emerald-500/15 dark:text-emerald-400"
                  >
                    <RotateCcw className="size-3" />
                    <span>Resume</span>
                  </button>
                )}
                {isReading && (
                  <>
                    <button
                      type="button"
                      onClick={togglePause}
                      title={isPaused ? "Resume (Space)" : "Pause (Space)"}
                      className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 cursor-pointer items-center gap-1 rounded-full border px-2.5 font-mono text-xs transition-colors"
                    >
                      {isPaused ? (
                        <Play className="size-3 fill-current" />
                      ) : (
                        <Pause className="size-3 fill-current" />
                      )}
                      <span>{isPaused ? "Resume" : "Pause"}</span>
                    </button>
                    <button
                      type="button"
                      onClick={cycleRate}
                      title="Playback speed"
                      className="border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground inline-flex h-8 cursor-pointer items-center rounded-full border px-2 font-mono text-[11px] transition-colors"
                    >
                      {rate}x
                    </button>
                    {voices.length > 1 && (
                      <select
                        aria-label="Reading voice"
                        value={selectedVoiceURI}
                        onChange={(e) => setSelectedVoiceURI(e.target.value)}
                        className="border-border bg-background text-muted-foreground hover:text-foreground h-8 max-w-[110px] cursor-pointer truncate rounded-full border px-2 font-mono text-[11px] outline-none"
                      >
                        {voices.map((v) => (
                          <option key={v.voiceURI} value={v.voiceURI}>
                            {v.name.replace(/Microsoft |Google /g, "")}
                          </option>
                        ))}
                      </select>
                    )}
                  </>
                )}
                <button
                  ref={readBtnRef}
                  type="button"
                  onClick={handleReadButtonClick}
                  className={`inline-flex h-8 cursor-pointer items-center gap-1.5 rounded-full border px-3 font-mono text-xs transition-colors ${
                    isReading
                      ? "border-emerald-500/50 bg-emerald-500/10 text-emerald-600 hover:bg-emerald-500/15 dark:text-emerald-400"
                      : "border-border bg-background text-muted-foreground hover:bg-muted hover:text-foreground"
                  }`}
                >
                  {isReading ? (
                    <>
                      <Square className="size-3 fill-current" />
                      <span>
                        Stop
                        {remainingMinutesLabel
                          ? ` · ${remainingMinutesLabel}`
                          : ""}
                      </span>
                    </>
                  ) : (
                    <>
                      <Volume2 className="size-3.5" />
                      <span>Read blog</span>
                    </>
                  )}
                </button>
              </div>
            )}
          </div>

          <h1
            ref={setUnitRef("title")}
            data-unit-id="title"
            onClick={() => handleUnitClick("title")}
            className={`font-serif text-3xl leading-tight font-medium ${blockFocusClass("title")}`}
          >
            {post.title}
          </h1>
          <p className="text-muted-foreground text-sm leading-relaxed">
            {summarySentences.map((sentence, idx) => {
              const id = `summary-${idx}`;
              return (
                <React.Fragment key={id}>
                  <span
                    ref={setUnitRef(id)}
                    data-unit-id={id}
                    onClick={() => handleUnitClick(id)}
                    className={inlineLineClass(id)}
                  >
                    {sentence}
                  </span>
                  {idx < summarySentences.length - 1 ? " " : ""}
                </React.Fragment>
              );
            })}
          </p>
          <div
            className={`flex flex-wrap gap-1.5 pt-1 transition-opacity duration-300 ${
              isReading ? "opacity-25" : "opacity-100"
            }`}
          >
            {post.tags.map((tag) => (
              <span
                key={tag}
                className="text-muted-foreground rounded-md border border-dashed px-2 py-0.5 font-mono text-[11px]"
              >
                {tag}
              </span>
            ))}
          </div>
        </header>

        <figure
          className={`space-y-2 transition-opacity duration-300 ${
            isReading ? "opacity-25" : "opacity-100"
          }`}
        >
          <PaperFrame className="aspect-[1200/630] w-full overflow-hidden">
            <Image
              src={post.coverImage.src}
              alt={post.coverImage.alt}
              width={1200}
              height={630}
              priority
              unoptimized
              className="size-full object-cover"
            />
          </PaperFrame>
          <figcaption className="text-muted-foreground text-center font-mono text-[11px]">
            {post.coverImage.caption}
          </figcaption>
        </figure>

        <div className="space-y-8">
          {post.sections.map((section, sIdx) => {
            const headingId = `s-${sIdx}-h`;
            const codeId = `s-${sIdx}-code`;
            return (
              <section key={section.heading} className="space-y-3.5">
                <h2
                  ref={setUnitRef(headingId)}
                  data-unit-id={headingId}
                  onClick={() => handleUnitClick(headingId)}
                  className={`text-foreground font-serif text-xl font-medium sm:text-2xl ${blockFocusClass(headingId)}`}
                >
                  {section.heading}
                </h2>
                {section.paragraphs.map((para, pIdx) => {
                  const lines = sectionSentences[sIdx]?.[pIdx] ?? [para];
                  const hasActiveLine = lines.some(
                    (_, lIdx) => activeId === `s-${sIdx}-p-${pIdx}-l-${lIdx}`,
                  );
                  return (
                    <p
                      key={pIdx}
                      className={`text-muted-foreground text-sm leading-relaxed sm:text-base ${
                        isReading && hasActiveLine
                          ? "-ml-3.5 border-l-2 border-emerald-500 pl-3 transition-[border-color] duration-200 ease-out"
                          : ""
                      }`}
                    >
                      {lines.map((line, lIdx) => {
                        const lineId = `s-${sIdx}-p-${pIdx}-l-${lIdx}`;
                        return (
                          <React.Fragment key={lineId}>
                            <span
                              ref={setUnitRef(lineId)}
                              data-unit-id={lineId}
                              onClick={() => handleUnitClick(lineId)}
                              className={inlineLineClass(lineId)}
                            >
                              {line}
                            </span>
                            {lIdx < lines.length - 1 ? " " : ""}
                          </React.Fragment>
                        );
                      })}
                    </p>
                  );
                })}
                {section.code && (
                  <div
                    ref={setUnitRef(codeId)}
                    data-unit-id={codeId}
                    onClick={() => handleUnitClick(codeId)}
                    className={`bg-muted/30 overflow-hidden rounded-lg border ${
                      isReading
                        ? activeId === codeId
                          ? "opacity-100 ring-1 ring-emerald-500/60 transition-[opacity,box-shadow] duration-200 ease-out"
                          : "cursor-pointer opacity-25 transition-opacity duration-300 hover:opacity-60"
                        : "transition-opacity duration-300"
                    }`}
                  >
                    <div className="text-muted-foreground border-b px-3.5 py-1.5 font-mono text-[11px]">
                      {section.code.title}
                    </div>
                    <pre className="overflow-x-auto p-3.5 font-mono text-xs leading-relaxed">
                      <code>{section.code.snippet}</code>
                    </pre>
                  </div>
                )}
              </section>
            );
          })}
        </div>

        <div className="border-t border-dashed pt-6">
          <ShareActions title={post.title} path={`/blog/${post.slug}`} />
        </div>
      </article>
    </>
  );
}

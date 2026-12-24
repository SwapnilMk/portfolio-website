"use client";

import { RotatingGlobe } from "@/components/landing/rotating-globe";
import { WritingUnderline } from "@/components/landing/writing-underline";
import { MusicPlayer } from "@/components/landing/music-player";
import {
  SiteSticker,
  type SiteStickerName,
} from "@/components/shared/site-sticker";
import { heroConfig } from "@/config/hero";
import { personalClientConfig } from "@/config/site-client";
import { socialsConfig } from "@/config/socials";
import { playCopySound } from "@/lib/copy-sound";
import Peerlist from "@/public/peerlist";
import {
  ArrowRight,
  BadgeCheck,
  Calendar,
  FileText,
  Mail,
  MessageCircle,
  Terminal,
} from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import dynamic from "next/dynamic";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { FaDiscord, FaGithub, FaLinkedin, FaXTwitter } from "react-icons/fa6";
import styles from "./hero.module.css";

const SiteCommandPalette = dynamic(
  () =>
    import("@/components/shared/site-command-palette").then(
      (mod) => mod.SiteCommandPalette,
    ),
  { ssr: false },
);

const HERO_STICKERS: readonly SiteStickerName[] = [
  "crt-monitor",
  "pink-dino",
  "coffee",
  "earth",
  "lightning-bolt",
  "starfish",
  "sun-burst",
];

const ROLES = [
  "Full Stack Developer",
  "Software Engineer",
  "MERN & Next.js Developer",
  "AWS & DevOps Engineer",
  "SSR & Technical SEO",
];

const locationTimeFormatter = new Intl.DateTimeFormat("en-US", {
  timeZone: personalClientConfig.location.timeZone,
  hour: "numeric",
  minute: "2-digit",
  second: "2-digit",
  hour12: true,
});

function AnimatedClock({ time }: { time: string }) {
  if (!time) return <span>--:--:--</span>;
  return (
    <span className="inline-flex items-center tabular-nums">
      {time.split("").map((char, idx) => {
        const isDigit = /\d/.test(char);
        if (!isDigit) {
          return (
            <span key={`sep-${idx}`} className="inline-block whitespace-pre">
              {char}
            </span>
          );
        }
        return (
          <span
            key={`slot-${idx}`}
            className="relative inline-flex h-[1.25em] w-[0.62em] items-center justify-center overflow-hidden"
          >
            <AnimatePresence mode="popLayout" initial={false}>
              <motion.span
                key={`${idx}-${char}`}
                initial={{ y: "75%", opacity: 0, filter: "blur(2px)" }}
                animate={{ y: "0%", opacity: 1, filter: "blur(0px)" }}
                exit={{ y: "-75%", opacity: 0, filter: "blur(2px)" }}
                transition={{ type: "spring", stiffness: 450, damping: 30 }}
                className="inline-block"
              >
                {char}
              </motion.span>
            </AnimatePresence>
          </span>
        );
      })}
    </span>
  );
}

const emptyLocationTime = () => "";

function subscribeToLocationTime(onStoreChange: () => void) {
  const intervalId = window.setInterval(onStoreChange, 1000);
  return () => window.clearInterval(intervalId);
}

function getLocationTimeSnapshot() {
  return locationTimeFormatter.format(new Date());
}

export function Hero() {
  const [revealed, setRevealed] = useState(false);
  const [globeHovered, setGlobeHovered] = useState(false);
  const [roleIndex, setRoleIndex] = useState(0);
  const [stickerIndex, setStickerIndex] = useState(0);
  const locationTime = useSyncExternalStore(
    subscribeToLocationTime,
    getLocationTimeSnapshot,
    emptyLocationTime,
  );
  const [paletteOpen, setPaletteOpen] = useState(false);
  const [paletteMounted, setPaletteMounted] = useState(false);

  const [beforeHighlight, afterHighlight] = heroConfig.description.split(
    heroConfig.descriptionHighlight,
  );
  const isHeadlineAfterPunctuation = Boolean(
    heroConfig.headlineAfter && /^[.,!?;:]/.test(heroConfig.headlineAfter),
  );
  const headlineAfter = heroConfig.headlineAfter
    ? isHeadlineAfterPunctuation
      ? heroConfig.headlineAfter
      : ` ${heroConfig.headlineAfter}`
    : "";

  useEffect(() => {
    const id = window.setInterval(() => {
      setRoleIndex((prev) => (prev + 1) % ROLES.length);
    }, 3200);
    return () => window.clearInterval(id);
  }, []);

  const socialIconMap: Record<string, React.ReactNode> = {
    x: <FaXTwitter className="size-4" />,
    linkedin: <FaLinkedin className="size-4" />,
    github: <FaGithub className="size-4" />,
    peerlist: <Peerlist size="16" />,
    discord: <FaDiscord className="size-4" />,
    gmail: <Mail className="size-4" />,
  };

  const orderedSocialIds = [
    "x",
    "linkedin",
    "github",
    "peerlist",
    "discord",
    "gmail",
  ];
  const heroSocials = orderedSocialIds
    .map((id) => socialsConfig.find((s) => s.id === id && s.enabled !== false))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <section className="relative z-20 space-y-4 px-6 pt-0 pb-2">
      {/* Avatar overlapping banner + Live clock */}
      <div className="relative -mt-9 flex flex-col items-start gap-3 sm:-mt-11 sm:flex-row sm:items-end sm:justify-between">
        <div className="flex items-end gap-2.5">
          <div className="relative">
            <motion.span
              aria-hidden="true"
              initial={false}
              animate={{
                scale: revealed ? 1 : 0.86,
                opacity: revealed ? 1 : 0,
              }}
              transition={{ type: "spring", stiffness: 320, damping: 22 }}
              className="border-muted-foreground/50 pointer-events-none absolute -inset-1.5 rounded-full border-2"
            />
            <motion.button
              type="button"
              onClick={() => setRevealed((r) => !r)}
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.93 }}
              transition={{ type: "spring", stiffness: 420, damping: 24 }}
              aria-label={
                revealed ? "Show illustrated avatar" : "Reveal profile photo"
              }
              style={{ perspective: "600px" }}
              className="border-background bg-muted focus-visible:ring-ring relative size-16 shrink-0 cursor-pointer overflow-hidden rounded-full border-4 shadow-sm focus-visible:ring-2 focus-visible:outline-none sm:size-20"
            >
              <motion.div
                initial={false}
                animate={{ rotateY: revealed ? 180 : 0 }}
                transition={{ type: "spring", stiffness: 360, damping: 26 }}
                style={{ transformStyle: "preserve-3d" }}
                className="relative size-full"
              >
                <div
                  style={{ backfaceVisibility: "hidden" }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/images/profile-anime-avatar.jpg"
                    alt={personalClientConfig.avatar.alt}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
                <div
                  style={{
                    backfaceVisibility: "hidden",
                    transform: "rotateY(180deg)",
                  }}
                  className="absolute inset-0"
                >
                  <Image
                    src="/swapnil-profile.jpg"
                    alt={personalClientConfig.avatar.alt}
                    fill
                    sizes="80px"
                    className="object-cover object-top"
                    priority
                  />
                </div>
              </motion.div>
            </motion.button>
          </div>

          <div className="text-muted-foreground mb-2 hidden items-center gap-1.5 font-serif text-sm italic select-none sm:flex">
            <motion.svg
              viewBox="0 0 28 16"
              fill="none"
              className="text-muted-foreground/70 h-3.5 w-6"
              aria-hidden="true"
              animate={{ x: revealed ? -2 : 0 }}
              transition={{ type: "spring", stiffness: 350, damping: 20 }}
            >
              <path
                d="M26 12C19 5 11 4 3 8M3 8L8 4M3 8L7 12"
                stroke="currentColor"
                strokeWidth="1.4"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </motion.svg>
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={revealed ? "found" : "click"}
                initial={{ opacity: 0, y: 4 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.18 }}
              >
                {revealed ? "you found me :)" : "click me!"}
              </motion.span>
            </AnimatePresence>
          </div>
        </div>

        <div className="text-muted-foreground flex flex-wrap items-center justify-start gap-x-2 gap-y-1 font-mono text-[11px] sm:mb-2 sm:justify-end sm:text-xs">
          <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-500/25 bg-emerald-500/10 px-2 py-0.5 font-sans text-[11px] font-medium text-emerald-600 dark:text-emerald-400">
            <span className="relative flex size-1.5">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-1.5 rounded-full bg-emerald-500" />
            </span>
            Available for work
          </span>
          <span aria-hidden="true" className="text-muted-foreground/50">
            ·
          </span>
          <span
            onMouseEnter={() => setGlobeHovered(true)}
            onMouseLeave={() => setGlobeHovered(false)}
            className="inline-flex cursor-default items-center gap-1"
          >
            <RotatingGlobe
              isHovered={globeHovered}
              className="size-3.5 shrink-0"
            />
            <span>{personalClientConfig.location.label}</span>
          </span>
          <span aria-hidden="true" className="text-muted-foreground/50">
            ·
          </span>
          <span className="border-muted-foreground/50 inline-flex items-center gap-1 border-b border-dotted pb-px">
            <AnimatedClock time={locationTime} />
            <span>IST</span>
          </span>
        </div>
      </div>

      {/* Name + Verified Badge + Rotating Role */}
      <div className="space-y-1">
        <h1 className="flex items-center gap-2 text-2xl font-bold tracking-tight sm:text-3xl">
          <span>{personalClientConfig.fullName}</span>
          <BadgeCheck
            className="size-6 shrink-0 fill-sky-500 text-white dark:text-zinc-950"
            aria-label="Verified"
          />
        </h1>
        <div className="relative h-6 overflow-hidden">
          <AnimatePresence mode="wait" initial={false}>
            <motion.p
              key={ROLES[roleIndex]}
              initial={{ opacity: 0, y: 8, filter: "blur(4px)" }}
              animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
              exit={{ opacity: 0, y: -8, filter: "blur(4px)" }}
              transition={{ duration: 0.32, ease: [0.22, 1, 0.36, 1] }}
              className="text-muted-foreground text-sm font-medium"
            >
              {ROLES[roleIndex]}
            </motion.p>
          </AnimatePresence>
        </div>
      </div>

      {/* Pill CTAs */}
      <div className="flex flex-wrap items-center gap-2.5">
        <Link
          href="/resume"
          className="bg-foreground text-background inline-flex h-8 items-center gap-1.5 rounded-full px-3.5 text-xs font-medium transition-opacity hover:opacity-90"
        >
          <FileText className="size-3.5" />
          Resume
        </Link>
        <Link
          href="/#contact"
          className="border-border bg-background text-foreground hover:bg-muted inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors"
        >
          <MessageCircle className="size-3.5" />
          Let&apos;s Talk
        </Link>
        <Link
          href="https://cal.com/swapnilmk/15min"
          target="_blank"
          rel="noopener noreferrer"
          className="border-border bg-background text-foreground hover:bg-muted inline-flex h-8 items-center gap-1.5 rounded-full border px-3.5 text-xs font-medium transition-colors"
        >
          <Calendar className="size-3.5" />
          Book a call
        </Link>
      </div>

      {/* Headline + Description matching adityaojha-main design */}
      <div className="space-y-1.5 pt-1">
        <h2
          className={`${styles.headline} no-js-visible text-lg leading-[1.15] font-semibold tracking-tight text-balance sm:leading-[1.05]`}
        >
          <span className="sm:whitespace-nowrap">
            {heroConfig.headlineBefore}{" "}
            <motion.button
              type="button"
              whileTap={{ scale: 0.86, rotate: -12 }}
              onClick={() => {
                playCopySound();
                setStickerIndex((i) => (i + 1) % HERO_STICKERS.length);
              }}
              aria-label="Cycle hero sticker"
              title="Click to cycle sticker"
              className="inline-flex cursor-pointer items-center align-baseline focus-visible:outline-2 focus-visible:outline-offset-2"
            >
              <SiteSticker
                name={HERO_STICKERS[stickerIndex]}
                size="1.2em"
                loading="eager"
                className={`${styles.headlineSticker} no-js-visible`}
              />
            </motion.button>{" "}
            {heroConfig.highlightedPhrases[0]}
            {!heroConfig.highlightedPhrases[1] && isHeadlineAfterPunctuation
              ? headlineAfter
              : null}
          </span>
          {heroConfig.highlightedPhrases[1] ? (
            <>
              {" "}
              <span className="sm:whitespace-nowrap">
                in{" "}
                <WritingUnderline delay={0.35}>
                  {heroConfig.highlightedPhrases[1]}
                </WritingUnderline>
                {isHeadlineAfterPunctuation ? headlineAfter : null}
              </span>
            </>
          ) : null}
          {!isHeadlineAfterPunctuation ? headlineAfter : null}
        </h2>

        <p
          className={`${styles.description} no-js-visible text-muted-foreground text-sm max-sm:text-xs`}
        >
          {afterHighlight === undefined ? (
            heroConfig.description
          ) : (
            <>
              {beforeHighlight}
              <span className="decoration-border/50 underline underline-offset-4">
                {heroConfig.descriptionHighlight}
              </span>
              {afterHighlight}
            </>
          )}
        </p>
      </div>

      <div>
        <Link
          href="/about"
          className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-xs font-medium transition-colors"
        >
          More about me <ArrowRight className="size-3.5" />
        </Link>
      </div>

      {/* Bottom icon row */}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-2.5 pt-1">
        {heroSocials.map((social) => (
          <Link
            key={social.id}
            href={social.href ?? "#"}
            target={social.action === "external" ? "_blank" : undefined}
            rel={
              social.action === "external" ? "noopener noreferrer" : undefined
            }
            aria-label={social.platform}
            title={`${social.platform} (${social.handle})`}
            className="text-muted-foreground hover:text-foreground transition-colors"
          >
            {socialIconMap[social.icon]}
          </Link>
        ))}

        <Link
          href="/resume"
          aria-label="Resume"
          title="Resume"
          className="text-muted-foreground hover:text-foreground transition-colors"
        >
          <FileText className="size-4" />
        </Link>

        <button
          type="button"
          onClick={() => {
            setPaletteMounted(true);
            setPaletteOpen(true);
          }}
          aria-label="Open command palette"
          title="Open command palette (⌘K)"
          className="border-border/70 bg-muted/40 text-muted-foreground hover:bg-muted hover:text-foreground inline-flex cursor-pointer items-center gap-1.5 rounded-full border px-2 py-0.5 font-mono text-[11px] transition-colors"
        >
          <Terminal className="size-3" />
          <span className="hidden sm:inline">Explore</span>
          <kbd className="text-foreground/70 text-[10px]">⌘K</kbd>
        </button>
      </div>

      <MusicPlayer />

      {paletteMounted && (
        <SiteCommandPalette open={paletteOpen} onOpenChange={setPaletteOpen} />
      )}
    </section>
  );
}

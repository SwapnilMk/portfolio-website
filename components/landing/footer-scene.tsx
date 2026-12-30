"use client";

import { DiscordStatus } from "@/components/landing/discord-status";
import { TrazoColophon } from "@/components/landing/trazo-colophon";
import { SiteSticker } from "@/components/shared/site-sticker";
import { footerClientConfig as footerConfig } from "@/config/site-client";
import { Heart, Music } from "lucide-react";
import dynamic from "next/dynamic";
import {
  Fragment,
  useEffect,
  useRef,
  useState,
  type CSSProperties,
  type ReactNode,
} from "react";
import { SiBuymeacoffee } from "react-icons/si";
import styles from "./footer-scene.module.css";

const FooterEarth = dynamic(
  () =>
    import("@/components/landing/footer-earth").then((mod) => mod.FooterEarth),
  { ssr: false },
);

const QUOTE_WORDS = (() => {
  const seen = new Map<string, number>();
  return footerConfig.quote.split(" ").map((word, delayStep) => {
    const count = (seen.get(word) ?? 0) + 1;
    seen.set(word, count);
    return {
      id: `${word}-${count}`,
      word,
      delayMs: delayStep * 75,
    };
  });
})();

export function FooterScene({ children }: { children: ReactNode }) {
  const stackRef = useRef<HTMLDivElement>(null);
  const earthStageRef = useRef<HTMLDivElement>(null);
  const earthParallaxRef = useRef<HTMLDivElement>(null);
  const [stackVisible, setStackVisible] = useState(false);
  const [earthVisible, setEarthVisible] = useState(false);
  const [earthMounted, setEarthMounted] = useState(false);
  const [earthPinged, setEarthPinged] = useState(false);

  useEffect(() => {
    const stackNode = stackRef.current;
    const earthNode = earthStageRef.current;
    if (typeof IntersectionObserver === "undefined") {
      const id = window.requestAnimationFrame(() => {
        setStackVisible(true);
        setEarthVisible(true);
        setEarthMounted(true);
      });
      return () => window.cancelAnimationFrame(id);
    }

    const observers: IntersectionObserver[] = [];

    if (stackNode) {
      const stackObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setStackVisible(true);
            stackObserver.disconnect();
          }
        },
        { rootMargin: "0px 0px -120px 0px", threshold: 0.5 },
      );
      stackObserver.observe(stackNode);
      observers.push(stackObserver);
    }

    if (earthNode) {
      const mountObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setEarthMounted(true);
            mountObserver.disconnect();
          }
        },
        { rootMargin: "400px 0px" },
      );
      mountObserver.observe(earthNode);
      observers.push(mountObserver);

      const revealObserver = new IntersectionObserver(
        (entries) => {
          if (entries.some((entry) => entry.isIntersecting)) {
            setEarthVisible(true);
            revealObserver.disconnect();
          }
        },
        { rootMargin: "0px 0px -80px 0px", threshold: 0.1 },
      );
      revealObserver.observe(earthNode);
      observers.push(revealObserver);
    }

    return () => {
      for (const observer of observers) observer.disconnect();
    };
  }, []);

  const resetEarth = () => {
    const node = earthParallaxRef.current;
    if (!node) return;
    node.style.setProperty("--earth-x", "0px");
    node.style.setProperty("--earth-y", "0px");
    node.style.setProperty("--earth-r", "0deg");
  };

  return (
    <footer
      data-footer-reveal=""
      className="bg-background relative w-full overflow-hidden"
    >
      <noscript>
        <style>{`[data-footer-reveal] [data-reveal] { opacity: 1 !important; transform: none !important; filter: none !important; }`}</style>
      </noscript>
      <div
        ref={stackRef}
        data-visible={stackVisible ? "true" : undefined}
        className={`${styles.stack} relative z-10 mx-auto flex max-w-[var(--frame-max-w)] flex-col items-center px-6 pt-14 sm:pt-20`}
      >
        <figure className="max-w-sm text-center">
          <blockquote className="text-foreground font-serif text-2xl leading-snug text-balance italic">
            <p>
              {QUOTE_WORDS.map((item) => (
                <Fragment key={item.id}>
                  {item.delayMs > 0 && " "}
                  <span
                    data-reveal=""
                    className={`${styles.word} inline-block`}
                    style={
                      { "--word-delay": `${item.delayMs}ms` } as CSSProperties
                    }
                  >
                    {item.word}
                  </span>
                </Fragment>
              ))}
            </p>
          </blockquote>
          <figcaption
            data-reveal=""
            className={`${styles.item} text-muted-foreground mt-4 font-mono text-[10px] tracking-[0.12em]`}
            style={{ "--item-delay": "0ms" } as CSSProperties}
          >
            {footerConfig.attribution}
          </figcaption>
        </figure>

        <div
          data-reveal=""
          className={`${styles.item} mt-7 w-full max-w-[19rem]`}
          style={{ "--item-delay": "160ms" } as CSSProperties}
        >
          <DiscordStatus />
        </div>

        <div
          data-reveal=""
          className={`${styles.item} mt-5 flex flex-col items-center gap-1.5 text-center`}
          style={{ "--item-delay": "320ms" } as CSSProperties}
        >
          <p className="text-muted-foreground font-mono text-[11px] leading-none tracking-[0.06em]">
            © {new Date().getFullYear()} Swapnil M
          </p>
          <p className="group text-muted-foreground inline-flex flex-wrap items-center justify-center gap-x-1.5 gap-y-1 font-mono text-[11px] leading-none tracking-[0.06em] select-none">
            <span>Built with love</span>
            <Heart
              aria-hidden="true"
              className="size-3.5 transition-[transform,color,fill] duration-200 ease-out group-hover:scale-125 group-hover:-rotate-6 group-hover:fill-rose-500 group-hover:text-rose-500"
            />
            <span>, music</span>
            <Music
              aria-hidden="true"
              className="size-3.5 transition-[transform,color] duration-200 ease-out group-hover:-translate-y-0.5 group-hover:scale-125 group-hover:rotate-12 group-hover:text-emerald-500"
            />
            <span>&amp; coffee</span>
            <SiteSticker
              name="coffee"
              size={18}
              className="transition-transform duration-300 ease-out group-hover:scale-125 group-hover:rotate-6"
            />
          </p>
        </div>

        <div
          data-reveal=""
          className={`${styles.item} mt-4 flex flex-wrap items-center justify-center gap-2.5`}
          style={{ "--item-delay": "480ms" } as CSSProperties}
        >
          <TrazoColophon />
          <a
            href="https://www.buymeacoffee.com/mswapnilmk"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-full border border-[#FFDD00]/50 bg-[#FFDD00] px-3.5 font-mono text-[11px] font-semibold text-neutral-950 shadow-xs transition-transform hover:scale-[1.03] active:scale-[0.98]"
          >
            <SiBuymeacoffee className="size-3.5" aria-hidden="true" />
            <span>Buy me a coffee</span>
          </a>
        </div>
      </div>

      <div
        ref={earthStageRef}
        aria-hidden="true"
        data-reveal=""
        data-visible={earthVisible ? "true" : undefined}
        onPointerMove={(event) => {
          if (event.pointerType === "touch") return;
          const node = earthParallaxRef.current;
          if (!node) return;
          const bounds = event.currentTarget.getBoundingClientRect();
          const horizontal = (event.clientX - bounds.left) / bounds.width - 0.5;
          const vertical = (event.clientY - bounds.top) / bounds.height - 0.5;
          node.style.setProperty(
            "--earth-x",
            `${(horizontal * 16).toFixed(2)}px`,
          );
          node.style.setProperty("--earth-y", `${(vertical * 8).toFixed(2)}px`);
          node.style.setProperty(
            "--earth-r",
            `${(horizontal * 1.2).toFixed(2)}deg`,
          );
        }}
        onPointerLeave={resetEarth}
        onPointerCancel={resetEarth}
        onClick={() => setEarthPinged((prev) => !prev)}
        title="Click Earth to ping Mumbai"
        className={`${styles.earthStage} relative mt-2 h-48 cursor-pointer overflow-hidden select-none sm:h-52`}
      >
        {earthPinged && (
          <div className="bg-popover/90 text-popover-foreground pointer-events-none absolute top-3 left-1/2 z-20 inline-flex -translate-x-1/2 items-center gap-1.5 rounded-full border px-3 py-1 font-mono text-[11px] shadow-sm backdrop-blur-sm">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-500 opacity-75" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-500" />
            </span>
            <span>Hello from Mumbai, India</span>
          </div>
        )}
        <div className="relative left-1/2 h-full w-[calc(100%+24px)] min-w-180 -translate-x-1/2">
          <div
            ref={earthParallaxRef}
            className={`${styles.earthParallax} h-full origin-bottom`}
          >
            {earthMounted ? <FooterEarth /> : null}
          </div>
        </div>

        <div className="absolute inset-x-4 top-1/2 z-10 flex -translate-y-1/2 justify-center">
          {children}
        </div>
      </div>
    </footer>
  );
}

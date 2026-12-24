import type { ComponentIcon } from "@/config/types";
import { cn } from "@/lib/utils";
import Image from "next/image";
import type { CSSProperties } from "react";

export type NavigationStickerName =
  | "nav-home"
  | "nav-components"
  | "nav-testimonials"
  | "nav-sponsor";

export type DiscordActivityStickerName =
  | "activity-music"
  | "activity-watching"
  | "activity-playing"
  | "activity-streaming"
  | "activity-coding"
  | "activity-competing"
  | "activity-generic";

type PortfolioStickerName =
  | ComponentIcon
  | "work-open"
  | "work-closed"
  | NavigationStickerName
  | DiscordActivityStickerName;

export function PortfolioSticker({
  name,
  size,
  width,
  height,
  loading = "lazy",
  className,
  style,
  "aria-hidden": ariaHidden = true,
}: {
  name: PortfolioStickerName;
  size?: number | string;
  width?: number | string;
  height?: number | string;
  loading?: "eager" | "lazy";
  className?: string;
  style?: CSSProperties;
  "aria-hidden"?: boolean | "true" | "false";
}) {
  const resolvedWidth = width ?? size;
  const resolvedHeight = height ?? size;
  const attrWidth =
    typeof resolvedWidth === "number" && Number.isInteger(resolvedWidth)
      ? resolvedWidth
      : 64;
  const attrHeight =
    typeof resolvedHeight === "number" && Number.isInteger(resolvedHeight)
      ? resolvedHeight
      : 64;

  return (
    <Image
      alt=""
      src={`/images/portfolio-stickers/${name}.svg`}
      width={attrWidth}
      height={attrHeight}
      loading={loading}
      decoding="async"
      draggable={false}
      unoptimized
      aria-hidden={ariaHidden}
      className={cn("inline-block object-contain select-none", className)}
      style={{
        ...(resolvedWidth !== undefined ? { width: resolvedWidth } : {}),
        ...(resolvedHeight !== undefined ? { height: resolvedHeight } : {}),
        ...style,
      }}
    />
  );
}

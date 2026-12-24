"use client";

import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { ArrowUpRight } from "@/components/shared/site-icons";
import { CopyStatusIcon } from "@/components/showcase/copy-status-icon";
import { Kbd } from "@/components/ui/kbd";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { socialSectionConfig, socialsConfig } from "@/config/socials";
import type { SocialIcon, SocialLink } from "@/config/types";
import { trackEvent } from "@/lib/analytics";
import { playCopySound } from "@/lib/copy-sound";
import Peerlist from "@/public/peerlist";
import Gmail from "@/public/stacks/gmail";
import X from "@/public/x-icon";
import { Mail } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useMemo, useState } from "react";
import {
  FaDiscord,
  FaFacebook,
  FaInstagram,
  FaLinkedin,
  FaReddit,
} from "react-icons/fa";
import { SiBuymeacoffee, SiHackerrank, SiLeetcode } from "react-icons/si";

const sortedSocials = socialsConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

function SocialIconNode({
  icon,
  size = 18,
}: {
  icon: SocialIcon;
  size?: number;
}) {
  switch (icon) {
    case "github":
      return (
        <Image src="/github.svg" alt="GitHub" width={size} height={size} />
      );
    case "x":
      return <X size={String(size)} color="currentColor" />;
    case "peerlist":
      return <Peerlist size={String(size)} />;
    case "discord":
      return (
        <FaDiscord size={size} className="fill-[#5865F2] text-[#5865F2]" />
      );
    case "gmail":
      return <Gmail size={String(size)} />;
    case "reddit":
      return <FaReddit size={size} className="fill-orange-500" />;
    case "linkedin":
      return (
        <FaLinkedin size={size} className="fill-sky-600 dark:fill-sky-400" />
      );
    case "instagram":
      return <FaInstagram size={size} className="fill-pink-500" />;
    case "facebook":
      return (
        <FaFacebook size={size} className="fill-blue-600 dark:fill-blue-400" />
      );
    case "mail":
      return <Mail size={size} className="text-foreground" />;
    case "leetcode":
      return <SiLeetcode size={size} className="fill-[#FFA116]" />;
    case "hackerrank":
      return <SiHackerrank size={size} className="fill-[#2EC866]" />;
    case "buymeacoffee":
      return (
        <span className="inline-flex items-center justify-center rounded bg-[#FFDD00] p-0.5 text-neutral-950">
          <SiBuymeacoffee size={Math.max(12, size - 4)} />
        </span>
      );
    default:
      return null;
  }
}

const Social = () => {
  const [copied, setCopied] = useState<Record<string, boolean>>({});

  const copyEnabled = useMemo(
    () =>
      sortedSocials.filter((item) => item.action === "copy" && item.copyValue),
    [],
  );

  const handleCopy = (
    social: SocialLink,
    method: "click" | "shortcut_key" = "click",
  ) => {
    if (!social.copyValue) {
      return;
    }

    navigator.clipboard
      .writeText(social.copyValue)
      .then(() => playCopySound())
      .catch(() => {});
    trackEvent("social_handle_copied", {
      platform: social.platform,
      handle: social.handle,
      method,
      location: "social_section",
    });
    setCopied((prev) => ({ ...prev, [social.id]: true }));
    setTimeout(() => {
      setCopied((prev) => ({ ...prev, [social.id]: false }));
    }, 2000);
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (
        e.target instanceof HTMLInputElement ||
        e.target instanceof HTMLTextAreaElement ||
        (e.target as HTMLElement).isContentEditable
      ) {
        return;
      }

      const target = copyEnabled.find(
        (item) => item.shortcutKey?.toLowerCase() === e.key.toLowerCase(),
      );

      if (!target) {
        return;
      }

      e.preventDefault();
      handleCopy(target, "shortcut_key");
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [copyEnabled]);

  return (
    <section className="cv-auto no-js-visible border-t border-dashed pt-6">
      <div className="flex items-center justify-between pr-6">
        <h2 className="section-heading">{socialSectionConfig.title}</h2>
        <span className="text-muted-foreground inline-flex items-center gap-1.5 font-mono text-xs">
          <PortfolioSticker name="channels" size={18} />
          <span>Direct channels</span>
        </span>
      </div>

      <div className="-mb-px grid grid-cols-2 overflow-hidden">
        {sortedSocials.map((social) => {
          const isCopyAction = social.action === "copy";

          const cellContent = (
            <div className="micro-transition no-js-visible group-hover:bg-muted/10 group-focus-visible:bg-muted/10 relative flex items-center gap-2 overflow-hidden p-3 sm:gap-3 sm:p-4">
              <div className="blueprint-bg micro-transition pointer-events-none absolute inset-0 opacity-45 group-hover:opacity-100 group-focus-visible:opacity-100" />

              <div className="ring-muted-foreground/5 micro-transition group-hover:ring-muted-foreground/10 group-focus-visible:ring-muted-foreground/10 pointer-events-none absolute inset-0 ring-1 ring-inset" />

              <div className="relative z-10 flex w-full min-w-0 items-center gap-2 sm:gap-3">
                <div className="micro-transition bg-background text-muted-foreground group-hover:text-foreground group-focus-visible:text-foreground relative flex h-8 w-8 shrink-0 items-center justify-center rounded-sm group-hover:-translate-y-0.5 group-focus-visible:-translate-y-0.5 sm:h-9 sm:w-9">
                  <SocialIconNode icon={social.icon} size={18} />
                  <div className="ring-muted-foreground/5 pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset" />
                </div>

                <div className="flex min-w-0 flex-col">
                  <span className="text-sm leading-none font-medium">
                    {social.platform}
                  </span>
                  <span className="text-muted-foreground mt-1 truncate font-mono text-xs">
                    {social.handle}
                  </span>
                </div>

                {isCopyAction ? (
                  <div className="ml-auto">
                    <CopyStatusIcon
                      status={copied[social.id] ? "copied" : "idle"}
                      className="text-muted-foreground micro-transition group-hover:text-foreground group-focus-visible:text-foreground"
                    />
                  </div>
                ) : (
                  <ArrowUpRight className="text-muted-foreground/30 micro-transition group-hover:text-primary group-focus-visible:text-primary ml-auto size-3.5 opacity-0 group-hover:translate-x-0.5 group-hover:translate-y-0.5 group-hover:opacity-100 group-focus-visible:translate-x-0.5 group-focus-visible:translate-y-0.5 group-focus-visible:opacity-100" />
                )}
              </div>
            </div>
          );

          if (isCopyAction) {
            return (
              <Tooltip key={social.id}>
                <TooltipTrigger asChild>
                  <button
                    onClick={() => handleCopy(social, "click")}
                    className="group micro-press focus-visible:ring-foreground/20 block w-full text-left focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:outline-none"
                  >
                    {cellContent}
                  </button>
                </TooltipTrigger>
                <TooltipContent>
                  <p className="flex items-center gap-1">
                    {copied[social.id] ? "Copied!" : social.tooltipDefault}
                    {social.shortcutKey ? (
                      <Kbd>{social.shortcutKey}</Kbd>
                    ) : null}
                  </p>
                </TooltipContent>
              </Tooltip>
            );
          }

          return (
            <Tooltip key={social.id}>
              <TooltipTrigger asChild>
                <Link
                  href={social.href ?? "#"}
                  target={social.action === "external" ? "_blank" : undefined}
                  rel={
                    social.action === "external"
                      ? "noopener noreferrer"
                      : undefined
                  }
                  onClick={() => {
                    trackEvent("social_link_clicked", {
                      platform: social.platform,
                      url: social.href ?? "",
                      location: "social_section",
                    });
                  }}
                  className="group micro-press focus-visible:ring-foreground/20 block focus-visible:ring-1 focus-visible:ring-offset-0 focus-visible:outline-none"
                >
                  {cellContent}
                </Link>
              </TooltipTrigger>
              <TooltipContent>
                <p>{social.tooltipDefault ?? social.platform}</p>
              </TooltipContent>
            </Tooltip>
          );
        })}
      </div>
    </section>
  );
};

export default Social;

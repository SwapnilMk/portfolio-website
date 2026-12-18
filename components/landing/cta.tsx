"use client";

import actionStyles from "@/components/shared/primary-action.module.css";
import { CopyStatusIcon } from "@/components/showcase/copy-status-icon";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { siteConfig } from "@/config/site";
import type { SocialIcon, SocialLink } from "@/config/types";
import { trackEvent } from "@/lib/analytics";
import { playCopySound } from "@/lib/copy-sound";
import Gmail from "@/public/stacks/gmail";
import X from "@/public/x-icon";
import { motion } from "motion/react";
import Image from "next/image";
import Link from "next/link";
import { useState } from "react";

const contactChannels = siteConfig.contact.channels
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

function ContactIcon({ icon }: { icon: SocialIcon }) {
  if (icon === "gmail") {
    return <Gmail size="18" />;
  }
  if (icon === "discord") {
    return <Image src="/discord.svg" alt="Discord" width={18} height={18} />;
  }
  return <X size={18} />;
}

export function CTA() {
  const [copiedField, setCopiedField] = useState<string | null>(null);

  const copyValue = (channel: SocialLink) => {
    if (!channel.copyValue || typeof navigator === "undefined") {
      return;
    }
    navigator.clipboard
      .writeText(channel.copyValue)
      .then(() => {
        playCopySound();
        trackEvent("social_handle_copied", {
          platform: channel.platform,
          handle: channel.handle,
          method: "click",
          location: "contact_section",
        });
        setCopiedField(channel.id);
        setTimeout(() => setCopiedField(null), 2000);
      })
      .catch(() => {});
  };

  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
      className="no-js-visible border-t border-dashed pt-6 pb-6"
    >
      <h2 className="section-heading mb-3">{siteConfig.contact.title}</h2>
      <div>
        <p className="text-muted-foreground mb-4 px-6 text-sm">
          {siteConfig.contact.description}
        </p>
        <div className="mb-6 px-6">
          <Button
            asChild
            size="lg"
            className={`w-fit ${actionStyles.primaryAction}`}
          >
            <Link
              href="https://x.com/AdiKodez"
              target="_blank"
              rel="noopener noreferrer"
              onClick={() => {
                trackEvent("social_link_clicked", {
                  platform: "x",
                  url: "https://x.com/AdiKodez",
                  location: "contact_section",
                });
              }}
            >
              <X data-icon="inline-start" />
              Follow @AdiKodez
            </Link>
          </Button>
        </div>

        <div className="grid grid-cols-3 overflow-hidden border-t border-b border-dashed max-sm:grid-cols-1">
          {contactChannels.map((channel) => {
            const content = (
              <div className="group hover:bg-muted/10 relative flex items-center gap-3 overflow-hidden border-r border-b border-dashed p-4 transition-colors max-sm:border-r-0">
                <div className="blueprint-bg pointer-events-none absolute inset-0 opacity-50 transition-opacity group-hover:opacity-100" />
                <div className="ring-muted-foreground/5 group-hover:ring-muted-foreground/10 pointer-events-none absolute inset-0 ring-1 transition-colors ring-inset" />

                <div className="text-muted-foreground group-hover:text-foreground bg-background relative z-10 flex h-9 w-9 shrink-0 items-center justify-center rounded-sm transition-colors">
                  <ContactIcon icon={channel.icon} />
                  <div className="ring-muted-foreground/5 pointer-events-none absolute inset-0 rounded-sm ring-1 ring-inset"></div>
                </div>
                <div className="relative z-10 flex min-w-0 flex-col">
                  <span className="text-sm leading-none font-medium">
                    {channel.platform}
                  </span>
                  <span className="text-muted-foreground mt-1 truncate text-xs">
                    {channel.handle}
                  </span>
                </div>
                {channel.action === "copy" ? (
                  <div className="relative z-10 ml-auto">
                    <CopyStatusIcon
                      status={copiedField === channel.id ? "copied" : "idle"}
                      className="text-muted-foreground group-hover:text-foreground transition-colors"
                    />
                  </div>
                ) : null}
              </div>
            );

            if (channel.action === "copy") {
              return (
                <Tooltip key={channel.id}>
                  <TooltipTrigger asChild>
                    <button
                      onClick={() => copyValue(channel)}
                      className="cursor-pointer text-left"
                    >
                      {content}
                    </button>
                  </TooltipTrigger>
                  <TooltipContent>
                    <p>
                      {copiedField === channel.id
                        ? "Copied!"
                        : channel.tooltipDefault}
                    </p>
                  </TooltipContent>
                </Tooltip>
              );
            }

            return (
              <Tooltip key={channel.id}>
                <TooltipTrigger asChild>
                  <Link
                    href={channel.href ?? "#"}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => {
                      trackEvent("social_link_clicked", {
                        platform: channel.platform,
                        url: channel.href ?? "",
                        location: "contact_section",
                      });
                    }}
                    className="focus-visible:outline-none"
                  >
                    {content}
                  </Link>
                </TooltipTrigger>
                <TooltipContent>
                  <p>{channel.tooltipDefault}</p>
                </TooltipContent>
              </Tooltip>
            );
          })}
        </div>
      </div>
    </motion.section>
  );
}

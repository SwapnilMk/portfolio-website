"use client";

import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { siteConfig } from "@/config/site";
import { motion } from "motion/react";

const serviceStickers = [
  "code-block",
  "terminal",
  "globe",
  "appearance",
  "stack",
] as const;

export function Services() {
  return (
    <motion.section
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.5 }}
      className="no-js-visible border-t border-dashed pt-6"
    >
      <h2 className="section-heading mb-3">{siteConfig.services.title}</h2>
      <div className="px-6">
        <ul className="text-muted-foreground space-y-2.5 text-sm">
          {siteConfig.services.items.map((item, index) => (
            <li key={item} className="flex items-start gap-2.5">
              <PortfolioSticker
                name={serviceStickers[index % serviceStickers.length]}
                size={20}
                className="mt-0.5 shrink-0"
              />
              <span>{item}</span>
            </li>
          ))}
        </ul>
      </div>
    </motion.section>
  );
}

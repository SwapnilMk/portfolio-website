"use client";

import { PortfolioSticker } from "@/components/shared/portfolio-sticker";
import { experienceConfig, experienceSectionConfig } from "@/config/experience";
import { motion } from "motion/react";
import Image from "next/image";

const enabledExperience = experienceConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

export function Experience() {
  if (!enabledExperience.length) {
    return null;
  }

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading mb-3">{experienceSectionConfig.title}</h2>
      <div className="space-y-4 px-6">
        {enabledExperience.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: idx * 0.05 }}
            className="border border-dashed p-4"
          >
            <div className="flex items-start gap-3">
              {item.logo && (
                <div className="bg-background relative size-10 shrink-0 overflow-hidden rounded-md border">
                  <Image
                    src={item.logo}
                    alt={`${item.company} logo`}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
              )}
              <div className="min-w-0 flex-1">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-base font-semibold">{item.role}</h3>
                  <PortfolioSticker
                    name={idx === 0 ? "status" : "rolodex"}
                    size={18}
                    className="shrink-0"
                  />
                </div>
                <p className="text-muted-foreground text-sm">
                  {item.company} ·{" "}
                  <span className="font-mono text-xs">{item.period}</span>
                </p>
              </div>
            </div>
            <p className="text-muted-foreground mt-2 text-sm">{item.summary}</p>
            {item.highlights?.length ? (
              <ul className="text-muted-foreground mt-2 list-disc space-y-1 pl-4 text-sm">
                {item.highlights.map((highlight) => (
                  <li key={highlight}>{highlight}</li>
                ))}
              </ul>
            ) : null}
          </motion.article>
        ))}
      </div>
    </section>
  );
}

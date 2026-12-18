"use client";

import { educationConfig, educationSectionConfig } from "@/config/experience";
import { motion } from "motion/react";

const enabledEducation = educationConfig
  .filter((item) => item.enabled !== false)
  .sort((a, b) => a.order - b.order);

export function Education() {
  if (!enabledEducation.length) {
    return null;
  }

  return (
    <section className="border-t border-dashed pt-6">
      <h2 className="section-heading mb-3">{educationSectionConfig.title}</h2>
      <div className="space-y-4 px-6">
        {enabledEducation.map((item, idx) => (
          <motion.article
            key={item.id}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.2, delay: idx * 0.05 }}
            className="border border-dashed p-4"
          >
            <h3 className="text-base font-semibold">{item.role}</h3>
            <p className="text-muted-foreground text-sm">
              {item.company} ·{" "}
              <span className="font-mono text-xs">{item.period}</span>
            </p>
            <p className="text-muted-foreground mt-2 text-sm">{item.summary}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

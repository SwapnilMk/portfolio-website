"use client";

import { educationConfig, educationSectionConfig } from "@/config/experience";
import { Atom, GraduationCap, School } from "lucide-react";
import { motion } from "motion/react";
import Image from "next/image";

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
            <div className="flex items-start gap-3">
              {item.logo ? (
                <div className="relative size-10 shrink-0 overflow-hidden rounded-md border bg-background">
                  <Image
                    src={item.logo}
                    alt={`${item.company} logo`}
                    fill
                    sizes="40px"
                    className="object-cover"
                  />
                </div>
              ) : (
                <div
                  aria-hidden="true"
                  className="bg-background text-muted-foreground flex size-10 shrink-0 items-center justify-center rounded-md border"
                >
                  {item.id === "hsc" ? (
                    <Atom className="size-5 text-sky-500" />
                  ) : item.id === "ssc" ? (
                    <School className="size-5 text-amber-500" />
                  ) : (
                    <GraduationCap className="size-5" />
                  )}
                </div>
              )}
              <div className="min-w-0 flex-1">
                <h3 className="text-base font-semibold">{item.role}</h3>
                <p className="text-muted-foreground text-sm">
                  {item.company} ·{" "}
                  <span className="font-mono text-xs">{item.period}</span>
                </p>
              </div>
            </div>
            <p className="text-muted-foreground mt-2 text-sm">{item.summary}</p>
          </motion.article>
        ))}
      </div>
    </section>
  );
}

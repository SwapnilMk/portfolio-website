"use client";

import { reveal } from "@/lib/motion";
import { cn } from "@/lib/utils";
import { Plus } from "lucide-react";
import { AnimatePresence, motion } from "motion/react";
import { useState } from "react";

interface AccordionSectionProps {
  title: string;
  children: React.ReactNode;
  defaultExpanded?: boolean;
  className?: string;
  id?: string;
}

export function AccordionSection({
  title,
  children,
  defaultExpanded = false,
  className,
  id,
}: AccordionSectionProps) {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);
  const contentId = id ? `${id}-content` : undefined;

  return (
    <motion.section
      id={id}
      {...reveal({ y: 16, margin: "-80px" })}
      className={cn("border-t border-dashed pt-6", className)}
    >
      <h2>
        <button
          type="button"
          onClick={() => setIsExpanded(!isExpanded)}
          className="group no-js-visible section-heading hover:bg-muted/40 focus-visible:ring-ring mb-3 flex w-full cursor-pointer items-center justify-between transition-colors outline-none focus-visible:ring-2"
          aria-expanded={isExpanded}
          aria-controls={contentId}
        >
          <span>{title}</span>
          <motion.div
            initial={false}
            animate={{ rotate: isExpanded ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 380, damping: 28 }}
          >
            <Plus className="text-muted-foreground group-hover:text-foreground h-5 w-5 transition-colors" />
          </motion.div>
        </button>
      </h2>

      <AnimatePresence initial={false}>
        {isExpanded && (
          <motion.div
            id={contentId}
            role="region"
            aria-label={title}
            initial={{ height: 0, opacity: 0 }}
            animate={{ height: "auto", opacity: 1 }}
            exit={{ height: 0, opacity: 0 }}
            transition={{
              height: {
                type: "spring",
                stiffness: 380,
                damping: 32,
                mass: 0.75,
              },
              opacity: { duration: 0.16, ease: [0.22, 1, 0.36, 1] },
            }}
            className="overflow-hidden"
          >
            <div className="pb-2">{children}</div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.section>
  );
}

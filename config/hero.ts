import { PeaceHandSticker } from "@/components/shared/site-sticker";
import { getTotalExperienceYears } from "@/config/experience";
import type { HeroConfig } from "@/config/types";

const experienceYears = getTotalExperienceYears();

export const heroConfig: HeroConfig = {
  greeting: "Swapnil Mahadik",
  waveEmoji: PeaceHandSticker,
  headlineBefore: "I build",
  highlightedPhrases: ["web apps", "production"],
  headlineAfter: ".",
  description: `With over ${experienceYears} years of experience in full-stack development, I turn rough ideas into scalable, maintainable software people use, figuring out the messy parts and sharing what I learn along the way.`,
  descriptionHighlight: "sharing",
};

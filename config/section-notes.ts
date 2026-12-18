import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  projects: {
    text: "Selected work &\ncase studies",
    side: "right",
  },
  experience: {
    text: "Where I've\nbuilt & shipped",
    side: "left",
  },
  certifications: {
    text: "Verified courses\n& credentials",
    side: "right",
  },
  blog: {
    text: "Engineering notes\n& write-ups",
    side: "left",
  },
  insights: {
    text: "Visitors and views\nover the last 7 days",
    side: "right",
  },
  testimonials: {
    text: "Big thanks\nto these folks",
    side: "left",
  },
  bookshelf: {
    text: "Books I keep\ncoming back to",
    side: "right",
  },
};

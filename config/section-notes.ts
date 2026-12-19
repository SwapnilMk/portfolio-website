import type { SectionId, SectionNoteConfig } from "@/config/types";

export const sectionNotes: Partial<Record<SectionId, SectionNoteConfig>> = {
  projects: {
    text: "Selected work &\ncase studies",
    side: "right",
  },
  socials: {
    text: "Find me\naround the web",
    side: "left",
  },
  experience: {
    text: "Where I've\nbuilt & shipped",
    side: "left",
  },
  education: {
    text: "Where it all\nstarted",
    side: "right",
  },
  skills: {
    text: "Tools I build\nwith daily",
    side: "left",
  },
  services: {
    text: "How I can\nhelp your team",
    side: "right",
  },
  about: {
    text: "A quick hello\nfrom Mumbai",
    side: "right",
  },
  blog: {
    text: "Engineering notes\n& write-ups",
    side: "left",
  },
  guestbook: {
    text: "Sign the wall\n& say hello",
    side: "right",
  },
  insights: {
    text: "Visitors and views\nover the last 7 days",
    side: "right",
  },
  github: {
    text: "Daily commits\n& open source",
    side: "left",
  },
  bookshelf: {
    text: "Books I keep\ncoming back to",
    side: "right",
  },
  favourites: {
    text: "Movies, series\n& songs I love",
    side: "left",
  },
  bookmarks: {
    text: "Links & reads\nworth saving",
    side: "left",
  },
  testimonials: {
    text: "Big thanks\nto these folks",
    side: "left",
  },
  certifications: {
    text: "Verified courses\n& credentials",
    side: "right",
  },
  contact: {
    text: "Got an idea?\nLet's talk",
    side: "left",
  },
};

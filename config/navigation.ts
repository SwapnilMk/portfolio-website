import type { SiteNavigationItem } from "@/config/types";

export const navigationConfig = {
  label: "Site navigation",
  menu: "Menu",
  close: "Close navigation",
  search: "Open command palette",
  backToTop: "Back to top",
  githubLabel: "View GitHub profile (opens in a new tab)",
};

export const navigationItems: SiteNavigationItem[] = [
  { id: "home", label: "Home", href: "/", icon: "home", order: 0 },
  {
    id: "projects",
    label: "Work",
    href: "/#projects",
    icon: "stack",
    order: 1,
  },
  {
    id: "experience",
    label: "Experience",
    href: "/#experience",
    icon: "testimonial",
    order: 2,
  },
  {
    id: "skills",
    label: "Stack",
    href: "/#skills",
    icon: "sparkles",
    order: 3,
  },
];

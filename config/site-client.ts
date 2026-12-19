import type {
  FooterConfig,
  PersonalInfo,
  PortfolioConfig,
  TrazoColophonConfig,
} from "@/config/types";

export const siteUrl = "https://swapnil-portfolioweb.vercel.app";

export const personalClientConfig: PersonalInfo = {
  fullName: "Swapnil Mahadik",
  firstName: "Swapnil",
  avatar: {
    src: "/swapnil-profile.jpg",
    alt: "Swapnil Mahadik profile portrait",
    fallback: "SM",
  },
  location: {
    label: "Mumbai, India",
    timeZone: "Asia/Kolkata",
  },
  githubUsername: "SwapnilMk",
};

export const bannerClientConfig: PortfolioConfig["banner"] = {
  imageSrc: "/images/profile-banner-cutout.webp",
  imageAlt:
    "Paper cutouts of a keyboard, notebook, paper plane, and coffee cup",
  openSourceUrl: "https://github.com/SwapnilMk",
  openSourceTooltip: "Visit my GitHub profile",
  themeToggleLabel: "Toggle theme",
  themeShortcut: "D",
  themeTooltip: "Toggle theme",
  switchAudioSrc: "/switch.mp3",
};

export const footerClientConfig: FooterConfig = {
  quote: "The soul becomes dyed with the color of its thoughts.",
  attribution: "Marcus Aurelius",
  credit: "Built with love ♡, music ♫ & coffee",
  artwork: {
    src: "/images/footer-garden-strip.webp",
    width: 1264,
    height: 600,
  },
};

export const trazoColophonConfig: TrazoColophonConfig = {
  label: "View Resume",
  ctaLabel: "Resume PDF",
  href: "/resume.pdf",
};

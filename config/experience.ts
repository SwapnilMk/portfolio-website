import type { ExperienceItem } from "@/config/types";

export const experienceSectionConfig = {
  title: "Experience",
};

export const educationSectionConfig = {
  title: "Education",
};

export const experienceConfig: ExperienceItem[] = [
  {
    id: "mytek-innovations",
    role: "Full-stack Developer",
    company: "Mytek Innovations Pvt Ltd · Turbhe, Navi Mumbai",
    period: "Dec 2025 - Present",
    logo: "/experience/myteklogo.png",
    summary:
      "Maintaining production web applications, shipping new features end-to-end, and improving performance and code quality.",
    highlights: [
      "Building and shipping new product features across React and Node.js while maintaining existing production workflows.",
      "Profiling and optimizing slow queries, API responses, and frontend rendering paths for faster load times.",
      "Refactoring legacy modules, removing dead code, and enforcing cleaner patterns to improve maintainability and code quality.",
    ],
    order: 1,
    enabled: true,
  },
  {
    id: "aecci",
    role: "Software Developer",
    company:
      "Asian Exporters Chamber of Commerce and Industry (AECCI) · Belapur CBD, Navi Mumbai",
    period: "Feb 2024 - Apr 2025",
    logo: "/experience/aeccilogo.png",
    summary:
      "Delivered scalable full-stack solutions and managed backend infrastructure and cloud services on AWS.",
    highlights: [
      "Delivered scalable full-stack solutions using React, Node.js, Express, and MongoDB.",
      "Managed backend infrastructure and cloud services on AWS.",
      "Collaborated with cross-functional teams to improve e-platform efficiency and UX.",
      "Implemented digital services like membership, eCO, and document attestation.",
    ],
    order: 2,
    enabled: true,
  },
  {
    id: "zencommerce",
    role: "Web Developer Intern",
    company: "Zencommerce India · Nerul, Navi Mumbai",
    period: "Aug 2023 - Nov 2023",
    logo: "/experience/zencommerce.png",
    summary:
      "Developed responsive e-commerce websites and dynamic UI components.",
    highlights: [
      "Developed e-commerce websites with HTML, CSS, JavaScript, and Bootstrap.",
      "Enhanced user interfaces and ensured responsiveness for multiple devices.",
      "Integrated WordPress and jQuery for dynamic components and UI improvements.",
    ],
    order: 3,
    enabled: true,
  },
];

const MONTHS: Record<string, number> = {
  jan: 0,
  feb: 1,
  mar: 2,
  apr: 3,
  may: 4,
  jun: 5,
  jul: 6,
  aug: 7,
  sep: 8,
  oct: 9,
  nov: 10,
  dec: 11,
};

function parseMonthYear(token: string): number | null {
  const cleaned = token.trim().toLowerCase();
  if (cleaned === "present" || cleaned === "now") {
    const now = new Date();
    return now.getFullYear() * 12 + now.getMonth();
  }
  const match = cleaned.match(/^([a-z]{3})\s+(\d{4})$/);
  if (!match) return null;
  const month = MONTHS[match[1]];
  if (month === undefined) return null;
  return Number(match[2]) * 12 + month;
}

/**
 * Dynamically calculates total whole years of experience from enabled
 * entries in `experienceConfig` (counting unique months across periods).
 */
export function getTotalExperienceYears(
  items: ExperienceItem[] = experienceConfig,
): number {
  const coveredMonths = new Set<number>();

  for (const item of items) {
    if (item.enabled === false) continue;
    const parts = item.period.split(/\s*-\s*/);
    if (parts.length !== 2) continue;
    const start = parseMonthYear(parts[0]);
    const end = parseMonthYear(parts[1]);
    if (start === null || end === null || end < start) continue;

    for (let m = start; m <= end; m++) {
      coveredMonths.add(m);
    }
  }

  return Math.max(1, Math.floor(coveredMonths.size / 12));
}

export const educationConfig: ExperienceItem[] = [
  {
    id: "bsc-cs",
    role: "Bachelor of Computer Science",
    company: "Pillai HOC College, Rasayani",
    period: "2017 - 2020",
    logo: "/experience/pillai.png",
    summary:
      "Undergraduate degree in Computer Science covering software engineering, databases, algorithms, and web technologies.",
    order: 1,
    enabled: true,
  },
  {
    id: "hsc",
    role: "Higher Secondary Certificate (H.S.C)",
    company: "Janata Junior College · Khopoli, India",
    period: "2017",
    logo: "/experience/janata.svg",
    summary: "Completed higher secondary education in Science.",
    order: 2,
    enabled: true,
  },
  {
    id: "ssc",
    role: "Secondary School Certificate (S.S.C)",
    company: "S.N.P Vidyamandir · Chowk, Maharashtra, India",
    period: "2015",
    logo: "/experience/snp.svg",
    summary: "Completed secondary school education.",
    order: 3,
    enabled: true,
  },
];

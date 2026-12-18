import type { ExperienceItem } from "@/config/types";

export const experienceSectionConfig = {
  title: "Experience",
};

export const experienceConfig: ExperienceItem[] = [
  {
    id: "mytek-innovations",
    role: "Full-stack Developer",
    company: "Mytek Innovations Pvt Ltd · Turbhe, Navi Mumbai",
    period: "Dec 2025 - Present",
    summary:
      "Developing and maintaining responsive, high-performance web applications using React, Next.js, and Node.js.",
    highlights: [
      "Designing and optimizing database schemas, building scalable RESTful APIs, and implementing secure integrations.",
      "Collaborating with cross-functional teams to translate user requirements into robust technical solutions.",
      "Improving code quality and deployment efficiency, adhering to best practices in modern web development.",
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
  {
    id: "education",
    role: "Bachelor of Computer Science",
    company: "Pillai HOC College, Rasayani",
    period: "2017 - 2020",
    summary:
      "Completed Bachelor of Computer Science, following H.S.C (Janata Junior College, Khopoli, 2017) and S.S.C (S.N.P Vidyamandir, Chowk, 2015).",
    order: 4,
    enabled: true,
  },
];

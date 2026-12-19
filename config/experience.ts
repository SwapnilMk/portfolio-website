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
    summary: "Completed higher secondary education in Science.",
    order: 2,
    enabled: true,
  },
  {
    id: "ssc",
    role: "Secondary School Certificate (S.S.C)",
    company: "S.N.P Vidyamandir · Chowk, Maharashtra, India",
    period: "2015",
    summary: "Completed secondary school education.",
    order: 3,
    enabled: true,
  },
];

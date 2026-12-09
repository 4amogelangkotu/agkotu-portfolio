// src/data/educationData.ts
import {
  faCode,
  faLayerGroup,
  faCubes,
  faNetworkWired,
  faDatabase,
  faCartShopping,
  faSitemap,
  faMicrochip,
  faPenRuler,
  faGears,
  type IconDefinition,
} from "@fortawesome/free-solid-svg-icons";

export interface Course {
  name: string;
  icon: IconDefinition;
  tech: string[];
  // Featured courses are shown on the homepage; the full list lives on /education.
  featured?: boolean;
}

export const degree = {
  institution: "University of Johannesburg",
  qualification: "BSc in Information Technology in Computer Sciences & Informatics",
  date: "2022 - 2025",
  logo: "/uj-logo.webp",
  highlights: [
    {
      text: "Final-year project Benchmark Trader ranked #14 in the UJ ACSSE Top 20 Projects",
      link: "/project/benchmark-trader",
    },
  ],
};

export const highSchool = {
  institution: "Tsogo Secondary School",
  qualification: "National Senior Certificate with Bachelor's admission",
  date: "2016 - 2020",
  logo: "/ts-logo.webp",
  highlights: [
    "Elected member of the Representative Council of Learners (RCL) and Vice Secretary of the RCL committee in my matric year (2020)",
  ],
};

export const courses: Course[] = [
  { name: "Introduction to Algorithm Development", icon: faCode, tech: ["VB", "C++"] },
  { name: "Introduction to Data Structures", icon: faLayerGroup, tech: ["VB", "C++"] },
  { name: "Object-Oriented Programming", icon: faCubes, tech: ["Java"], featured: true },
  { name: "Data Communications", icon: faNetworkWired, tech: ["Java"] },
  { name: "Database Design", icon: faDatabase, tech: ["SQL"], featured: true },
  { name: "Internet Electronic Commerce", icon: faCartShopping, tech: ["HTML", "CSS", "JavaScript", "ASP.NET", "C#", "SQL"], featured: true },
  { name: "Advanced Data Structures and Algorithms", icon: faSitemap, tech: ["Java"], featured: true },
  { name: "Operating System Concepts", icon: faMicrochip, tech: ["80x86 Assembly"] },
  { name: "Introduction to Software Engineering", icon: faPenRuler, tech: ["Software Design"] },
  { name: "Advanced Software Engineering", icon: faGears, tech: ["Development", "Testing", "Deployment"], featured: true },
];

// src/data/experienceData.ts

export interface ExperienceData {
  id: string;
  role: string;
  company: string;
  location: string;
  date: string;
  // Kept high level on purpose: the product is the employer's proprietary work
  roleDescription: string;
  projectOverview: string;
  techStack: string[];
}

export const allExperience: ExperienceData[] = [
  {
    id: "adapt-it",
    role: "Graduate Software Development Engineer",
    company: "Adapt IT",
    location: "Johannesburg, South Africa",
    date: "Mar 2026 - Present",
    roleDescription:
      "I joined as one of the first developers on a new product and became one of its two core developers, working full stack in a small, agile team that reports to a Product Owner. I helped take the product from its first commit to a working system that is now demonstrated to clients.\n\n" +
      "Without a dedicated business or systems analyst, we gathered and shaped the requirements ourselves from stakeholder input and records management standards, then designed, built and tested the features across the back-end API and the web front end, including automated tests for both. The company's development infrastructure was still being set up when we began, so for the first four months we ran the project on GitHub for source control and kept delivery moving until the team moved onto the company platform.\n\n" +
      "Beyond development, I wrote the technical documentation and the walkthroughs used for client demonstrations, and I present live demos to prospective client institutions across Africa, bringing their feedback back into the requirements.",
    projectOverview:
      "I work on Adapt IT's Electronic Document and Records Management System (EDRMS), a product for universities and public institutions. It helps organisations capture, organise, secure and find their records, and manage them throughout their lifecycle in line with South African records management and privacy legislation.",
    techStack: [
      "C#",
      ".NET",
      "ASP.NET Core",
      "Angular",
      "TypeScript",
      "SQL",
      "REST APIs",
      "Git",
      "Docker",
    ],
  },
];

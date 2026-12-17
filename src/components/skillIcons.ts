// utils/skillIconMap.ts

import { FontAwesomeIcon } from "@fortawesome/react-fontawesome";
import {
  faReact,
  faJs,
  faNodeJs,
  faGitAlt,
  faHtml5,
  faCss3Alt,
  faJava,
  faMicrosoft,
  faBootstrap,
  faAngular,
  faDocker,
  faAws,
  type IconDefinition,
} from "@fortawesome/free-brands-svg-icons";
import {
  faDatabase,
  faCode,
  faServer,
  faMicrochip,
  faPenRuler,
  faVial,
  faRocket,
  faShieldHalved,
  faCloud,
  faRobot,
  faLayerGroup,
} from "@fortawesome/free-solid-svg-icons";

// Map skills to FontAwesome icons
export const skillIcons: { [key: string]: IconDefinition } = {
  "Visual Basic": faMicrosoft,
  "C++": faCode,
  Java: faJava,
  SQL: faDatabase,
  "C#": faMicrosoft,
  HTML: faHtml5,
  CSS: faCss3Alt,
  JavaScript: faJs,
  TypeScript: faJs, // TypeScript uses JS icon
  React: faReact,
  "Node.js": faNodeJs,
  Express: faServer,
  Prisma: faDatabase, // Using database icon for ORM/DB tools
  Supabase: faDatabase,
  Flutter: faCode, // Using a generic code icon
  Git: faGitAlt,
  UML: faCode, // Using a generic code icon for modeling
  "Image Processing": faMicrochip, // Using microchip for computation/processing
  Algorithms: faCode, // Generic code icon
  GNN: faMicrochip,
  "k-NN": faMicrochip,
  "80x86 Assembly": faMicrochip,
  "ASP.NET": faMicrosoft,
  "ASP.NET Web Forms": faMicrosoft,
  WCF: faMicrosoft,
  "WCF Services": faMicrosoft,
  "SQL Server": faDatabase,
  LINQ: faDatabase,
  Bootstrap: faBootstrap,
  "Tailwind CSS": faCss3Alt,
  JavaFX: faJava,
  Angular: faAngular,
  Docker: faDocker,
  "AWS S3": faAws,
  ".NET": faMicrosoft,
  "ASP.NET Core": faMicrosoft,
  "Entity Framework Core": faDatabase,
  PostgreSQL: faDatabase,
  OpenSearch: faDatabase,
  "LINQ to SQL": faDatabase,
  jQuery: faJs,
  "Sobel Edge Detection": faMicrochip,
  VB: faMicrosoft,
  "Software Design": faPenRuler,
  Development: faCode,
  Testing: faVial,
  Deployment: faRocket,
  "Next.js": faReact,
  "shadcn/ui": faLayerGroup,
  Zod: faShieldHalved,
  JWT: faShieldHalved,
  Vitest: faVial,
  Vercel: faCloud,
  "Claude API": faRobot,
};

// Export the necessary types/components for use
export { FontAwesomeIcon, type IconDefinition, faCode };

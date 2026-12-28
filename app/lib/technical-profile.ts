import type { AllProjectsQueryResult } from "@/sanity.types";

type ProjectTechnicalProfile = {
  technicalSummary: string | null;
  technologies: string[];
};

// Owner-provided facts for existing entries. Sanity fields take precedence as
// soon as they are filled in, without requiring a live content migration.
const projectDefaults: Record<string, ProjectTechnicalProfile> = {
  "story-adaptive-game-engine": {
    technicalSummary: "I built an AI engine for story generation.",
    technologies: ["AI story generation"],
  },
  "rcv-blockchain-enabled-regulatory-compliance-verification-system": {
    technicalSummary:
      "Used Ethereum for the blockchain layer, PostgreSQL for data storage, React + Vite for the frontend, and Express.js for the backend.",
    technologies: ["Ethereum", "PostgreSQL", "React", "Vite", "Express.js"],
  },
  "jimirene-maternity-clinic": {
    technicalSummary:
      "Built a Windows application with Electron, Spring Boot APIs, a React + Vite frontend, and a MySQL database.",
    technologies: ["Electron", "Spring Boot", "React", "Vite", "MySQL"],
  },
};

export function getProjectTechnicalProfile(
  project: Pick<
    AllProjectsQueryResult[number],
    "slug" | "technicalSummary" | "technologies"
  >,
): ProjectTechnicalProfile {
  const fallback = projectDefaults[project.slug || ""];
  return {
    technicalSummary:
      project.technicalSummary ?? fallback?.technicalSummary ?? null,
    technologies: project.technologies ?? fallback?.technologies ?? [],
  };
}

export const currentLearning = {
  title: "Neural networks from scratch",
  description:
    "I’m building a computation-graph viewer to understand forward propagation and backpropagation, and to build my own neural networks.",
};

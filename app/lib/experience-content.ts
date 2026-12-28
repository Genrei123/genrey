import { stegaClean } from "@sanity/client/stega";
import type { AllExperienceQueryResult } from "@/sanity.types";
import { sortExperience } from "./experience";

type CmsExperience = AllExperienceQueryResult[number];
type ExperienceRecord = Pick<
  CmsExperience,
  | "_id"
  | "role"
  | "company"
  | "duration"
  | "description"
  | "responsibilities"
  | "technologies"
  | "link"
> & {
  icon?: CmsExperience["icon"];
};

export type ExperienceEntry = ExperienceRecord & {
  category: "professional" | "client";
  localIcon?: string;
  initiallyExpanded?: boolean;
  links: { label: string; href: string }[];
};

type ExperienceUpdate = {
  description: string;
  responsibilities: string[];
  technologies: string[];
  company?: string;
  role?: string;
  localIcon?: string;
  initiallyExpanded?: boolean;
  links?: ExperienceEntry["links"];
};

const professionalCompanies = new Set([
  "eastwestbankingcorporation",
  "regalrexnord",
  "uccingo",
]);

function companyKey(company: string): string {
  const key = stegaClean(company)
    .toLowerCase()
    .replace(/[^a-z0-9]/g, "");
  return key === "sag" || key.startsWith("steadyautogrowth")
    ? "steadyautogrowth"
    : key;
}

// Latest owner-provided context, applied locally without changing published CMS
// documents. Existing dates, company artwork, and achievement bullets are retained.
const updates: Record<string, ExperienceUpdate> = {
  eastwestbankingcorporation: {
    description: "Build and support enterprise banking systems at Eastwest.",
    responsibilities: [
      "Develop scalable enterprise systems with Spring Boot, MSSQL, and React + Vite.",
      "Investigate and diagnose production issues across Azure and Kubernetes environments.",
    ],
    technologies: [
      "Spring Boot",
      "MSSQL",
      "React",
      "Vite",
      "Azure",
      "Kubernetes",
    ],
  },
  regalrexnord: {
    description: "Headless commerce, frontend development, and automation.",
    responsibilities: [
      "Worked on .NET integrations with commercetools.",
      "Created automation bots with UiPath.",
      "Built Next.js frontends with Tailwind CSS.",
      "Used GraphQL and Sitecore XM Cloud to retrieve content, gaining hands-on experience with headless CMS architecture.",
    ],
    technologies: [
      ".NET",
      "commercetools",
      "UiPath",
      "Next.js",
      "GraphQL",
      "Sitecore XM Cloud",
      "Tailwind CSS",
    ],
  },
  uccingo: {
    description: "Website administration and content-management modernization.",
    responsibilities: [
      "Introduced Sanity CMS in place of hardcoded website content.",
    ],
    technologies: ["Sanity"],
  },
  j5pharmacy: {
    company: "J5 Pharmacy",
    description:
      "Applications and business systems built with Next.js, Sanity, and Express.js.",
    responsibilities: [
      "Created applications and business systems using Next.js, Sanity CMS, and Express.js.",
    ],
    technologies: ["Next.js", "Sanity", "Express.js"],
  },
  jimirenematernityclinic: {
    description:
      "Windows clinic management application and PhilHealth form workflows.",
    responsibilities: [
      "Built the Windows application with Electron, Spring Boot APIs, and a React + Vite frontend.",
      "Used MySQL as the application's database.",
    ],
    technologies: ["Electron", "Spring Boot", "React", "Vite", "MySQL"],
  },
  steadyautogrowth: {
    company: "Steady Auto Growth (SAG)",
    role: "Fullstack Engineer",
    description:
      "Currently designing client frontends and building Steady Teams, an internal operations tool.",
    responsibilities: [
      "Design and build frontend websites for clients.",
      "Use Sanity CMS to manage content for client websites.",
      "Created Steady Teams to manage internal tickets and automation workflows.",
      "Build with React + Vite and Supabase, using n8n for automation and Hostinger for deployment.",
    ],
    technologies: ["React", "Vite", "Sanity", "Supabase", "n8n", "Hostinger"],
    localIcon: "/images/companies/steady-auto-growth.png",
    initiallyExpanded: true,
    links: [
      {
        label: "The Contractors of Florida",
        href: "https://www.thecontractorsfl.com/",
      },
      { label: "Steady Auto Growth", href: "https://steadyautogrowth.com/" },
    ],
  },
};

function unique(items: string[]): string[] {
  return [
    ...new Set(
      items.map((item) => item.trim().replace(/\s+/g, " ")).filter(Boolean),
    ),
  ];
}

export function buildExperienceEntries(
  records: AllExperienceQueryResult,
): ExperienceEntry[] {
  const source: ExperienceRecord[] = [...records];
  if (
    !records.some((record) => companyKey(record.company) === "steadyautogrowth")
  ) {
    source.push({
      _id: "local-steady-auto-growth",
      company: "Steady Auto Growth (SAG)",
      role: "Fullstack Engineer",
      duration: "Present",
      description: "",
      responsibilities: [],
      technologies: [],
      link: "https://steadyautogrowth.com/",
    });
  }
  const entries = source.map((record): ExperienceEntry => {
    const key = companyKey(record.company);
    const update = updates[key];
    return {
      ...record,
      category: professionalCompanies.has(key) ? "professional" : "client",
      company: update?.company || record.company,
      role: update?.role || record.role,
      description: update?.description || record.description,
      responsibilities: unique([
        ...(update?.responsibilities || []),
        ...(record.responsibilities || []),
      ]),
      technologies: unique([
        ...(update?.technologies || []),
        ...(record.technologies || []),
      ]),
      localIcon: update?.localIcon,
      initiallyExpanded: update?.initiallyExpanded,
      links:
        update?.links ||
        (record.link ? [{ label: "Company website", href: record.link }] : []),
    };
  });
  return [
    ...sortExperience(
      entries.filter((entry) => entry.category === "professional"),
    ),
    ...sortExperience(entries.filter((entry) => entry.category === "client")),
  ];
}

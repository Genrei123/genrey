// Server-only: builds the chatbot's knowledge base by pulling the same
// content that powers the portfolio itself (About/Experience/Projects/Tech
// stack/Certificates/Testimonials from Sanity, plus the parsed resume PDF)
// into one plain-text block. This is a "pseudo-RAG" approach — given how
// small the corpus is, the whole thing is stuffed into the model's context
// on every request rather than retrieved via a vector store.

import { sanityFetch } from "@/sanity/lib/live";
import {
  aboutSettingsQuery,
  allCertificateQuery,
  allExperienceQuery,
  allProjectsQuery,
  allTechStackQuery,
  testimoniesQuery,
} from "@/sanity/lib/queries";
import { getResumeText } from "./resume";

const CACHE_TTL_MS = 10 * 60_000;

let cache: { text: string; expiresAt: number } | null = null;

function section(title: string, body: string): string {
  const trimmed = body.trim();
  if (!trimmed) return "";
  return `## ${title}\n${trimmed}\n`;
}

function formatAbout(about: any): string {
  if (!about) return "";
  const lines: string[] = [];
  if (about.eyebrow) lines.push(about.eyebrow);
  if (about.heading) lines.push(about.heading);
  if (about.description) lines.push(about.description);

  const timeline = (about.timelineItems ?? [])
    .map((item: any) => {
      const outcomes = (item.outcomes ?? []).map((o: string) => `  - ${o}`).join("\n");
      return [
        `- ${item.date ?? ""}: ${item.title ?? ""}`,
        item.impact ? `  ${item.impact}` : "",
        outcomes,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n");

  if (timeline) {
    lines.push(`\n${about.timelineTitle || "Timeline"}:\n${timeline}`);
  }

  return lines.join("\n");
}

function formatExperience(experience: any[]): string {
  return (experience ?? [])
    .map((exp) => {
      const responsibilities = (exp.responsibilities ?? []).map((r: string) => `  - ${r}`).join("\n");
      return [
        `- ${exp.role ?? "Role"} at ${exp.company ?? "Company"} (${exp.duration ?? "duration unknown"})`,
        exp.description ? `  ${exp.description}` : "",
        responsibilities,
      ]
        .filter(Boolean)
        .join("\n");
    })
    .join("\n\n");
}

function formatProjects(projects: any[]): string {
  return (projects ?? [])
    .map((project) => {
      const parts = [`- ${project.title ?? "Untitled project"}${project.date ? ` (${project.date})` : ""}`];
      if (project.excerpt) parts.push(`  ${project.excerpt}`);
      if (project.externalLinkUrl) parts.push(`  Link: ${project.externalLinkUrl}`);
      return parts.join("\n");
    })
    .join("\n\n");
}

function formatTechStack(techStack: any[]): string {
  return (techStack ?? [])
    .map((tech) => (tech.description ? `- ${tech.title}: ${tech.description}` : `- ${tech.title}`))
    .join("\n");
}

function formatCertificates(certificates: any[]): string {
  return (certificates ?? [])
    .map((cert) => (cert.description ? `- ${cert.title}: ${cert.description}` : `- ${cert.title}`))
    .join("\n");
}

function formatTestimonies(testimonies: any): string {
  return (testimonies?.items ?? [])
    .map((item: any) => {
      const parts = [`- ${item.title}${item.subtitle ? ` (${item.subtitle})` : ""}`];
      if (item.description) parts.push(`  ${item.description}`);
      return parts.join("\n");
    })
    .join("\n\n");
}

async function buildKnowledgeBase(): Promise<string> {
  const [aboutRes, experienceRes, projectsRes, techStackRes, certificatesRes, testimoniesRes, resumeText] =
    await Promise.all([
      sanityFetch({ query: aboutSettingsQuery }).catch(() => ({ data: null })),
      sanityFetch({ query: allExperienceQuery }).catch(() => ({ data: [] })),
      sanityFetch({ query: allProjectsQuery }).catch(() => ({ data: [] })),
      sanityFetch({ query: allTechStackQuery }).catch(() => ({ data: [] })),
      sanityFetch({ query: allCertificateQuery }).catch(() => ({ data: [] })),
      sanityFetch({ query: testimoniesQuery }).catch(() => ({ data: null })),
      getResumeText().catch(() => ""),
    ]);

  const sections = [
    section("About Genrey", formatAbout(aboutRes.data?.about)),
    section("Work Experience", formatExperience(experienceRes.data as any[])),
    section("Projects", formatProjects(projectsRes.data as any[])),
    section("Tech Stack & Skills", formatTechStack(techStackRes.data as any[])),
    section("Certificates & Qualifications", formatCertificates(certificatesRes.data as any[])),
    section("Testimonials & Supporting Documents", formatTestimonies(testimoniesRes.data)),
    // Resume text is the most complete single source, but sometimes noisy
    // (PDF text extraction can jumble layout) — kept last so the cleaner,
    // structured sections above take precedence when they overlap.
    section("Resume (raw extracted text)", (resumeText || "").slice(0, 20_000)),
  ].filter(Boolean);

  return sections.join("\n");
}

/** Returns the combined knowledge base text, cached briefly to avoid refetching on every chat message. */
export async function getKnowledgeBase(): Promise<string> {
  const now = Date.now();
  if (cache && cache.expiresAt > now) return cache.text;

  const text = await buildKnowledgeBase();
  cache = { text, expiresAt: now + CACHE_TTL_MS };
  return text;
}

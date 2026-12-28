import EntryCard from "@/components/content/EntryCard";
import type { AllProjectsQueryResult } from "@/sanity.types";
import { getProjectTechnicalProfile } from "@/lib/technical-profile";
import HorizontalCarousel from "@/components/content/HorizontalCarousel";

export function ProjectViewer({ data }: { data: AllProjectsQueryResult }) {
  const featuredSlugs = [
    "story-adaptive-game-engine",
    "rcv-blockchain-enabled-regulatory-compliance-verification-system",
  ];
  const featured = [
    ...featuredSlugs.flatMap((slug) =>
      data.filter((project) => project.slug === slug),
    ),
    ...data.filter((project) => !featuredSlugs.includes(project.slug || "")),
  ];

  if (!featured.length) return null;

  return (
    <HorizontalCarousel label="Projects">
      {featured.map((project) => (
        <EntryCard
          key={project._id}
          href={`/projects/${project.slug}`}
          title={project.title}
          date={project.date}
          coverImage={
            project.slug === "story-adaptive-game-engine"
              ? project.images?.find(
                  (image) => image.alt === "ai-generation-workflow",
                ) || project.coverImage
              : project.coverImage
          }
          excerpt={project.excerpt}
          {...getProjectTechnicalProfile(project)}
        />
      ))}
    </HorizontalCarousel>
  );
}

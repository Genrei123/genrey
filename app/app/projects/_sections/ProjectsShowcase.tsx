import type { AllProjectsQueryResult } from "@/sanity.types";
import EntryCard from "@/components/content/EntryCard";
import { getProjectTechnicalProfile } from "@/lib/technical-profile";

export default function ProjectsShowcase({
  projects,
}: {
  projects: AllProjectsQueryResult;
}) {
  return (
    <section
      aria-label="Project collection"
      className="wrap site-container project-grid project-collection"
    >
      {projects.map((project) => (
        <EntryCard
          key={project._id}
          href={`/projects/${project.slug}`}
          title={project.title}
          coverImage={project.coverImage}
          excerpt={project.excerpt}
          date={project.date}
          {...getProjectTechnicalProfile(project)}
        />
      ))}
    </section>
  );
}

import type { ExperienceEntry } from "@/lib/experience-content";
import SectionHeading from "@/components/layout/SectionHeading";
import { ExperienceViewer } from "./ExperienceViewer";

export function Experience({
  experiences,
}: {
  experiences: ExperienceEntry[];
}) {
  return (
    <section id="experience" className="resume-section experience-section">
      <SectionHeading title="Experience" />
      {experiences.length ? (
        <ExperienceViewer experiences={experiences} />
      ) : (
        <p>
          My work experience is being updated. You can still download my résumé
          above.
        </p>
      )}
    </section>
  );
}

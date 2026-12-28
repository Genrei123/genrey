import Link from "next/link";
import type {
  AllProjectsQueryResult,
  AllTechStackQueryResult,
} from "@/sanity.types";
import SectionHeading from "@/components/layout/SectionHeading";
import Arrow from "@/components/ui/Arrow";
import { ProjectViewer } from "./ProjectViewer";
import TechnicalSkills from "./TechnicalSkills";

export function AllProject({
  data,
  tech,
}: {
  data: AllProjectsQueryResult;
  tech: AllTechStackQueryResult;
}) {
  return (
    <section id="projects" className="resume-section work-section">
      <div className="site-container">
        <SectionHeading
          title="Projects"
          action={
            <Link className="text-link" href="/projects">
              See all projects <Arrow />
            </Link>
          }
        />
        <ProjectViewer data={data} />
        <TechnicalSkills tech={tech} />
      </div>
    </section>
  );
}

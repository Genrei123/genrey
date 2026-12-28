import Image from "next/image";
import Link from "next/link";
import type { AllTechStackQueryResult } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/utils";
import { currentLearning } from "@/lib/technical-profile";
import { NEURAL_NETWORKS_POST_HREF } from "@/lib/posts";
import ComputationGraph from "@/components/content/ComputationGraph";

export default function TechnicalSkills({
  tech,
}: {
  tech: AllTechStackQueryResult;
}) {
  return (
    <div className="project-skills-grid">
      <section
        id="currently-learning"
        className="current-learning"
        aria-labelledby="learning-heading"
      >
        <div className="current-learning-copy">
          <h3 id="learning-heading">Currently learning</h3>
          <h4>{currentLearning.title}</h4>
          <p>{currentLearning.description}</p>
          <p className="learning-inspiration">Inspired by Andrej Karpathy.</p>
          <Link
            className="text-link learning-post-link"
            href={NEURAL_NETWORKS_POST_HREF}
          >
            Read my neural-network learning notes
          </Link>
        </div>
        <ComputationGraph />
      </section>
      <section id="skills" className="tools-column">
        <h3>Technical skills</h3>
        <ul className="tools-list">
          {tech.map((tool) => {
            const src = tool.image?.asset
              ? urlForImage(tool.image)?.width(48).height(48).fit("max").url()
              : undefined;
            return (
              <li key={tool.title}>
                {src && <Image src={src} alt="" width={20} height={20} />}
                <span>{tool.title}</span>
              </li>
            );
          })}
        </ul>
      </section>
    </div>
  );
}

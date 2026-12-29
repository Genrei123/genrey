import Link from "next/link";
import SocialIcon from "@/components/ui/SocialIcon";
import { type AboutContent, resolveLinkHref } from "../../_lib/profile";
import { CONTACT_HREF, SOCIAL_LINKS } from "@/lib/site";
import { NEURAL_NETWORKS_POST_HREF } from "@/lib/posts";

export type { AboutContent, SanityLink } from "../../_lib/profile";

export default function About({
  data,
  currentPosition,
}: {
  data?: AboutContent | null;
  currentPosition?: { company: string; role: string };
}) {
  const contact = resolveLinkHref(data?.primaryAction?.link) || CONTACT_HREF;
  const socials = data?.socialLinks?.length
    ? data.socialLinks.flatMap((item) => {
        const href = resolveLinkHref(item.link);
        return href && item.label ? [{ label: item.label, href }] : [];
      })
    : SOCIAL_LINKS;

  return (
    <header id="about" className="resume-overview">
      <div className="resume-profile">
        <div>
          <h1>Genrey O. Cristobal</h1>
          <p className="resume-role">
            Fullstack Developer
            <br />
            Software Engineer
          </p>
          <p className="resume-introduction">
            I lead AI and fullstack projects, from planning and architecture
            through delivery. My experience spans enterprise applications,
            healthcare systems, and automation.
          </p>
          {currentPosition && (
            <p className="resume-current">
              Currently at {currentPosition.company}.
            </p>
          )}
          <p className="resume-location">Caloocan City, Philippines</p>
        </div>
      </div>
      <nav className="resume-links" aria-label="Profile links">
        <a href="/resume.pdf" download>
          Download résumé
        </a>
        <a href={contact}>Contact me</a>
        {socials.map((item) => (
          <a
            key={item.href}
            href={item.href}
            target="_blank"
            rel="noreferrer noopener"
          >
            <SocialIcon label={item.label} className="social-icon" />
            {item.label}
          </a>
        ))}
      </nav>
      <nav className="profile-work-links" aria-label="Explore my work">
        <Link href="/2026">2026 projects and achievements</Link>
        <Link href="/projects/story-adaptive-game-engine">
          AI game engine project
        </Link>
        <Link href="/projects/rcv-blockchain-enabled-regulatory-compliance-verification-system">
          Regulatory compliance project
        </Link>
        <Link
          className="profile-learning-link"
          href={NEURAL_NETWORKS_POST_HREF}
        >
          Currently learning: Neural networks
        </Link>
      </nav>
    </header>
  );
}

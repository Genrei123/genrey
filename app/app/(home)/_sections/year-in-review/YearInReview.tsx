import Link from "next/link";
import EntryCard from "@/components/content/EntryCard";
import SectionHeading from "@/components/layout/SectionHeading";
import Arrow from "@/components/ui/Arrow";
import { year2026Posts, YEAR_2026_HREF } from "@/lib/year-2026";

const featuredSlugs = [
  "k3s-kubernetes-horizontal-pod-autoscaling",
  "learning-spring-ai-tool-orchestration",
  "bruno-and-happy-found-a-home",
];

export default function YearInReview() {
  const featured = featuredSlugs.flatMap((slug) => {
    const post = year2026Posts.find((entry) => entry.slug === slug);
    return post ? [post] : [];
  });
  return (
    <section id="year-2026" className="resume-section year-section">
      <div className="site-container">
        <SectionHeading
          title="2026 projects and achievements"
          description="What I built, what I am learning, and Bruno & Happy."
          action={
            <Link className="text-link" href={YEAR_2026_HREF}>
              View the 2026 collection <Arrow />
            </Link>
          }
        />
        <div className="year-highlights">
          {featured.map((post) => (
            <EntryCard
              key={post._id}
              href={`/posts/${post.slug}`}
              title={post.title}
              thumbnail={post.thumbnail}
              excerpt={post.excerpt}
              actionLabel="Read post"
            />
          ))}
        </div>
      </div>
    </section>
  );
}

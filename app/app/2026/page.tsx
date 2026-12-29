import type { Metadata } from "next";
import Link from "next/link";
import EntryCard from "@/components/content/EntryCard";
import EntryHeader from "@/components/layout/EntryHeader";
import Footer from "@/components/layout/Footer";
import { year2026Achievements } from "@/lib/posts";

export const metadata: Metadata = {
  title: "2026 projects and achievements",
  description:
    "Genrey Cristobal's 2026 project notes: RCV, Docker Compose, Kubernetes HPA, multisite architecture, Spring AI, neural networks, and Bruno & Happy.",
  alternates: { canonical: "/2026" },
  openGraph: {
    title: "2026 projects and achievements",
    description:
      "The systems I worked on, the ideas I studied, and a personal achievement I want to remember from 2026.",
    images: [
      {
        url: "/images/2026/bruno-happy.png",
        width: 1350,
        height: 1350,
        alt: "Bruno and Happy at home, alongside their earlier photos.",
      },
    ],
  },
};

export default function Year2026Page() {
  return (
    <div className="site-page year-page">
      <EntryHeader
        title="2026 projects and achievements"
        backHref="/#year-2026"
        backLabel="Portfolio"
      />
      <main id="page-content" className="subpage-main">
        <div className="site-container article-intro">
          <Link className="text-link article-back" href="/#year-2026">
            ← Portfolio
          </Link>
          <h1>2026 projects and achievements</h1>
          <p className="article-excerpt">
            This year I worked on systems, learned how their parts fit together,
            and gave Bruno and Happy a home. These seven entries bring my
            project images and learning notes together. Some are completed
            projects; others are exercises I am still working through.
          </p>
        </div>
        <h2 className="sr-only">Project and achievement articles</h2>
        <div className="site-container year-collection">
          {year2026Achievements.map((post) => (
            <EntryCard
              key={post._id}
              href={`/posts/${post.slug}`}
              title={post.title}
              excerpt={post.excerpt}
              thumbnail={post.thumbnail}
              variant="work"
              actionLabel="Read post"
            />
          ))}
        </div>
      </main>
      <Footer />
    </div>
  );
}

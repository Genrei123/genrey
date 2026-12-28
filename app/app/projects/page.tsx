import ProjectsIntro from "./_sections/ProjectsIntro";
import type { Metadata } from "next";
import { sanityFetch } from "@/sanity/lib/live";
import { allProjectsQuery } from "@/sanity/lib/queries";
import EntryHeader from "@/components/layout/EntryHeader";
import Footer from "@/components/layout/Footer";
import ProjectsShowcase from "./_sections/ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects",
};

export default async function ProjectsPage() {
  const { data } = await sanityFetch({ query: allProjectsQuery });

  return (
    <div className="site-page">
      <EntryHeader title="Projects" backHref="/" backLabel="Home" />

      <main id="page-content" className="subpage-main">
        {/* Intro — shares the first showcase section's color so it reads as one block */}
        <ProjectsIntro />

        <ProjectsShowcase projects={data ?? []} />
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata } from "next";
import Header from "./_components/Header";
import About from "./_sections/about/About";
import { Experience } from "./_sections/experience/Experience";
import ResumeDetails from "./_sections/experience/ResumeDetails";
import { AllProject } from "./_sections/projects/AllProject";
import { AllGallery } from "./_sections/gallery/AllGallery";
import { AllPosts } from "./_sections/posts/AllPosts";
import YearInReview from "./_sections/year-in-review/YearInReview";
import Footer from "@/components/layout/Footer";
import { sanityFetch } from "@/sanity/lib/live";
import {
  aboutSettingsQuery,
  allExperienceQuery,
  allCertificateQuery,
  allTechStackQuery,
  testimoniesQuery,
  allProjectsQuery,
  allGalleryImagesQuery,
  allPostsQuery,
} from "@/sanity/lib/queries";
import { isCurrentPosition } from "@/lib/experience";
import { buildExperienceEntries } from "@/lib/experience-content";

export const metadata: Metadata = {
  title: "Genrey Cristobal — Fullstack Developer & Software Engineer",
  description:
    "Fullstack Developer and Software Engineer with experience leading AI and fullstack projects. Explore Genrey Cristobal’s career, projects, and writing.",
};

export default async function Page() {
  const [
    { data: settings },
    { data: experience },
    { data: certificates },
    { data: tech },
    { data: testimonies },
    { data: projects },
    { data: gallery },
    { data: posts },
  ] = await Promise.all([
    sanityFetch({ query: aboutSettingsQuery }),
    sanityFetch({ query: allExperienceQuery }),
    sanityFetch({ query: allCertificateQuery }),
    sanityFetch({ query: allTechStackQuery }),
    sanityFetch({ query: testimoniesQuery }),
    sanityFetch({ query: allProjectsQuery }),
    sanityFetch({ query: allGalleryImagesQuery }),
    sanityFetch({ query: allPostsQuery }),
  ]);
  const ordered = buildExperienceEntries(experience || []);
  const current = ordered.find(
    (item) =>
      item.category === "professional" && isCurrentPosition(item.duration),
  );

  return (
    <div className="portfolio-site">
      <Header />
      <main id="top" className="resume-content">
        <div className="site-container career-layout">
          <About data={settings?.about} currentPosition={current} />
          <Experience experiences={ordered} />
        </div>
        <ResumeDetails
          certificates={certificates || []}
          testimonies={testimonies}
        />
        <AllProject data={projects || []} tech={tech || []} />
        <YearInReview />
        <AllGallery data={gallery || []} />
        <AllPosts data={posts || []} />
      </main>
      <Footer />
    </div>
  );
}

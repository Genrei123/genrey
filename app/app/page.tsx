// page.tsx
import { Suspense } from "react";
import { AllProject } from "./components/Projects/AllProject";
import ClientPortfolio from "./ClientPortfolio";
import Footer from "./components/shared/Footer";
import { Certificates } from "./components/Certificates/Certificates";
import { Experience } from "./experience/Experience";
import { AllPosts } from "./components/Blogs/AllPosts";
import { SectionLoader } from "./components/shared/SectionLoader";
import { AllGallery } from "./components/Gallery/AllGallery";
import AllTechStack from "./components/TechStack/AllTechstack";
import { Testimonies } from "./components/Testimonies/Testimonies";
import { sanityFetch } from "@/sanity/lib/live";
import { aboutSettingsQuery, testimoniesQuery } from "@/sanity/lib/queries";
import { getGithubActivity } from "./lib/github";

export default async function Page() {
  const { data: settings } = await sanityFetch({ query: aboutSettingsQuery });
  const { data: testimonies } = await sanityFetch({ query: testimoniesQuery });
  const githubActivity = await getGithubActivity();

  return (
    <>
      <ClientPortfolio
        aboutData={settings?.about}
        githubActivity={githubActivity}
        postsComponent={
          <Suspense fallback={<SectionLoader />}>
            <AllPosts />
          </Suspense>
        }
        projectsComponent={
          <Suspense fallback={<SectionLoader />}>
            <AllProject />
          </Suspense>
        }
        galleryComponent={
          <AllGallery />
        }
        certificatesComponent={
          <Suspense fallback={<SectionLoader />}>
            <Certificates />
          </Suspense>
        }
        testimoniesComponent={
          <Suspense fallback={<SectionLoader />}>
            <Testimonies data={testimonies} />
          </Suspense>
        }
        experienceComponent={
          <Suspense fallback={<SectionLoader />}>
            <Experience />
          </Suspense>
        }
        techStackComponent={
          <Suspense fallback={<SectionLoader />}>
            <AllTechStack />
          </Suspense>
        }
      />
      <Footer />
    </>
  );
}
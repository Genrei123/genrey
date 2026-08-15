import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { allProjectsQuery } from "@/sanity/lib/queries";
import OnBoarding from "@/app/components/shared/Onboarding";
import { ProjectViewer } from "./ProjectViewer";

export const AllProject = async () => {
  const { data } = await sanityFetch({ query: allProjectsQuery });

  if (!data || data.length === 0) {
    return <div>No Projects Available</div>;
  }

  return (
    <div>
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-white transition-colors hover:text-cyan-300 sm:text-4xl lg:text-5xl">
            <Link href="/projects">Projects!</Link>
          </h2>
          <p className="mt-2 text-lg leading-8 text-gray-300">
            {data.length === 1
              ? "This project is"
              : `These ${data.length} projects are`}{" "}
            what I proudly did!
          </p>
        </div>

        <Link
          href="/projects"
          className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition-all duration-200 hover:scale-105 hover:border-cyan-400 hover:bg-cyan-400/20 active:scale-95"
        >
          View full showcase
          <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
          </svg>
        </Link>
      </div>

      <ProjectViewer data={data} />
    </div>
  );
};

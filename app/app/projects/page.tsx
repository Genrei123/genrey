import type { Metadata } from "next";
import Link from "next/link";
import { sanityFetch } from "@/sanity/lib/live";
import { allProjectsQuery } from "@/sanity/lib/queries";
import EntryHeader from "@/app/components/shared/EntryHeader";
import Footer from "@/app/components/shared/Footer";
import ProjectsShowcase from "./ProjectsShowcase";

export const metadata: Metadata = {
  title: "Projects",
};

const INTRO_BG = "#0a192f";

export default async function ProjectsPage() {
  const { data } = await sanityFetch({ query: allProjectsQuery });

  return (
    <div className="min-h-screen text-gray-300" style={{ backgroundColor: INTRO_BG }}>
      <EntryHeader title="Projects" backHref="/" backLabel="Home" />

      <main className="pt-16">
        {/* Intro — shares the first showcase section's color so it reads as one block */}
        <div className="py-16 sm:py-20" style={{ backgroundColor: INTRO_BG }}>
          <div className="container mx-auto px-4">
            <div className="flex flex-wrap items-start justify-between gap-6">
              <div>
                <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Selected Work</p>
                <h1 className="mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">Projects</h1>
                <p className="mt-4 max-w-2xl text-lg text-gray-300">
                  A closer look at a few things I&apos;ve built. from full-stack platforms to weekend prototypes.
                </p>
              </div>

              <Link
                href="/sample-work"
                className="inline-flex shrink-0 items-center gap-1.5 rounded-full border border-cyan-400/40 bg-cyan-400/10 px-5 py-2.5 text-sm font-semibold text-cyan-300 transition-all duration-200 hover:scale-105 hover:border-cyan-400 hover:bg-cyan-400/20 active:scale-95"
              >
                View Sample Work
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M14 5l7 7m0 0l-7 7m7-7H3" />
                </svg>
              </Link>
            </div>
          </div>
        </div>

        <ProjectsShowcase projects={data ?? []} />
      </main>

      <Footer />
    </div>
  );
}

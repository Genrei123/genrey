import type { Metadata } from "next";
import Link from "next/link";
import EntryHeader from "@/app/components/shared/EntryHeader";
import Footer from "@/app/components/shared/Footer";

export const metadata: Metadata = {
  title: "Sample Work",
};

const INTRO_BG = "#0a192f";

const CATEGORIES = [
  {
    href: "/sample-work/frontend",
    label: "Frontend",
    accent: "#f59e0b",
    title: "A fully independent storefront UI",
    description:
      "A small e-commerce demo — its own brand, its own theme, real add-to-cart and checkout interactions. Built to look nothing like this portfolio.",
    tags: ["React state", "Interaction design", "Own visual system"],
  },
  {
    href: "/sample-work/backend",
    label: "Backend",
    accent: "#818cf8",
    title: "System architecture & data modeling",
    description:
      "Diagrams for a production-style e-commerce backend: service architecture, a checkout request flow, and the underlying data model.",
    tags: ["Service architecture", "Sequence flow", "Data modeling"],
  },
  {
    href: "/sample-work/ai",
    label: "AI Automation",
    accent: "#34d399",
    title: "AI agent & automation workflows",
    description:
      "How an LLM-driven agent routes requests, calls tools, and hands off to a human — plus a support-ticket triage pipeline.",
    tags: ["Agent routing", "Tool calling", "Human-in-the-loop"],
  },
];

export default function SampleWorkPage() {
  return (
    <div className="min-h-screen text-gray-300" style={{ backgroundColor: INTRO_BG }}>
      <EntryHeader title="Sample Work" backHref="/projects" backLabel="Projects" />

      <main className="pt-16">
        <div className="py-16 sm:py-20" style={{ backgroundColor: INTRO_BG }}>
          <div className="container mx-auto px-4">
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">Beyond the portfolio</p>
            <h1 className="mt-3 max-w-2xl text-4xl font-bold text-white sm:text-5xl">Sample Work</h1>
            <p className="mt-4 max-w-2xl text-lg text-gray-300">
              A few things built for their own sake — proof I can execute end-to-end, not just talk about it.
              Frontend, backend, and AI automation each get their own space below.
            </p>
          </div>
        </div>

        <div className="container mx-auto px-4 pb-24">
          <div className="grid gap-6 md:grid-cols-3">
            {CATEGORIES.map((category) => (
              <Link
                key={category.href}
                href={category.href}
                className="group relative flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-white/20 hover:bg-white/[0.05] hover:shadow-xl"
              >
                <div
                  className="absolute inset-x-0 top-0 h-1 opacity-80"
                  style={{ backgroundColor: category.accent }}
                  aria-hidden="true"
                />

                <span
                  className="inline-flex w-fit items-center rounded-full px-3 py-1 text-xs font-semibold uppercase tracking-wider"
                  style={{ color: category.accent, backgroundColor: `${category.accent}1a` }}
                >
                  {category.label}
                </span>

                <h2 className="mt-4 text-xl font-bold text-white">{category.title}</h2>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-gray-400">{category.description}</p>

                <div className="mt-5 flex flex-wrap gap-2">
                  {category.tags.map((tag) => (
                    <span
                      key={tag}
                      className="rounded-full border border-white/10 px-2.5 py-1 text-xs text-gray-400"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

                <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-semibold text-white transition-colors group-hover:text-cyan-300">
                  View
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4 transition-transform group-hover:translate-x-1"
                    fill="none"
                    viewBox="0 0 24 24"
                    stroke="currentColor"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M14 5l7 7m0 0l-7 7m7-7H3"
                    />
                  </svg>
                </span>
              </Link>
            ))}
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

"use client";

import { useState } from "react";
import EntryCard from "@/app/components/shared/EntryCard";

const INITIAL_COUNT = 3;

export function ProjectViewer({ data }: { data: any[] }) {
  const [expanded, setExpanded] = useState(false);

  const visible = expanded ? data : data.slice(0, INITIAL_COUNT);
  const hasMore = data.length > INITIAL_COUNT;

  return (
    <div>
      <div className="mt-8 pt-6 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {visible.map((project) => (
          <EntryCard
            key={project._id}
            href={`/projects/${project.slug}`}
            title={project.title}
            date={project.date}
            coverImage={project.coverImage}
            images={project.images}
            hoverGif={project.hoverGif}
          />
        ))}
      </div>

      {hasMore && (
        <div className="mt-10 flex justify-center">
          <button
            onClick={() => setExpanded((prev) => !prev)}
            className="inline-flex items-center gap-2 px-6 py-3 rounded-full border border-cyan-400/40 bg-cyan-400/10 text-cyan-400 text-sm font-semibold hover:bg-cyan-400/20 hover:border-cyan-400 transition-all duration-200"
          >
            {expanded ? (
              <>
                Show less
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 15l7-7 7 7" />
                </svg>
              </>
            ) : (
              <>
                View all {data.length} projects
                <svg xmlns="http://www.w3.org/2000/svg" className="h-4 w-4" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                </svg>
              </>
            )}
          </button>
        </div>
      )}
    </div>
  );
}

"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { urlForImage } from "@/sanity/lib/utils";
import Wave from "@/app/components/shared/Wave";

const PALETTE = ["#0a192f", "#0d0e12", "#13141b", "#072227"];
const FOOTER_BG = "#13141b";

// Tiles sit collapsed in a tidy pile at rest, and blow apart on hover — big,
// snappy, overshooting spring so it reads as an "explosion" rather than a drift.
const TILE_REST = [
  "translate-x-0 translate-y-0 rotate-0 scale-100",
  "translate-x-1.5 translate-y-1.5 rotate-0 scale-100",
  "translate-x-3 translate-y-3 rotate-0 scale-100",
];

const TILE_HOVER = [
  "group-hover:translate-x-[-30px] group-hover:translate-y-[85px] group-hover:rotate-[-16deg] group-hover:scale-105",
  "group-hover:translate-x-[110px] group-hover:-translate-y-[70px] group-hover:rotate-[14deg] group-hover:scale-105",
  "group-hover:-translate-x-[120px] group-hover:translate-y-[95px] group-hover:rotate-[-11deg] group-hover:scale-105",
];

const TILE_TRANSITION =
  "transition-all duration-500 ease-[cubic-bezier(0.34,1.56,0.64,1)]";

function formatEyebrow(date?: string | null): string {
  if (!date) return "";
  return new Date(date).toLocaleDateString("en-US", { month: "long", year: "numeric" });
}

/** Shortens a description down to its first couple of sentences for a teaser/subtitle. */
function truncateDescription(text: string, maxSentences = 2): string {
  const trimmed = text.trim();
  const sentences = trimmed.match(/[^.!?]+[.!?]+(?:\s+|$)/g);

  if (!sentences || sentences.length <= maxSentences) {
    return trimmed;
  }

  return `${sentences.slice(0, maxSentences).join("").trim()}…`;
}

/** Cover image first, then any extra images — de-duped in case the cover is also in the array. */
function projectTiles(project: any) {
  const seenRefs = new Set<string>();
  return [
    ...(project.coverImage?.asset ? [project.coverImage] : []),
    ...((project.images ?? []).filter((img: any) => img?.asset)),
  ].filter((img) => {
    const ref = img.asset?._ref;
    if (!ref) return true;
    if (seenRefs.has(ref)) return false;
    seenRefs.add(ref);
    return true;
  });
}

function ShowcaseStack({ project }: { project: any }) {
  const tiles = projectTiles(project);
  const iconUrl = project.icon?.asset
    ? urlForImage(project.icon)?.width(96).height(96).fit("crop").quality(85).url()
    : null;

  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);
  const [lightboxLoaded, setLightboxLoaded] = useState(false);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const lightboxPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + tiles.length) % tiles.length));
  }, [tiles.length]);
  const lightboxNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % tiles.length));
  }, [tiles.length]);

  useEffect(() => {
    setLightboxLoaded(false);
  }, [lightboxIndex]);

  useEffect(() => {
    if (lightboxIndex === null) return;
    document.body.style.overflow = "hidden";
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") closeLightbox();
      if (e.key === "ArrowLeft") lightboxPrev();
      if (e.key === "ArrowRight") lightboxNext();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", onKey);
    };
  }, [lightboxIndex, closeLightbox, lightboxPrev, lightboxNext]);

  const lightboxUrl =
    lightboxIndex !== null
      ? urlForImage(tiles[lightboxIndex])?.width(2000).quality(90).url()
      : null;

  return (
    <>
      <div className="group relative mx-auto h-64 w-full max-w-sm sm:h-80 lg:h-96">
        {tiles.map((tile: any, index: number) => {
          const src = urlForImage(tile)?.width(700).height(500).fit("crop").quality(85).url();
          if (!src) return null;

          return (
            <button
              key={tile.asset?._ref ?? index}
              type="button"
              onClick={() => setLightboxIndex(index)}
              aria-label={`Expand image ${index + 1}`}
              className={`absolute inset-4 cursor-zoom-in overflow-hidden rounded-2xl border border-white/10 bg-gray-900 shadow-2xl hover:z-30 hover:!scale-110 ${TILE_TRANSITION} ${
                TILE_REST[index % TILE_REST.length]
              } ${TILE_HOVER[index % TILE_HOVER.length]}`}
              style={{ zIndex: index }}
            >
              <Image src={src} alt={tile.alt || project.title} fill className="object-cover" sizes="384px" />
            </button>
          );
        })}

        {iconUrl && (
          <div className="absolute -bottom-3 -right-3 z-40 h-14 w-14 overflow-hidden rounded-2xl border-2 border-gray-950 bg-gray-900 shadow-xl">
            <Image src={iconUrl} alt={`${project.title} icon`} fill className="object-cover" sizes="56px" />
          </div>
        )}
      </div>

      {/* Expanded image viewer — same pattern as the reading-page image carousel */}
      {lightboxIndex !== null && tiles[lightboxIndex] && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          onClick={closeLightbox}
        >
          <button
            type="button"
            onClick={closeLightbox}
            aria-label="Close"
            className="absolute right-5 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg text-white transition-all duration-200 hover:scale-110 hover:bg-white/20"
          >
            ✕
          </button>

          {tiles.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  lightboxPrev();
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl text-white transition-colors hover:bg-white/20"
              >
                ‹
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  lightboxNext();
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-2xl text-white transition-colors hover:bg-white/20"
              >
                ›
              </button>
            </>
          )}

          <div
            className="relative h-full max-h-[85vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            {!lightboxLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-cyan-400" />
              </div>
            )}
            {lightboxUrl && (
              <Image
                key={lightboxIndex}
                src={lightboxUrl}
                alt={tiles[lightboxIndex]?.alt || project.title}
                fill
                className={`object-contain transition-opacity duration-300 ${
                  lightboxLoaded ? "opacity-100" : "opacity-0"
                }`}
                sizes="100vw"
                onLoad={() => setLightboxLoaded(true)}
              />
            )}
          </div>

          {tiles.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-xs text-gray-300">
              {lightboxIndex + 1} / {tiles.length}
            </div>
          )}
        </div>
      )}
    </>
  );
}

/**
 * Section background: the hover GIF if the project has one, otherwise an
 * auto-advancing slideshow of the same cover/extra images shown in the tile
 * stack. Either way it's invisible at rest and only fades in on hover.
 * Purely presentational — hover is tracked by the section that owns this.
 */
function ShowcaseBackground({
  gifUrl,
  tiles,
  slideIndex,
}: {
  gifUrl: string | null;
  tiles: any[];
  slideIndex: number;
}) {
  if (gifUrl) {
    return (
      // eslint-disable-next-line @next/next/no-img-element -- next/image would re-encode the GIF and strip its animation
      <img
        src={gifUrl}
        alt=""
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 z-0 h-full w-full object-cover opacity-0 transition-opacity duration-500 group-hover/bg:opacity-100"
      />
    );
  }

  return (
    <div aria-hidden="true" className="pointer-events-none absolute inset-0 z-0">
      {tiles.map((tile: any, i: number) => {
        const src = urlForImage(tile)?.width(1600).quality(80).url();
        if (!src) return null;

        return (
          <Image
            key={tile.asset?._ref ?? i}
            src={src}
            alt=""
            fill
            sizes="100vw"
            className={`object-cover opacity-0 transition-opacity duration-500 ${
              i === slideIndex ? "group-hover/bg:opacity-100" : ""
            }`}
          />
        );
      })}
    </div>
  );
}

function ShowcaseSection({ project, bg, nextBg }: { project: any; bg: string; nextBg: string }) {
  const detailHref = `/projects/${project.slug}`;
  const eyebrow = formatEyebrow(project.date);
  // No width/height/crop params so Sanity serves the GIF unprocessed and it keeps animating.
  const gifUrl = project.hoverGif?.asset ? urlForImage(project.hoverGif)?.url() ?? null : null;
  const tiles = gifUrl ? [] : projectTiles(project);

  const [slideIndex, setSlideIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const startSlideshow = () => {
    if (tiles.length <= 1 || intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setSlideIndex((i) => (i + 1) % tiles.length);
    }, 1800);
  };

  const stopSlideshow = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
    setSlideIndex(0);
  };

  useEffect(() => stopSlideshow, []);

  return (
    <section
      className="group/bg relative overflow-hidden py-20 pb-32 sm:py-28 sm:pb-40"
      style={{ backgroundColor: bg }}
      onMouseEnter={startSlideshow}
      onMouseLeave={stopSlideshow}
    >
      <ShowcaseBackground gifUrl={gifUrl} tiles={tiles} slideIndex={slideIndex} />

      <div className="container relative z-10 mx-auto grid items-center gap-12 px-4 lg:grid-cols-2 lg:gap-16">
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5 }}
        >
          {eyebrow && (
            <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{eyebrow}</p>
          )}
          <h2 className="mt-3 text-3xl font-bold text-white sm:text-4xl">
            <Link href={detailHref} className="transition-colors hover:text-cyan-300">
              {project.title}
            </Link>
          </h2>
          {project.excerpt && (
            <p className="mt-4 text-base leading-relaxed text-gray-300 sm:text-lg">
              {truncateDescription(project.excerpt)}
            </p>
          )}

          <div className="mt-6 flex flex-wrap items-center gap-x-6 gap-y-3">
            <Link
              href={detailHref}
              className="inline-flex items-center gap-1.5 font-semibold text-cyan-300 transition-colors hover:text-cyan-200"
            >
              Read more
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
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
            </Link>

            {project.externalLinkUrl && (
              <a
                href={project.externalLinkUrl}
                target="_blank"
                rel="noreferrer noopener"
                className="inline-flex items-center gap-1.5 rounded-full border border-gray-600 px-4 py-2 text-sm font-semibold text-gray-200 transition-colors hover:border-cyan-400 hover:text-cyan-300"
              >
                {project.externalLinkLabel || "Visit"}
              </a>
            )}
          </div>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.5, delay: 0.1 }}
        >
          <ShowcaseStack project={project} />
        </motion.div>
      </div>

      <Wave color={nextBg} />
    </section>
  );
}

export default function ProjectsShowcase({ projects }: { projects: any[] }) {
  if (!projects.length) {
    return (
      <div className="container mx-auto px-4 py-16 text-center text-gray-400">
        No projects available yet — check back soon.
      </div>
    );
  }

  return (
    <>
      {projects.map((project, index) => (
        <ShowcaseSection
          key={project._id}
          project={project}
          bg={PALETTE[index % PALETTE.length]}
          nextBg={projects[index + 1] ? PALETTE[(index + 1) % PALETTE.length] : FOOTER_BG}
        />
      ))}
    </>
  );
}

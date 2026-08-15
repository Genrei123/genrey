"use client";

import Image from "next/image";
import { motion, type Variants } from "framer-motion";
import { useInView } from "react-intersection-observer";
import { useEffect, useState, type Dispatch, type MouseEvent as ReactMouseEvent, type SetStateAction } from "react";
import { urlForImage } from "@/sanity/lib/utils";
import type { GithubActivity } from "@/app/lib/github";

export type SanityLink = {
  linkType?: "href" | "page" | "post" | "project";
  href?: string;
  page?: string | null;
  post?: string | null;
  project?: string | null;
  openInNewTab?: boolean;
};

export type AboutTimelineItem = {
  _key?: string;
  date: string;
  title: string;
  impact?: string;
  outcomes?: string[];
  image?: {
    src?: string;
    asset?: {
      _ref?: string;
    };
    alt?: string;
  };
  link?: SanityLink | null;
};

export type AboutContent = {
  eyebrow?: string;
  heading?: string;
  description?: string;
  primaryAction?: {
    label?: string;
    link?: SanityLink | null;
  } | null;
  secondaryAction?: {
    label?: string;
    link?: SanityLink | null;
  } | null;
  socialLinks?: Array<{
    label?: string;
    link?: SanityLink | null;
  }>;
  contactCta?: {
    eyebrow?: string;
    heading?: string;
    text?: string;
    primaryButtonText?: string;
    primaryLink?: SanityLink | null;
    secondaryButtonText?: string;
    secondaryLink?: SanityLink | null;
  } | null;
  timelineTitle?: string;
  timelineItems?: AboutTimelineItem[];
};


interface AboutProps {
  id: string;
  setActiveSection?: Dispatch<SetStateAction<string>>;
  data?: AboutContent | null;
  githubActivity?: GithubActivity | null;
}

const containerVariants: Variants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.14,
      delayChildren: 0.12,
    },
  },
};

const itemVariants: Variants = {
  hidden: { opacity: 0, y: 20 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.45, ease: "easeOut" },
  },
};

const timelineItemVariants: Variants = {
  hidden: { opacity: 0, y: 24, scale: 0.98 },
  visible: {
    opacity: 1,
    y: 0,
    scale: 1,
    transition: { duration: 0.4, ease: "easeOut" },
  },
};

const fallbackAboutContent: AboutContent = {
  eyebrow: "Full-Stack Developer • Team Lead • Mentor",
  heading: "Building reliable software that solves real-world problems.",
  description:
    "I'm Genrey, a full-stack developer focused on practical products—from clinic management systems to AI-assisted platforms. I enjoy turning complex requirements into clean, maintainable solutions and helping teams ship with confidence.",
  primaryAction: {
    label: "Let's Have a Talk",
    link: {
      linkType: "href",
      href: "mailto:genreycristobal03@gmail.com",
    },
  },
  secondaryAction: {
    label: "View Resume",
    link: {
      linkType: "href",
      href: "/resume.pdf",
    },
  },
  socialLinks: [
    {
      label: "LinkedIn",
      link: {
        linkType: "href",
        href: "https://www.linkedin.com/in/genrey-cristobal-9b0056267/",
        openInNewTab: true,
      },
    },
    {
      label: "GitHub",
      link: {
        linkType: "href",
        href: "https://github.com/Genrei123",
        openInNewTab: true,
      },
    },
  ],
  timelineTitle: "Projects / Achievements",
  timelineItems: [
    {
      date: "Mar 2026",
      title: "ResCon 2026 Speaker",
      impact:
        "Presented practical software engineering workflows and mentored student developers during community sessions.",
      outcomes: ["Delivered live technical walkthroughs", "Guided peer projects and developer Q&A"],
      image: {
        src: "/logo.jpg",
        alt: "ResCon community session photo",
      },
    },
    {
      date: "Jan 2026",
      title: "Student Tech Leadership Programs",
      impact: "Organized and facilitated programs focused on project-based learning, collaboration, and delivery quality.",
      outcomes: ["Expanded student participation in technical events", "Strengthened mentorship pipeline for juniors"],
      image: {
        src: "/icon.png",
        alt: "Student leadership and workshop photo",
      },
    },
    {
      date: "Sep 2025",
      title: "Clinic Management System Delivery",
      impact: "Co-led development of a clinic workflow platform for operational efficiency and maintainable architecture.",
      outcomes: ["Built core modules for appointments and records", "Applied full-stack practices for long-term reliability"],
      image: {
        src: "/logo.jpg",
        alt: "Clinic management project photo",
      },
    },
    {
      date: "Jun 2025",
      title: "IoT Drowsiness Detection Prototype",
      impact: "Built an end-to-end safety prototype integrating real-time signals, software logic, and hardware interaction.",
      outcomes: ["Implemented real-time detection pipeline", "Validated prototype in classroom and demo settings"],
      image: {
        src: "/icon.png",
        alt: "IoT prototype demo photo",
      },
    },
    {
      date: "Apr 2025",
      title: "Blockchain Compliance Verification Project",
      impact: "Developed a compliance-focused system design with auditability and transparent record validation.",
      outcomes: ["Modeled verifiable transaction workflows", "Presented architecture and implementation approach"],
      image: {
        src: "/logo.jpg",
        alt: "Blockchain compliance project photo",
      },
    },
    {
      date: "2024–Present",
      title: "Full-Stack Engineering Across Stacks",
      impact: "Continuously shipping practical products using React, Node.js, Spring Boot, and PostgreSQL in team environments.",
      outcomes: ["Maintained delivery momentum across projects", "Balanced feature velocity with code quality"],
      image: {
        src: "/icon.png",
        alt: "Full-stack engineering workspace photo",
      },
    },
  ],
};

function resolveLinkHref(link?: SanityLink | null): string | null {
  if (!link) return null;

  switch (link.linkType) {
    case "page":
      return link.page ? `/${link.page}` : null;
    case "post":
      return link.post ? `/posts/${link.post}` : null;
    case "project":
      return link.project ? `/${link.project}` : null;
    case "href":
      return link.href || null;
    default:
      return null;
  }
}

function shouldOpenInNewTab(link?: SanityLink | null): boolean {
  return link?.linkType === "href" ? Boolean(link.openInNewTab) : false;
}

/** Picks a recognizable brand glyph for a social link based on its label, falling back to a generic external-link arrow. */
function SocialIcon({ label, className = "h-4 w-4" }: { label: string; className?: string }) {
  const key = label.toLowerCase();

  if (key.includes("linkedin")) {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.049c.476-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zM7.119 20.452H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
      </svg>
    );
  }

  if (key.includes("github")) {
    return (
      <svg viewBox="0 0 16 16" fill="currentColor" className={className} aria-hidden="true">
        <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8Z" />
      </svg>
    );
  }

  if (key.includes("twitter") || key.includes(" x") || key === "x") {
    return (
      <svg viewBox="0 0 24 24" fill="currentColor" className={className} aria-hidden="true">
        <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z" />
      </svg>
    );
  }

  if (key.includes("mail") || key.includes("email")) {
    return (
      <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
        <path strokeLinecap="round" strokeLinejoin="round" d="M3 8l7.89 5.26a2 2 0 002.22 0L21 8M5 19h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v10a2 2 0 002 2z" />
      </svg>
    );
  }

  return (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth={2} className={className} aria-hidden="true">
      <path strokeLinecap="round" strokeLinejoin="round" d="M14 5l7 7m0 0l-7 7m7-7H3" />
    </svg>
  );
}

// Deterministic pseudo-random level (0-4) so server and client render the same
// mock cells when there's no live data — a real Math.random() here would
// cause a hydration mismatch.
function mockContributionLevel(index: number): number {
  const hash = ((index + 1) * 2654435761) >>> 0;
  const bucket = hash % 10;
  if (bucket < 5) return 0;
  if (bucket < 7) return 1;
  if (bucket < 9) return 2;
  return bucket < 10 ? 3 : 4;
}

const GITHUB_LEVEL_COLORS = ["bg-gray-800", "bg-emerald-900", "bg-emerald-700", "bg-emerald-500", "bg-emerald-400"];
const GITHUB_MOCK_WEEKS = 52;
const GITHUB_MOCK_DAYS = 7;
// A hand-placed "recent streak" in the last two weeks so the mock tells a story.
const GITHUB_MOCK_RECENT_STREAK = [2, 3, 1, 4, 2, 0, 3, 4, 3, 2, 4, 3, 1, 4];

type GithubCell = { level: number; date?: string; count?: number };

function buildMockWeeks(): GithubCell[][] {
  const totalCells = GITHUB_MOCK_WEEKS * GITHUB_MOCK_DAYS;
  const streakStart = totalCells - GITHUB_MOCK_RECENT_STREAK.length;
  const flat = Array.from({ length: totalCells }, (_, i) =>
    i >= streakStart ? GITHUB_MOCK_RECENT_STREAK[i - streakStart] : mockContributionLevel(i),
  );

  const weeks: GithubCell[][] = [];
  for (let w = 0; w < GITHUB_MOCK_WEEKS; w++) {
    weeks.push(flat.slice(w * GITHUB_MOCK_DAYS, w * GITHUB_MOCK_DAYS + GITHUB_MOCK_DAYS).map((level) => ({ level })));
  }
  return weeks;
}

/**
 * Real GitHub contribution graph when `activity` is provided (fetched
 * server-side with a token); otherwise falls back to a deterministic mock
 * preview so the section still looks right with no token configured.
 */
function GitHubActivityCard({ activity, profileUrl }: { activity?: GithubActivity | null; profileUrl: string }) {
  const isLive = Boolean(activity);
  const weeks: GithubCell[][] = activity?.weeks ?? buildMockWeeks();
  const totalLabel = activity ? `${activity.totalContributions.toLocaleString()} contributions` : "842 contributions";
  const streakLabel = activity ? `${activity.currentStreak}-day streak` : "18-day streak";

  return (
    <a
      href={profileUrl}
      target="_blank"
      rel="noreferrer noopener"
      className="block rounded-xl border border-gray-700 bg-gray-800/40 p-5 transition-colors duration-200 hover:border-cyan-400/50"
    >
      <div className="flex flex-wrap items-center justify-between gap-2">
        <div className="flex items-center gap-2">
          <svg viewBox="0 0 16 16" fill="currentColor" className="h-4 w-4 text-gray-400" aria-hidden="true">
            <path d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8Z" />
          </svg>
          <span className="text-xs font-semibold uppercase tracking-wider text-gray-400">GitHub Activity</span>
        </div>
        {!isLive && <span className="text-[11px] text-gray-500">Mock preview — no GITHUB_TOKEN configured</span>}
      </div>

      <div className="mt-4 flex gap-[3px] overflow-x-auto pb-1">
        {weeks.map((week, weekIndex) => (
          <div key={weekIndex} className="grid grid-rows-7 gap-[3px]">
            {week.map((day, dayIndex) => (
              <span
                key={day.date ?? dayIndex}
                className={`h-[10px] w-[10px] rounded-sm ${GITHUB_LEVEL_COLORS[day.level]}`}
                title={day.date ? `${day.count ?? 0} contributions on ${day.date}` : undefined}
              />
            ))}
          </div>
        ))}
      </div>

      <div className="mt-4 flex flex-wrap items-center justify-between gap-3 text-xs text-gray-400">
        <div className="flex items-center gap-1.5">
          <span>Less</span>
          {GITHUB_LEVEL_COLORS.map((color) => (
            <span key={color} className={`h-[10px] w-[10px] rounded-sm ${color}`} />
          ))}
          <span>More</span>
        </div>
        <div className="flex gap-3 font-medium text-gray-300">
          <span>{totalLabel}</span>
          <span>·</span>
          <span>{streakLabel}</span>
        </div>
      </div>
    </a>
  );
}

function resolveTimelineImageSrc(item: AboutTimelineItem): string {
  const source = item.image;
  if (source?.src) return source.src;

  const cmsImageUrl = source
    ? urlForImage(source)?.ignoreImageParams().width(1200).fit("max").auto("format").url()
    : undefined;

  return cmsImageUrl || "/logo.jpg";
}

const ResumeViewer = ({ onClose }: { onClose: () => void }) => {
  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-80 px-4">
      <div className="relative h-[90vh] w-full max-w-4xl overflow-hidden rounded-lg bg-gray-900 pt-16">
        <button
          onClick={onClose}
          className="absolute right-4 top-4 z-10 text-white transition-colors hover:text-cyan-400"
          aria-label="Close resume viewer"
        >
          <svg
            xmlns="http://www.w3.org/2000/svg"
            className="h-8 w-8"
            fill="none"
            viewBox="0 0 24 24"
            stroke="currentColor"
          >
            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M6 18L18 6M6 6l12 12" />
          </svg>
        </button>
        <iframe src="/resume.pdf" className="h-full w-full" frameBorder="0" title="Resume">
          <p>
            Your browser does not support PDFs. <a href="/resume.pdf">Download the resume</a> instead.
          </p>
        </iframe>
      </div>
    </div>
  );
};

const About = ({ id, data, githubActivity }: AboutProps) => {
  const { ref, inView } = useInView({
    triggerOnce: true,
    threshold: 0.2,
  });
  const [showResume, setShowResume] = useState(false);
  const [hoveredTimelineIndex, setHoveredTimelineIndex] = useState<number | null>(null);
  const [previewPosition, setPreviewPosition] = useState({ x: 0, y: 0 });
  const [expandedTimelineImage, setExpandedTimelineImage] = useState<AboutTimelineItem | null>(null);

  const content = data ?? fallbackAboutContent;
  const timelineItems = content.timelineItems?.length ? content.timelineItems : fallbackAboutContent.timelineItems || [];
  const githubProfileUrl =
    resolveLinkHref((content.socialLinks ?? fallbackAboutContent.socialLinks)?.find((link) => link?.label?.toLowerCase().includes("github"))?.link || null) ||
    "https://github.com/Genrei123";
  const hoveredTimelineItem =
    hoveredTimelineIndex !== null && timelineItems[hoveredTimelineIndex]
      ? timelineItems[hoveredTimelineIndex]
      : null;

  const updatePreviewPosition = (event: ReactMouseEvent<HTMLElement>) => {
    const offset = 18;
    setPreviewPosition({
      x: event.clientX + offset,
      y: event.clientY + offset,
    });
  };

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setShowResume(false);
        setExpandedTimelineImage(null);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, []);

  return (
    <>
      {showResume && <ResumeViewer onClose={() => setShowResume(false)} />}
      {expandedTimelineImage && (
        <div
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/85 p-4"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded timeline image"
          onClick={() => setExpandedTimelineImage(null)}
        >
          <div
            className="relative h-[88vh] w-full max-w-6xl overflow-hidden rounded-xl border border-gray-700 bg-black"
            onClick={(event) => event.stopPropagation()}
          >
            <Image
              src={resolveTimelineImageSrc(expandedTimelineImage)}
              alt={expandedTimelineImage.image?.alt || expandedTimelineImage.title || "Timeline image"}
              fill
              className="object-contain"
              sizes="100vw"
              priority
            />
          </div>
          <button
            type="button"
            onClick={() => setExpandedTimelineImage(null)}
            className="absolute right-5 top-5 rounded-md border border-gray-500 px-3 py-2 text-sm font-medium text-white hover:bg-gray-800"
            aria-label="Close expanded image"
          >
            Close
          </button>
        </div>
      )}

      <motion.section
        id={id}
        ref={ref}
        className="relative flex items-center overflow-hidden py-20 sm:py-28"
        initial="hidden"
        animate={inView ? "visible" : "hidden"}
      >
        {hoveredTimelineItem && (
          <motion.div
            initial={{ opacity: 0, scale: 0.97 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0, scale: 0.97 }}
            transition={{ duration: 0.15, ease: "easeOut" }}
            className="pointer-events-none fixed z-[60] hidden w-72 overflow-hidden rounded-lg border border-cyan-400/40 bg-gray-900/95 shadow-2xl lg:block"
            style={{ left: previewPosition.x, top: previewPosition.y }}
            aria-hidden="true"
          >
            <div className="relative aspect-[16/10] w-full bg-gray-800/70">
              <Image
                src={resolveTimelineImageSrc(hoveredTimelineItem)}
                alt={hoveredTimelineItem.image?.alt || hoveredTimelineItem.title || "Timeline preview"}
                fill
                className="object-cover"
                sizes="288px"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-gray-950/80 via-transparent to-transparent" />
            </div>
            <div className="p-3">
              <p className="text-[11px] font-semibold uppercase tracking-wider text-cyan-300">{hoveredTimelineItem.date}</p>
              <p className="mt-1 line-clamp-2 text-sm font-semibold text-white">{hoveredTimelineItem.title}</p>
              <p className="mt-1 text-xs text-gray-300">
                {resolveLinkHref(hoveredTimelineItem.link || null) ? "Click to open link" : "Preview only"}
              </p>
            </div>
          </motion.div>
        )}

        <div className="container relative z-10 mx-auto px-4">
          <motion.div className="w-full" variants={containerVariants}>
            <div className="mt-6 grid items-start gap-10 lg:grid-cols-[minmax(0,1fr)_380px]">
              <div>
                <motion.h1
                  variants={itemVariants}
                  data-text={content.heading || fallbackAboutContent.heading}
                  className="glitch-text max-w-4xl text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl"
                >
                  {content.heading || fallbackAboutContent.heading}
                </motion.h1>

                <motion.p variants={itemVariants} className="mt-6 max-w-3xl text-lg leading-8 text-gray-300 sm:text-xl">
                  {content.description || fallbackAboutContent.description}
                </motion.p>

                <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-4">
                  {(() => {
                    const primaryHref = resolveLinkHref(content.primaryAction?.link || fallbackAboutContent.primaryAction?.link || null);
                    const primaryNewTab = shouldOpenInNewTab(content.primaryAction?.link || fallbackAboutContent.primaryAction?.link || null);

                    return primaryHref ? (
                      <motion.a
                        className="rounded-md bg-cyan-500 px-6 py-3 font-semibold text-gray-900 shadow-lg transition-colors duration-300 hover:bg-cyan-400"
                        href={primaryHref}
                        target={primaryNewTab ? "_blank" : undefined}
                        rel={primaryNewTab ? "noreferrer noopener" : undefined}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {content.primaryAction?.label || fallbackAboutContent.primaryAction?.label}
                      </motion.a>
                    ) : null;
                  })()}

                  {(() => {
                    const secondaryHref = resolveLinkHref(content.secondaryAction?.link || fallbackAboutContent.secondaryAction?.link || null);
                    const secondaryNewTab = shouldOpenInNewTab(content.secondaryAction?.link || fallbackAboutContent.secondaryAction?.link || null);

                    return secondaryHref ? (
                      <motion.a
                        className="rounded-md border border-cyan-400/50 bg-cyan-400/10 px-6 py-3 font-semibold text-cyan-300 transition-colors duration-300 hover:bg-cyan-400/20"
                        href={secondaryHref}
                        target={secondaryNewTab ? "_blank" : undefined}
                        rel={secondaryNewTab ? "noreferrer noopener" : undefined}
                        whileHover={{ scale: 1.05 }}
                        whileTap={{ scale: 0.95 }}
                      >
                        {content.secondaryAction?.label || fallbackAboutContent.secondaryAction?.label}
                      </motion.a>
                    ) : null;
                  })()}

                  <motion.a
                    href="/projects"
                    className="rounded-md border border-gray-600 px-6 py-3 font-semibold text-gray-200 transition-colors duration-300 hover:border-cyan-400 hover:text-cyan-300"
                    whileHover={{ scale: 1.05 }}
                    whileTap={{ scale: 0.95 }}
                  >
                    View Projects
                  </motion.a>
                </motion.div>

                <motion.div variants={itemVariants} className="mt-8 flex flex-wrap items-center gap-3">
                  {(content.socialLinks?.length ? content.socialLinks : fallbackAboutContent.socialLinks || []).map((link) => {
                    const href = resolveLinkHref(link.link || null);
                    const openNewTab = shouldOpenInNewTab(link.link || null);

                    if (!href) return null;

                    return (
                      <motion.a
                        key={link.label}
                        className="inline-flex items-center gap-2 rounded-full border border-gray-700 bg-gray-800/60 px-4 py-2 text-sm font-medium text-gray-200 transition-colors duration-200 hover:border-cyan-400/60 hover:bg-cyan-400/10 hover:text-cyan-300"
                        href={href}
                        target={openNewTab ? "_blank" : undefined}
                        rel={openNewTab ? "noreferrer noopener" : undefined}
                        whileHover={{ scale: 1.08 }}
                        whileTap={{ scale: 0.92 }}
                      >
                        <SocialIcon label={link.label || ""} className="h-4 w-4" />
                        {link.label}
                      </motion.a>
                    );
                  })}
                </motion.div>

                <motion.div variants={itemVariants} className="mt-8">
                  <GitHubActivityCard activity={githubActivity} profileUrl={githubProfileUrl} />
                </motion.div>
              </div>

              <motion.aside variants={itemVariants} className="h-full rounded-xl px-4 pb-4 lg:px-5 lg:pb-5">
                <p className="mb-3 text-xs font-semibold uppercase tracking-wider text-cyan-300">
                  {content.timelineTitle || fallbackAboutContent.timelineTitle}
                </p>

                <div className="grid gap-4 lg:items-start">
                  <div className="timeline-scrollbar-hide h-[560px] overflow-y-auto pr-1 scroll-smooth lg:h-[720px]" aria-label="Vertical scrollable impact timeline">
                    <div className="relative pl-6">
                      <div className="absolute left-2 top-0 h-full w-px bg-cyan-300/30" aria-hidden="true" />
                      <div className="space-y-4 snap-y snap-mandatory">
                        {timelineItems.map((item, index) => {
                          const href = resolveLinkHref(item.link || null);
                          const openNewTab = shouldOpenInNewTab(item.link || null);

                          const card = (
                            <>
                              <span className="absolute -left-[22px] top-5 h-3 w-3 rounded-full border-2 border-cyan-300 bg-[#0a192f] shadow-[0_0_0_6px_rgba(34,211,238,0.08)]" aria-hidden="true" />
                              <p className="text-xs font-semibold uppercase tracking-wider text-cyan-300">{item.date}</p>
                              <h3 className="mt-1 text-base font-bold text-white">{item.title}</h3>
                              <p className="mt-2 text-sm leading-6 text-gray-300">{item.impact}</p>
                              <ul className="mt-3 space-y-1.5 text-sm text-gray-300">
                                {item.outcomes?.map((outcome) => (
                                  <li key={outcome} className="flex items-start gap-2">
                                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-cyan-300" aria-hidden="true" />
                                    <span>{outcome}</span>
                                  </li>
                                ))}
                              </ul>
                            </>
                          );

                          const sharedProps = {
                            variants: timelineItemVariants,
                            initial: "hidden" as const,
                            whileInView: "visible" as const,
                            viewport: { once: false, amount: 0.35 },
                            className:
                              "relative block snap-start rounded-lg border border-gray-700 bg-gray-800/70 p-4 no-underline outline-none transition-all duration-300 hover:-translate-y-0.5 hover:scale-[1.01] hover:border-cyan-400/60 focus:border-cyan-400/60 cursor-pointer",
                            onHoverStart: () => setHoveredTimelineIndex(index),
                            onHoverEnd: () => setHoveredTimelineIndex((current) => (current === index ? null : current)),
                            onFocus: () => setHoveredTimelineIndex(index),
                            onBlur: () => setHoveredTimelineIndex((current) => (current === index ? null : current)),
                            onMouseMove: updatePreviewPosition,
                          } as const;

                          if (href) {
                            return (
                              <motion.a
                                key={`${item.date}-${item.title}`}
                                href={href}
                                target={openNewTab ? "_blank" : undefined}
                                rel={openNewTab ? "noreferrer noopener" : undefined}
                                aria-label={`${item.title} (${item.date})`}
                                {...sharedProps}
                              >
                                {card}
                              </motion.a>
                            );
                          }

                          return (
                            <motion.article
                              key={`${item.date}-${item.title}`}
                              onClick={() => setExpandedTimelineImage(item)}
                              {...sharedProps}
                            >
                              {card}
                            </motion.article>
                          );
                        })}
                      </div>
                    </div>
                  </div>
                </div>
              </motion.aside>
            </div>
          </motion.div>
        </div>
      </motion.section>

      <style>{`
        .timeline-scrollbar-hide {
          scrollbar-width: none;
          -ms-overflow-style: none;
        }
        .timeline-scrollbar-hide::-webkit-scrollbar {
          display: none;
        }

        .glitch-text {
          position: relative;
          display: inline-block;
        }
        .glitch-text::before,
        .glitch-text::after {
          content: attr(data-text);
          position: absolute;
          inset: 0;
          opacity: 0;
          background: inherit;
        }
        .glitch-text:hover {
          animation: glitch-skew 0.6s steps(2, end) infinite;
        }
        .glitch-text:hover::before {
          opacity: 0.8;
          color: #18e2e2;
          clip-path: polygon(0 2%, 100% 2%, 100% 40%, 0 40%);
          animation: glitch-anim-1 0.5s steps(2, end) infinite;
        }
        .glitch-text:hover::after {
          opacity: 0.8;
          color: #ef4434;
          clip-path: polygon(0 60%, 100% 60%, 100% 98%, 0 98%);
          animation: glitch-anim-2 0.45s steps(2, end) infinite;
        }
        @keyframes glitch-anim-1 {
          0% { transform: translate(0, 0); }
          20% { transform: translate(-3px, 1px); }
          40% { transform: translate(3px, -1px); }
          60% { transform: translate(-2px, 2px); }
          80% { transform: translate(2px, -2px); }
          100% { transform: translate(0, 0); }
        }
        @keyframes glitch-anim-2 {
          0% { transform: translate(0, 0); }
          20% { transform: translate(3px, -1px); }
          40% { transform: translate(-3px, 1px); }
          60% { transform: translate(2px, -2px); }
          80% { transform: translate(-2px, 2px); }
          100% { transform: translate(0, 0); }
        }
        @keyframes glitch-skew {
          0%, 100% { transform: skew(0deg); }
          50% { transform: skew(0.5deg); }
        }
      `}</style>
    </>
  );
};

export default About;

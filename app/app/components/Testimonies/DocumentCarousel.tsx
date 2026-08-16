"use client";

import Image from "next/image";
import { urlForImage } from "@/sanity/lib/utils";
import { useEffect, useMemo, useState } from "react";

type TestimonyImage = {
  _type?: string;
  asset?: {
    _ref?: string;
  } | null;
  alt?: string | null;
};

type TestimonyIcon = {
  _type?: string;
  asset?: {
    _ref?: string;
  } | null;
  alt?: string | null;
};

export type TestimonyItem = {
  _key?: string;
  title: string;
  subtitle?: string | null;
  subtitleIcon?: TestimonyIcon | null;
  description?: string | null;
  images?: TestimonyImage[] | null;
};

export type TestimoniesContent = {
  sectionTitle?: string | null;
  items?: TestimonyItem[] | null;
};

type DocumentItem = {
  title: string;
  subtitle?: string;
  subtitleIcon?: {
    src: string;
    alt: string;
  };
  description?: string;
  images: Array<{
    src: string;
    alt: string;
  }>;
};

const fallbackDocuments: DocumentItem[] = [
  {
    title: "Bureau of Animal Industry",
    subtitle: "Recommendation Letter",
    description:
      "A formal recommendation letter that can be used to highlight credibility, leadership, and professional character. This slot is ready for your actual BAI document image and copy.",
    images: [
      {
        src: "/logo.jpg",
        alt: "Recommendation letter preview",
      },
      {
        src: "/icon.png",
        alt: "Recommendation letter page 2 preview",
      },
    ],
  },
  {
    title: "Certification / Testimony",
    subtitle: "Supporting Document",
    description:
      "A second document slot for future certifications, testimonies, and supporting letters. You can extend this list with more items as your portfolio grows.",
    images: [
      {
        src: "/icon.png",
        alt: "Supporting document preview",
      },
      {
        src: "/logo.jpg",
        alt: "Supporting document page 2 preview",
      },
    ],
  },
  {
    title: "Reference Material",
    subtitle: "Future Upload",
    description:
      "A placeholder for future government, school, or work-related documents. The component is structured so you can add more cards without changing the UI.",
    images: [
      {
        src: "/logo.jpg",
        alt: "Reference document preview",
      },
    ],
  },
];

function ChevronLeftIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
    </svg>
  );
}

function ChevronRightIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
    </svg>
  );
}

function ExpandIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path
        strokeLinecap="round"
        strokeLinejoin="round"
        d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4"
      />
    </svg>
  );
}

function CloseIcon({ className = "h-5 w-5" }: { className?: string }) {
  return (
    <svg className={className} fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
      <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
    </svg>
  );
}

export function DocumentCarousel({ data }: { data?: TestimoniesContent | null }) {
  const items = useMemo(() => {
    const mapped =
      data?.items
        ?.map<DocumentItem | null>((item) => {
          if (!item?.title) return null;

          const cmsImages =
            item.images
              ?.map((image, imageIndex) => {
                const src = urlForImage(image)
                  ?.ignoreImageParams()
                  .width(2400)
                  .fit("max")
                  .auto("format")
                  .url();
                if (!src) return null;

                return {
                  src,
                  alt: image.alt || `${item.title} image ${imageIndex + 1}`,
                };
              })
              .filter((image): image is { src: string; alt: string } => Boolean(image)) || [];

          const subtitleIconSrc = item.subtitleIcon
            ? urlForImage(item.subtitleIcon)
                ?.ignoreImageParams()
                .width(64)
                .height(64)
                .fit("max")
                .auto("format")
                .url()
            : undefined;

          return {
            title: item.title,
            subtitle: item.subtitle ?? undefined,
            subtitleIcon: subtitleIconSrc
              ? {
                  src: subtitleIconSrc,
                  alt: item.subtitleIcon?.alt || `${item.title} subtitle icon`,
                }
              : undefined,
            description: item.description ?? undefined,
            images: cmsImages.length > 0 ? cmsImages : [{ src: "/logo.jpg", alt: `${item.title} preview` }],
          };
        })
        .filter((item): item is DocumentItem => item !== null) || [];

    return mapped.length > 0 ? mapped : fallbackDocuments;
  }, [data]);

  const [activeIndex, setActiveIndex] = useState(0);
  const [imageIndex, setImageIndex] = useState(0);
  const [isExpanded, setIsExpanded] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [expandedLoaded, setExpandedLoaded] = useState(false);
  const [direction, setDirection] = useState<"left" | "right">("right");
  const [switching, setSwitching] = useState(false);

  const active = items[activeIndex] ?? items[0] ?? fallbackDocuments[0];
  const activeImages = active?.images?.length
    ? active.images
    : [{ src: "/logo.jpg", alt: "Document preview" }];
  const activeImage = activeImages[imageIndex] || activeImages[0];

  const changeDocument = (nextIndex: number, dir: "left" | "right") => {
    if (switching || items.length < 2) return;
    setDirection(dir);
    setSwitching(true);
    setTimeout(() => {
      setActiveIndex(((nextIndex % items.length) + items.length) % items.length);
      setSwitching(false);
    }, 260);
  };

  const goNext = () => changeDocument(activeIndex + 1, "right");
  const goPrev = () => changeDocument(activeIndex - 1, "left");

  const goNextImage = () => setImageIndex((prev) => (prev + 1) % activeImages.length);
  const goPrevImage = () => setImageIndex((prev) => (prev - 1 + activeImages.length) % activeImages.length);

  useEffect(() => {
    setImageIndex(0);
    setImageLoaded(false);
  }, [activeIndex]);

  useEffect(() => {
    setImageLoaded(false);
  }, [imageIndex]);

  useEffect(() => {
    setExpandedLoaded(false);
  }, [isExpanded, activeIndex, imageIndex]);

  useEffect(() => {
    setActiveIndex((currentIndex) =>
      items.length === 0 ? 0 : Math.min(currentIndex, items.length - 1),
    );
  }, [items.length]);

  useEffect(() => {
    setImageIndex((currentIndex) =>
      activeImages.length === 0 ? 0 : Math.min(currentIndex, activeImages.length - 1),
    );
  }, [activeImages.length]);

  useEffect(() => {
    if (!isExpanded) return;
    document.body.style.overflow = "hidden";
    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") setIsExpanded(false);
      if (event.key === "ArrowLeft") goPrevImage();
      if (event.key === "ArrowRight") goNextImage();
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", handleKeyDown);
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [isExpanded, activeImages.length]);

  const slideClass = switching
    ? direction === "right"
      ? "animate-slide-out-left"
      : "animate-slide-out-right"
    : "animate-slide-in";

  return (
    <section className="w-full">
      <div className="relative overflow-hidden rounded-2xl border border-white/10 bg-white/[0.03] shadow-xl shadow-black/20 backdrop-blur-sm">
        {/* Ambient accent glow */}
        <div className="pointer-events-none absolute -right-24 -top-24 h-64 w-64 rounded-full bg-cyan-500/10 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-24 -left-24 h-64 w-64 rounded-full bg-cyan-500/5 blur-3xl" />

        <div className="relative grid lg:grid-cols-2">
          {/* Text pane */}
          <div className="flex flex-col justify-between gap-6 p-6 sm:p-8 lg:p-10">
            <div key={`text-${activeIndex}`} className={slideClass}>
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-xs text-gray-500">
                  {activeIndex + 1} / {items.length}
                </span>
              </div>

              {active.subtitle && (
                <div className="mt-5 inline-flex items-center gap-2 rounded-full border border-gray-700 bg-gray-900/60 px-3 py-1.5">
                  {active.subtitleIcon && (
                    <Image
                      src={active.subtitleIcon.src}
                      alt={active.subtitleIcon.alt}
                      width={20}
                      height={20}
                      className="h-5 w-5 rounded-full object-contain"
                    />
                  )}
                  <span className="text-xs font-medium text-gray-300">{active.subtitle}</span>
                </div>
              )}

              <h3 className="mt-3 text-2xl font-bold leading-snug text-white sm:text-3xl">
                {active.title}
              </h3>
              <p className="mt-4 text-sm leading-relaxed text-gray-300 sm:text-base">
                {active.description}
              </p>
            </div>

            {/* Document navigation */}
            <div className="flex items-center justify-between gap-4 border-t border-white/10 pt-6">
              <div className="flex gap-1.5">
                {items.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => changeDocument(i, i > activeIndex ? "right" : "left")}
                    aria-label={`Go to document ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === activeIndex ? "w-6 bg-cyan-400" : "w-1.5 bg-gray-600 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>

              {items.length > 1 && (
                <div className="flex items-center gap-2">
                  <button
                    type="button"
                    onClick={goPrev}
                    aria-label="Previous document"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNext}
                    aria-label="Next document"
                    className="flex h-9 w-9 items-center justify-center rounded-full border border-gray-700 text-gray-300 transition-colors duration-200 hover:border-cyan-400 hover:text-cyan-400"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                </div>
              )}
            </div>
          </div>

          {/* Image pane */}
          <div className="flex flex-col gap-4 border-t border-white/10 p-6 sm:p-8 lg:border-l lg:border-t-0 lg:p-10">
            <div className="group relative h-[22rem] min-h-[22rem] w-full overflow-hidden rounded-xl border border-gray-700 bg-gray-950 sm:h-[26rem] lg:h-full">
              {/* Loading skeleton */}
              {!imageLoaded && (
                <div className="absolute inset-0 z-10 flex items-center justify-center">
                  <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800" />
                  <div className="relative h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-cyan-400" />
                </div>
              )}

              <button
                type="button"
                onClick={() => setIsExpanded(true)}
                aria-label="Expand document image"
                className="absolute inset-0 cursor-zoom-in"
              >
                <Image
                  key={`${activeIndex}-${imageIndex}`}
                  src={activeImage.src}
                  alt={activeImage.alt}
                  fill
                  className={`object-contain transition-opacity duration-300 ${
                    imageLoaded ? "opacity-100" : "opacity-0"
                  }`}
                  sizes="(max-width: 1024px) 100vw, 50vw"
                  priority={activeIndex === 0 && imageIndex === 0}
                  onLoad={() => setImageLoaded(true)}
                />

                {/* Expand affordance */}
                <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 hover:bg-black/20 hover:opacity-100">
                  <div className="rounded-full border border-white/30 bg-black/50 p-2.5 backdrop-blur-sm">
                    <ExpandIcon className="h-5 w-5 text-white" />
                  </div>
                </div>
              </button>

              {activeImages.length > 1 && (
                <>
                  <button
                    type="button"
                    onClick={goPrevImage}
                    aria-label="Previous image"
                    className="absolute left-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-600 bg-black/50 text-white opacity-0 transition-opacity duration-200 hover:border-cyan-500 hover:bg-cyan-900/70 group-hover:opacity-100"
                  >
                    <ChevronLeftIcon className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={goNextImage}
                    aria-label="Next image"
                    className="absolute right-3 top-1/2 z-10 flex h-9 w-9 -translate-y-1/2 items-center justify-center rounded-full border border-gray-600 bg-black/50 text-white opacity-0 transition-opacity duration-200 hover:border-cyan-500 hover:bg-cyan-900/70 group-hover:opacity-100"
                  >
                    <ChevronRightIcon className="h-4 w-4" />
                  </button>
                  <div className="absolute top-3 right-3 z-10 rounded-full border border-gray-600 bg-black/60 px-2.5 py-1 font-mono text-xs tracking-wider text-gray-300">
                    {imageIndex + 1} / {activeImages.length}
                  </div>
                </>
              )}
            </div>

            {activeImages.length > 1 && (
              <div className="flex justify-center gap-1.5">
                {activeImages.map((_, i) => (
                  <button
                    key={i}
                    type="button"
                    onClick={() => setImageIndex(i)}
                    aria-label={`Go to image ${i + 1}`}
                    className={`h-1.5 rounded-full transition-all duration-300 ${
                      i === imageIndex ? "w-6 bg-cyan-400" : "w-1.5 bg-gray-600 hover:bg-gray-400"
                    }`}
                  />
                ))}
              </div>
            )}
          </div>
        </div>
      </div>

      {/* Expanded image lightbox */}
      {isExpanded && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 p-4 backdrop-blur-sm"
          role="dialog"
          aria-modal="true"
          aria-label="Expanded document image"
          onClick={() => setIsExpanded(false)}
        >
          <button
            type="button"
            onClick={() => setIsExpanded(false)}
            aria-label="Close"
            className="absolute right-5 top-4 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-all duration-200 hover:scale-110 hover:bg-white/20"
          >
            <CloseIcon />
          </button>

          {activeImages.length > 1 && (
            <>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goPrevImage();
                }}
                aria-label="Previous image"
                className="absolute left-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronLeftIcon />
              </button>
              <button
                type="button"
                onClick={(event) => {
                  event.stopPropagation();
                  goNextImage();
                }}
                aria-label="Next image"
                className="absolute right-4 top-1/2 z-10 flex h-11 w-11 -translate-y-1/2 items-center justify-center rounded-full border border-white/20 bg-white/10 text-white transition-colors hover:bg-white/20"
              >
                <ChevronRightIcon />
              </button>
            </>
          )}

          <div
            className="relative h-full max-h-[85vh] w-full max-w-6xl"
            onClick={(event) => event.stopPropagation()}
          >
            {!expandedLoaded && (
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-cyan-400" />
              </div>
            )}
            <Image
              key={`${activeIndex}-${imageIndex}-expanded`}
              src={activeImage.src}
              alt={activeImage.alt}
              fill
              className={`object-contain transition-opacity duration-300 ${
                expandedLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes="100vw"
              priority
              onLoad={() => setExpandedLoaded(true)}
            />
          </div>

          {activeImages.length > 1 && (
            <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-xs text-gray-300">
              {imageIndex + 1} / {activeImages.length}
            </div>
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes slideInRight {
          from { transform: translateX(24px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes slideOutLeft {
          from { transform: translateX(0);    opacity: 1; }
          to   { transform: translateX(-24px); opacity: 0; }
        }
        .animate-slide-in        { animation: slideInRight  0.3s ease forwards; }
        .animate-slide-out-left  { animation: slideOutLeft  0.26s ease forwards; }
        .animate-slide-out-right { animation: slideOutLeft  0.26s ease reverse forwards; }
      `}</style>
    </section>
  );
}

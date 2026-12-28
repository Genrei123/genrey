"use client";

import { useState, useCallback, useEffect, useRef } from "react";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/utils";

type CarouselImage = {
  _key?: string;
  alt?: string;
  asset?: {
    _ref: string;
    _type: string;
  };
};

type Props = {
  images: CarouselImage[];
  youtubeUrl?: string | null;
  /** "cover" renders as a full-bleed banner (Notion-style page cover) instead of a boxed slideshow. */
  variant?: "default" | "cover";
};

/** Converts any YouTube URL variant into an embed URL, or returns null. */
function toEmbedUrl(url: string): string | null {
  try {
    const u = new URL(url);
    let videoId: string | null = null;

    if (u.hostname === "youtu.be") {
      videoId = u.pathname.slice(1);
    } else if (u.hostname.includes("youtube.com")) {
      videoId = u.searchParams.get("v");
    }

    return videoId
      ? `https://www.youtube.com/embed/${videoId}?rel=0`
      : null;
  } catch {
    return null;
  }
}

const AUTOPLAY_DELAY = 5000;
const VIDEO_KEY = "__video__";

export default function ImageCarousel({ images, youtubeUrl, variant = "default" }: Props) {
  const isCover = variant === "cover";
  const embedUrl = youtubeUrl ? toEmbedUrl(youtubeUrl) : null;

  const total = images.length + (embedUrl ? 1 : 0);
  const videoIndex = embedUrl ? total - 1 : -1;

  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState<"left" | "right" | null>(null);
  const [animating, setAnimating] = useState(false);
  const [paused, setPaused] = useState(false);
  // progress bar: 0–100
  const [progress, setProgress] = useState(0);
  // which slide indices have finished loading their full-res image
  const [loadedIndices, setLoadedIndices] = useState<Set<number>>(new Set());
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  const markLoaded = useCallback((i: number) => {
    setLoadedIndices((prev) => (prev.has(i) ? prev : new Set(prev).add(i)));
  }, []);

  const progressRef = useRef<ReturnType<typeof setInterval> | null>(null);
  const autoplayRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  const go = useCallback(
    (next: number, dir: "left" | "right") => {
      if (animating) return;
      setDirection(dir);
      setAnimating(true);
      setProgress(0);
      setTimeout(() => {
        setCurrent(next);
        setAnimating(false);
        setDirection(null);
      }, 350);
    },
    [animating]
  );

  const prev = useCallback(() => {
    setPaused(false);
    go((current - 1 + total) % total, "left");
  }, [current, total, go]);

  const next = useCallback(() => {
    setPaused(false);
    go((current + 1) % total, "right");
  }, [current, total, go]);

  const isVideoSlide = current === videoIndex;

  // Autoplay + progress bar — paused on video slide or when user hovers
  useEffect(() => {
    if (total <= 1 || paused || isVideoSlide) {
      setProgress(0);
      if (progressRef.current) clearInterval(progressRef.current);
      if (autoplayRef.current) clearTimeout(autoplayRef.current);
      return;
    }

    setProgress(0);

    // Tick progress every 50ms → 100 ticks over 5000ms
    const tickMs = 50;
    progressRef.current = setInterval(() => {
      setProgress((p) => Math.min(p + (tickMs / AUTOPLAY_DELAY) * 100, 100));
    }, tickMs);

    // Advance slide after delay
    autoplayRef.current = setTimeout(() => {
      go((current + 1) % total, "right");
    }, AUTOPLAY_DELAY);

    return () => {
      if (progressRef.current) clearInterval(progressRef.current);
      if (autoplayRef.current) clearTimeout(autoplayRef.current);
    };
  }, [current, paused, isVideoSlide, total, go]);

  // Full-screen lightbox — operates over the photo list only (the video
  // slide already plays full-size inline, so it isn't expandable here).
  const lightboxTotal = images.length;
  const [lightboxLoaded, setLightboxLoaded] = useState(false);

  const closeLightbox = useCallback(() => setLightboxIndex(null), []);
  const lightboxPrev = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i - 1 + lightboxTotal) % lightboxTotal));
  }, [lightboxTotal]);
  const lightboxNext = useCallback(() => {
    setLightboxIndex((i) => (i === null ? null : (i + 1) % lightboxTotal));
  }, [lightboxTotal]);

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

  if (total === 0) return null;

  const lightboxUrl =
    lightboxIndex !== null
      ? urlForImage(images[lightboxIndex])?.width(2400).quality(90).url()
      : null;

  // Fixed width + quality so every slide is served consistently regardless of
  // the original upload's size or format — avoids a mix of huge/low-quality sources.
  const imageUrl = !isVideoSlide
    ? urlForImage(images[current])?.width(1600).quality(85).url()
    : null;

  return (
    <>
    <div
      className={isCover ? "relative w-full group" : "relative w-full max-w-4xl mx-auto my-10 group"}
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
    >
      {/* Main slide container */}
      <div
        className={
          isCover
            ? "relative overflow-hidden h-[34vh] sm:h-[46vh] lg:h-[54vh] bg-gray-900"
            : "relative overflow-hidden rounded-xl aspect-video bg-gray-900 shadow-2xl shadow-cyan-900/20 border border-gray-700/50"
        }
      >

        {/* Image slide */}
        {!isVideoSlide && imageUrl && (
          <div
            key={current}
            className={`absolute inset-0 ${
              animating
                ? direction === "right"
                  ? "animate-slide-out-left"
                  : "animate-slide-out-right"
                : "animate-slide-in"
            }`}
          >
            {/* Loading skeleton — shown until the full-res image has actually painted */}
            {!loadedIndices.has(current) && (
              <div className="absolute inset-0 z-10 flex items-center justify-center bg-gray-900">
                <div className="absolute inset-0 animate-pulse bg-gradient-to-br from-gray-800 via-gray-900 to-gray-800" />
                <div className="relative h-9 w-9 animate-spin rounded-full border-2 border-white/20 border-t-cyan-400" />
              </div>
            )}

            {/* Blurred backdrop fills the frame so letterboxing never looks like empty gray bars */}
            <Image
              src={imageUrl}
              alt=""
              aria-hidden="true"
              fill
              className="object-cover scale-110 blur-2xl opacity-40"
              sizes={isCover ? "100vw" : "(max-width: 768px) 100vw, 896px"}
            />
            {/* Full, uncropped photo — clarity matters more than edge-to-edge fill here */}
            <button
              type="button"
              onClick={() => setLightboxIndex(current)}
              aria-label="Expand image"
              className="absolute inset-0 cursor-zoom-in"
            >
              <Image
                src={imageUrl}
                alt={images[current]?.alt || `Image ${current + 1}`}
                fill
                className="object-contain"
                sizes={isCover ? "100vw" : "(max-width: 768px) 100vw, 896px"}
                priority={isCover && current === 0}
                onLoad={() => markLoaded(current)}
              />
              {/* Expand affordance */}
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 opacity-0 transition-all duration-200 hover:bg-black/20 hover:opacity-100">
                <div className="rounded-full border border-white/30 bg-black/50 p-2.5 backdrop-blur-sm">
                  <svg className="h-5 w-5 text-white" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4 8V4m0 0h4M4 4l5 5m11-1V4m0 0h-4m4 0l-5 5M4 16v4m0 0h4m-4 0l5-5m11 5l-5-5m5 5v-4m0 4h-4" />
                  </svg>
                </div>
              </div>
            </button>
            <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />
          </div>
        )}

        {/* Video slide */}
        {isVideoSlide && embedUrl && (
          <div
            key={current}
            className={`absolute inset-0 ${
              animating
                ? direction === "right"
                  ? "animate-slide-out-left"
                  : "animate-slide-out-right"
                : "animate-slide-in"
            }`}
          >
            <iframe
              src={embedUrl}
              title="Project video"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
              allowFullScreen
              className="w-full h-full"
            />
          </div>
        )}

        {/* Nav arrows */}
        {total > 1 && (
          <>
            <button
              onClick={prev}
              aria-label="Previous"
              className="absolute left-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 border border-gray-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-cyan-900/70 hover:border-cyan-500 active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
              </svg>
            </button>
            <button
              onClick={next}
              aria-label="Next"
              className="absolute right-3 top-1/2 -translate-y-1/2 z-10 w-10 h-10 rounded-full bg-black/50 border border-gray-600 text-white flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity duration-200 hover:bg-cyan-900/70 hover:border-cyan-500 active:scale-95"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" strokeWidth={2} viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
              </svg>
            </button>
          </>
        )}

        {/* Counter badge */}
        {total > 1 && (
          <div className="absolute top-3 right-3 z-10 px-2.5 py-1 rounded-full bg-black/60 border border-gray-600 text-xs text-gray-300 font-mono tracking-wider">
            {current + 1} / {total}
          </div>
        )}

        {/* Progress bar — hidden on video slide */}
        {total > 1 && !isVideoSlide && (
          <div className="absolute bottom-0 left-0 right-0 h-[3px] bg-white/10">
            <div
              className="h-full bg-cyan-400 transition-none"
              style={{ width: `${paused ? progress : progress}%` }}
            />
          </div>
        )}
      </div>

      {/* Dot indicators */}
      {total > 1 && (
        <div
          className={
            isCover
              ? "absolute bottom-4 left-0 right-0 z-10 flex justify-center gap-2"
              : "flex justify-center gap-2 mt-4"
          }
        >
          {Array.from({ length: total }).map((_, i) => (
            <button
              key={i}
              onClick={() => { setPaused(false); go(i, i > current ? "right" : "left"); }}
              aria-label={`Go to slide ${i + 1}`}
              className={`transition-all duration-300 rounded-full ${
                i === current
                  ? "w-6 h-2 bg-cyan-400"
                  : isCover
                    ? "w-2 h-2 bg-white/40 hover:bg-white/70"
                    : "w-2 h-2 bg-gray-600 hover:bg-gray-400"
              }`}
            />
          ))}
        </div>
      )}

      {/* Thumbnail strip */}
      {!isCover && total > 1 && (
        <div className="flex gap-2 mt-3 overflow-x-auto pb-1 scrollbar-thin scrollbar-thumb-gray-700">
          {images.map((img, i) => {
            const thumbUrl = urlForImage(img)?.width(120).height(80).fit("crop").quality(70).url();
            return (
              <button
                key={img._key ?? i}
                onClick={() => { setPaused(false); go(i, i > current ? "right" : "left"); }}
                className={`relative flex-shrink-0 w-20 h-14 rounded-md overflow-hidden border-2 transition-all duration-200 ${
                  i === current
                    ? "border-cyan-400 opacity-100 scale-105"
                    : "border-gray-700 opacity-50 hover:opacity-80 hover:border-gray-500"
                }`}
              >
                {thumbUrl && (
                  <Image
                    src={thumbUrl}
                    alt={img.alt || `Thumbnail ${i + 1}`}
                    fill
                    className="object-cover"
                    sizes="80px"
                  />
                )}
              </button>
            );
          })}

          {/* Video thumbnail */}
          {embedUrl && (
            <button
              key={VIDEO_KEY}
              onClick={() => { setPaused(false); go(videoIndex, videoIndex > current ? "right" : "left"); }}
              className={`relative flex-shrink-0 w-20 h-14 rounded-md overflow-hidden border-2 transition-all duration-200 bg-gray-900 flex items-center justify-center ${
                current === videoIndex
                  ? "border-cyan-400 opacity-100 scale-105"
                  : "border-gray-700 opacity-50 hover:opacity-80 hover:border-gray-500"
              }`}
            >
              <svg className="w-8 h-8" viewBox="0 0 68 48" fill="none">
                <rect width="68" height="48" rx="8" fill="#FF0000" fillOpacity="0.9" />
                <path d="M27 16l20 8-20 8V16z" fill="white" />
              </svg>
              <span className="absolute bottom-1 left-0 right-0 text-center text-[9px] text-gray-300 font-medium tracking-wide">
                VIDEO
              </span>
            </button>
          )}
        </div>
      )}

      <style jsx>{`
        @keyframes slideInRight {
          from { transform: translateX(40px); opacity: 0; }
          to   { transform: translateX(0);    opacity: 1; }
        }
        @keyframes slideOutLeft {
          from { transform: translateX(0);    opacity: 1; }
          to   { transform: translateX(-40px); opacity: 0; }
        }
        .animate-slide-in        { animation: slideInRight  0.35s ease forwards; }
        .animate-slide-out-left  { animation: slideOutLeft  0.35s ease forwards; }
        .animate-slide-out-right { animation: slideOutLeft  0.35s ease reverse forwards; }
      `}</style>
    </div>

    {/* Expanded image lightbox */}
    {lightboxIndex !== null && images[lightboxIndex] && (
      <div
        className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-sm p-4"
        onClick={closeLightbox}
      >
        <button
          onClick={closeLightbox}
          aria-label="Close"
          className="absolute top-4 right-5 z-10 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-white/10 text-lg text-white transition-all duration-200 hover:scale-110 hover:bg-white/20"
        >
          ✕
        </button>

        {lightboxTotal > 1 && (
          <>
            <button
              onClick={(e) => { e.stopPropagation(); lightboxPrev(); }}
              aria-label="Previous"
              className="absolute left-4 top-1/2 z-10 h-11 w-11 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 text-2xl text-white transition-colors hover:bg-white/20"
            >
              ‹
            </button>
            <button
              onClick={(e) => { e.stopPropagation(); lightboxNext(); }}
              aria-label="Next"
              className="absolute right-4 top-1/2 z-10 h-11 w-11 -translate-y-1/2 rounded-full border border-white/20 bg-white/10 text-2xl text-white transition-colors hover:bg-white/20"
            >
              ›
            </button>
          </>
        )}

        <div
          className="relative h-full max-h-[85vh] w-full max-w-6xl"
          onClick={(e) => e.stopPropagation()}
        >
          {!lightboxLoaded && (
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="h-12 w-12 animate-spin rounded-full border-2 border-white/20 border-t-cyan-400" />
            </div>
          )}
          {lightboxUrl && (
            <Image
              src={lightboxUrl}
              alt={images[lightboxIndex]?.alt || "Expanded image"}
              fill
              className={`object-contain transition-opacity duration-300 ${
                lightboxLoaded ? "opacity-100" : "opacity-0"
              }`}
              sizes="100vw"
              onLoad={() => setLightboxLoaded(true)}
            />
          )}
        </div>

        {lightboxTotal > 1 && (
          <div className="absolute bottom-6 left-1/2 -translate-x-1/2 rounded-full border border-white/10 bg-black/60 px-3 py-1 font-mono text-xs text-gray-300">
            {lightboxIndex + 1} / {lightboxTotal}
          </div>
        )}
      </div>
    )}
    </>
  );
}
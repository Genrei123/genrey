"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { urlForImage } from "@/sanity/lib/utils";
import DateComponent from "@/app/components/shared/Date";

const CYCLE_INTERVAL = 1400;
const MAX_PREVIEW_IMAGES = 5;

interface EntryCardProps {
  href: string;
  title: string;
  date?: string;
  coverImage?: any;
  images?: any[];
  hoverGif?: any;
}

/**
 * Shared card for the Posts and Projects grids. The whole card is a single
 * click target, it lifts/enlarges on hover, and — if the entry has more than
 * one image — it cycles through a preview slideshow of them while hovered.
 * If a hoverGif is set, it plays over the cover image while hovered instead.
 */
export default function EntryCard({ href, title, date, coverImage, images, hoverGif }: EntryCardProps) {
  // Sanity's image API detects animated GIFs and serves them unprocessed so
  // the animation survives — no width/height/crop params requested here.
  const gifSrc = hoverGif?.asset ? urlForImage(hoverGif)?.url() : null;
  const [isHovered, setIsHovered] = useState(false);

  const seenRefs = new Set<string>();
  const gallery = [
    ...(coverImage?.asset ? [coverImage] : []),
    ...((images ?? []).filter((img) => img?.asset)),
  ]
    .filter((img) => {
      // The cover image is sometimes also included in the images array —
      // skip repeats so the same photo doesn't cycle twice (and doesn't
      // collide as a duplicate React key).
      const ref = img.asset?._ref;
      if (!ref) return true;
      if (seenRefs.has(ref)) return false;
      seenRefs.add(ref);
      return true;
    })
    .slice(0, MAX_PREVIEW_IMAGES);

  const [index, setIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const stopCycling = () => {
    if (intervalRef.current) {
      clearInterval(intervalRef.current);
      intervalRef.current = null;
    }
  };

  const startCycling = () => {
    if (gallery.length < 2 || intervalRef.current) return;
    intervalRef.current = setInterval(() => {
      setIndex((i) => (i + 1) % gallery.length);
    }, CYCLE_INTERVAL);
  };

  const handleMouseLeave = () => {
    stopCycling();
    setIndex(0);
    setIsHovered(false);
  };

  useEffect(() => stopCycling, []);

  return (
    <Link
      href={href}
      onMouseEnter={() => {
        startCycling();
        setIsHovered(true);
      }}
      onMouseLeave={handleMouseLeave}
      className="group relative flex flex-col rounded-lg border border-gray-700 bg-gray-800 shadow-sm overflow-hidden h-full transition-all duration-300 ease-out hover:z-10 hover:-translate-y-1 hover:scale-[1.03] hover:border-cyan-400 hover:shadow-xl hover:shadow-cyan-900/20"
    >
      {gallery.length > 0 && (
        <div className="relative w-full aspect-[16/10] overflow-hidden bg-gray-900">
          {gallery.map((img, i) => {
            const src = urlForImage(img)?.width(640).height(400).fit("crop").quality(80).url();
            if (!src) return null;
            return (
              <Image
                key={`${img.asset?._ref ?? "img"}-${i}`}
                src={src}
                alt={img.alt || title || "Cover image"}
                fill
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
                className={`object-cover transition-opacity duration-500 ${
                  i === index ? "opacity-100" : "opacity-0"
                }`}
                priority={i === 0}
              />
            );
          })}

          {gifSrc && (
            // eslint-disable-next-line @next/next/no-img-element -- next/image would re-encode the GIF and strip its animation
            <img
              src={gifSrc}
              alt={hoverGif.alt || title || "Preview animation"}
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-300 ${
                isHovered ? "opacity-100" : "opacity-0"
              }`}
            />
          )}

          {gallery.length > 1 && (
            <div className="absolute bottom-2 right-2 z-10 flex gap-1">
              {gallery.map((_, i) => (
                <span
                  key={i}
                  className={`h-1.5 rounded-full transition-all duration-300 ${
                    i === index ? "w-4 bg-cyan-400" : "w-1.5 bg-white/40"
                  }`}
                />
              ))}
            </div>
          )}
        </div>
      )}

      <div className="p-6 flex flex-col flex-1 gap-4">
        <div className="text-gray-400 text-sm font-medium">
          <DateComponent dateString={date} />
        </div>
        <h3 className="mt-3 text-xl font-bold text-white group-hover:text-cyan-400 transition-colors">
          {title}
        </h3>
        <div className="mt-auto pt-4 border-t border-gray-700">
          <span className="inline-flex items-center text-sm font-medium text-cyan-400">
            Read more
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="ml-1 h-4 w-4 transition-transform duration-200 group-hover:translate-x-1"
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
        </div>
      </div>
    </Link>
  );
}

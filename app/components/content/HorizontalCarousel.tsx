"use client";

import { useEffect, useId, useRef, useState, type ReactNode } from "react";

export default function HorizontalCarousel({
  children,
  label,
}: {
  children: ReactNode;
  label: string;
}) {
  const track = useRef<HTMLDivElement>(null);
  const trackId = useId();
  const [navigation, setNavigation] = useState({
    previous: false,
    next: false,
    overflow: false,
  });

  useEffect(() => {
    const element = track.current;
    if (!element) return;
    // CSS owns the height; clear measurements retained by an older live update.
    element.style.removeProperty("height");
    const update = () => {
      const maximum = element.scrollWidth - element.clientWidth;
      const next = {
        previous: element.scrollLeft > 2,
        next: element.scrollLeft < maximum - 2,
        overflow: maximum > 2,
      };
      setNavigation((current) =>
        current.previous === next.previous &&
        current.next === next.next &&
        current.overflow === next.overflow
          ? current
          : next,
      );
    };
    update();
    const observer = new ResizeObserver(update);
    observer.observe(element);
    for (const child of element.children) observer.observe(child);
    element.addEventListener("scroll", update, { passive: true });
    return () => {
      observer.disconnect();
      element.removeEventListener("scroll", update);
    };
  }, [children]);

  function move(direction: number | "start" | "end") {
    const element = track.current;
    if (!element) return;
    const card = element.firstElementChild as HTMLElement | null;
    if (!card) return;
    const step =
      card.offsetWidth + (parseFloat(getComputedStyle(element).columnGap) || 0);
    const left =
      direction === "start"
        ? 0
        : direction === "end"
          ? element.scrollWidth - element.clientWidth
          : (Math.round(element.scrollLeft / step) + direction) * step;
    element.scrollTo({
      left,
      behavior: window.matchMedia("(prefers-reduced-motion: reduce)").matches
        ? "auto"
        : "smooth",
    });
  }

  return (
    <div
      className="horizontal-carousel"
      role="region"
      aria-roledescription="carousel"
      aria-label={label}
    >
      <div
        ref={track}
        id={trackId}
        className="horizontal-carousel-track"
        tabIndex={0}
        aria-label={`${label} cards`}
        onKeyDown={(event) => {
          if (event.target !== event.currentTarget) return;
          const direction = {
            ArrowLeft: -1,
            ArrowRight: 1,
            Home: "start",
            End: "end",
          }[event.key] as number | "start" | "end" | undefined;
          if (direction === undefined) return;
          event.preventDefault();
          move(direction);
        }}
      >
        {children}
      </div>
      <div
        className="carousel-controls"
        role="group"
        aria-label={`${label} navigation`}
      >
        <button
          type="button"
          hidden={!navigation.overflow}
          disabled={!navigation.previous}
          aria-controls={trackId}
          aria-label={`Previous ${label.toLowerCase()}`}
          onClick={() => move(-1)}
        >
          Previous
        </button>
        <button
          type="button"
          hidden={!navigation.overflow}
          disabled={!navigation.next}
          aria-controls={trackId}
          aria-label={`Next ${label.toLowerCase()}`}
          onClick={() => move(1)}
        >
          Next
        </button>
      </div>
    </div>
  );
}

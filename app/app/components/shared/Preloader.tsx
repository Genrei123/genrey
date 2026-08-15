// components/shared/Preloader.tsx
"use client";

import Image from "next/image";
import { useEffect, useState } from "react";

const HOLD_MS = 900;
const EXIT_MS = 600;

/**
 * A brief brand splash shown on first load — the icon holds for a beat, then
 * zooms out and fades away to reveal the site. Purely decorative; it overlays
 * the page rather than gating it, so real content loads underneath as normal.
 */
export default function Preloader() {
  const [exiting, setExiting] = useState(false);
  const [done, setDone] = useState(false);

  useEffect(() => {
    const exitTimer = setTimeout(() => setExiting(true), HOLD_MS);
    const doneTimer = setTimeout(() => setDone(true), HOLD_MS + EXIT_MS);
    return () => {
      clearTimeout(exitTimer);
      clearTimeout(doneTimer);
    };
  }, []);

  useEffect(() => {
    if (done) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [done]);

  if (done) return null;

  return (
    <div
      className={`fixed inset-0 z-[200] flex items-center justify-center bg-[#0a192f] transition-opacity duration-500 delay-150 ${
        exiting ? "opacity-0" : "opacity-100"
      }`}
      aria-hidden="true"
    >
      <div
        className={`relative h-20 w-20 transition-all duration-500 ease-[cubic-bezier(0.34,0,0.64,1)] sm:h-28 sm:w-28 ${
          exiting ? "scale-50 opacity-0" : "scale-100 opacity-100"
        }`}
      >
        <Image src="/logo.jpg" alt="" fill className="object-contain" priority sizes="112px" />
      </div>
    </div>
  );
}

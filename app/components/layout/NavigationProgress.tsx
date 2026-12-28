"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";

// Safety net in case a click doesn't result in a route change (broken link, error page, etc).
const RESET_TIMEOUT = 6000;

/**
 * Gives every internal link a visible "it's working" cue: the cursor switches
 * to a loading state and a thin progress bar appears at the top of the page
 * the moment a link is clicked, and both clear once the new route has
 * rendered. Purely a UI affordance — it doesn't affect how data is fetched
 * or how navigation itself works.
 */
export default function NavigationProgress() {
  const pathname = usePathname();
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // The route changed, so whatever navigation was in flight has landed.
  useEffect(() => {
    setLoading(false);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
  }, [pathname]);

  useEffect(() => {
    const handleClick = (event: MouseEvent) => {
      if (event.defaultPrevented || event.button !== 0) return;
      if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;

      const anchor = (event.target as HTMLElement)?.closest?.(
        "a[href]",
      ) as HTMLAnchorElement | null;
      if (!anchor) return;

      const href = anchor.getAttribute("href") || "";
      if (
        !href ||
        anchor.target === "_blank" ||
        anchor.hasAttribute("download") ||
        href.startsWith("mailto:") ||
        href.startsWith("tel:")
      ) {
        return;
      }

      let url: URL;
      try {
        url = new URL(href, window.location.href);
      } catch {
        return;
      }

      // External link — the browser handles its own loading affordance.
      if (url.origin !== window.location.origin) return;

      // Same-page anchor (e.g. "/#Posts" from the homepage) just scrolls, no navigation.
      if (url.pathname === window.location.pathname && url.hash) return;

      setLoading(true);
      if (timeoutRef.current) clearTimeout(timeoutRef.current);
      timeoutRef.current = setTimeout(() => setLoading(false), RESET_TIMEOUT);
    };

    document.addEventListener("click", handleClick);
    return () => document.removeEventListener("click", handleClick);
  }, []);

  useEffect(() => {
    document.body.style.cursor = loading ? "progress" : "";
    return () => {
      document.body.style.cursor = "";
    };
  }, [loading]);

  if (!loading) return null;

  return (
    <div
      aria-hidden
      className="fixed top-0 left-0 right-0 z-[100] h-[3px] overflow-hidden pointer-events-none"
    >
      <div className="h-full w-1/3 bg-cyan-400 shadow-[0_0_8px_#18e2e2] animate-nav-progress" />
    </div>
  );
}

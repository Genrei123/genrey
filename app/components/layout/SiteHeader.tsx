"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Arrow from "@/components/ui/Arrow";

const navigation = [
  { id: "experience", label: "Experience" },
  { id: "certificates", label: "Certifications" },
  { id: "projects", label: "Projects" },
  { id: "year-2026", label: "2026" },
  { id: "gallery", label: "Gallery" },
  { id: "blog", label: "Blog" },
];

export default function SiteHeader({
  backHref,
  backLabel,
}: {
  backHref?: string;
  backLabel?: string;
}) {
  const pathname = usePathname();
  const isHome = pathname === "/";
  const [active, setActive] = useState("");
  const [menuOpen, setMenuOpen] = useState(false);
  const dialog = useRef<HTMLDialogElement>(null);
  const menuButton = useRef<HTMLButtonElement>(null);

  useEffect(() => {
    if (!isHome) return;
    let frame = 0;
    const update = () => {
      frame = 0;
      let current = "";
      for (const { id } of navigation) {
        if (
          (document.getElementById(id)?.getBoundingClientRect().top ??
            Infinity) <= 190
        )
          current = id;
      }
      setActive(current);
    };
    const onScroll = () => {
      if (!frame) frame = requestAnimationFrame(update);
    };
    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    const content = document.querySelector("main");
    const observer = new ResizeObserver(onScroll);
    if (content) observer.observe(content);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, [isHome]);

  useEffect(() => {
    if (!menuOpen) return;
    const element = dialog.current;
    const trigger = menuButton.current;
    const previous = document.body.style.overflow;
    element?.showModal();
    document.body.style.overflow = "hidden";
    const onResize = () => {
      if (window.innerWidth >= 900) setMenuOpen(false);
    };
    window.addEventListener("resize", onResize);
    return () => {
      element?.close();
      document.body.style.overflow = previous;
      window.removeEventListener("resize", onResize);
      trigger?.focus();
    };
  }, [menuOpen]);

  const href = (id: string) => (isHome ? `#${id}` : `/#${id}`);

  return (
    <>
      <header className="site-header nav">
        <div className="wrap site-container header-inner">
          <a className="skip-link" href={isHome ? "#top" : "#page-content"}>
            Skip to content
          </a>
          <Link
            href="/"
            className="site-brand"
            aria-label="Genrey Cristobal, home"
          >
            <Image src="/logo.jpg" alt="" width={34} height={34} />
            <span>Genrey Cristobal</span>
          </Link>
          <nav className="desktop-navigation" aria-label="Main navigation">
            {navigation.map((item) => (
              <Link
                key={item.id}
                href={href(item.id)}
                aria-current={
                  isHome && active === item.id ? "location" : undefined
                }
              >
                {item.label}
              </Link>
            ))}
          </nav>
          <div className="header-actions">
            {backHref && (
              <Link className="header-back" href={backHref}>
                ← {backLabel || "Back"}
              </Link>
            )}
            <a
              href="/resume.pdf"
              download
              className="header-resume"
              aria-label="Download résumé"
            >
              Résumé <span aria-hidden="true">↙</span>
            </a>
            <button
              ref={menuButton}
              type="button"
              className="menu-toggle"
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
              onClick={() => setMenuOpen(true)}
            >
              Menu <span aria-hidden="true">☰</span>
            </button>
          </div>
        </div>
      </header>
      <dialog
        ref={dialog}
        id="mobile-navigation"
        className="mobile-navigation"
        aria-label="Main navigation"
        onCancel={(event) => {
          event.preventDefault();
          setMenuOpen(false);
        }}
      >
        <div className="mobile-menu-head">
          <span>Navigation</span>
          <button
            type="button"
            className="button button-secondary btn"
            onClick={() => setMenuOpen(false)}
          >
            Close <span aria-hidden="true">×</span>
          </button>
        </div>
        <nav aria-label="Mobile navigation">
          {navigation.map((item) => (
            <Link
              key={item.id}
              href={href(item.id)}
              onClick={() => setMenuOpen(false)}
            >
              {item.label}
              <Arrow />
            </Link>
          ))}
          {backHref && (
            <Link href={backHref} onClick={() => setMenuOpen(false)}>
              {backLabel || "Back"}
              <Arrow />
            </Link>
          )}
        </nav>
      </dialog>
    </>
  );
}

"use client";

// @refresh reset
// Reset previews on edits so Fast Refresh cannot reuse an older hook layout.

import Image from "next/image";
import {
  useCallback,
  useEffect,
  useId,
  useLayoutEffect,
  useRef,
  useState,
} from "react";
import type { ExperienceEntry } from "@/lib/experience-content";
import { formatExperienceDates, isCurrentPosition } from "@/lib/experience";
import { urlForImage } from "@/sanity/lib/utils";
import TechnologyList from "@/components/content/TechnologyList";

function ExperienceHighlights({ experience }: { experience: ExperienceEntry }) {
  return (
    <>
      {experience.description &&
        experience.description.trim() !== experience.company.trim() && (
          <p className="experience-summary">{experience.description}</p>
        )}
      {!!experience.responsibilities?.length && (
        <ul className="experience-responsibilities">
          {experience.responsibilities.map((responsibility, index) => (
            <li key={`${experience._id}-${index}`}>{responsibility}</li>
          ))}
        </ul>
      )}
      <TechnologyList technologies={experience.technologies} />
    </>
  );
}

function ExperienceItem({
  experience,
  previewing,
  onShowPreview,
  onHidePreview,
}: {
  experience: ExperienceEntry;
  previewing: boolean;
  onShowPreview: (id: string) => void;
  onHidePreview: (id: string) => void;
}) {
  const current = isCurrentPosition(experience.duration);
  const [expanded, setExpanded] = useState(
    experience.initiallyExpanded ?? current,
  );
  const position = useRef({ left: 16, top: 96 });
  const anchor = useRef({ left: 16, top: 96 });
  const preview = useRef<HTMLDivElement>(null);
  const record = useRef<HTMLDetailsElement>(null);
  const dismissTimer = useRef<number | null>(null);
  const previewId = useId();
  const hasHighlights =
    !!experience.technologies?.length ||
    !!experience.responsibilities?.length ||
    !!(
      experience.description?.trim() &&
      experience.description.trim() !== experience.company.trim()
    );

  const cancelDismiss = useCallback(() => {
    if (dismissTimer.current !== null) {
      window.clearTimeout(dismissTimer.current);
      dismissTimer.current = null;
    }
  }, []);

  const dismissPreview = useCallback(() => {
    cancelDismiss();
    if (preview.current?.contains(document.activeElement)) {
      record.current?.querySelector("summary")?.focus({ preventScroll: true });
    }
    onHidePreview(experience._id);
  }, [cancelDismiss, onHidePreview, experience._id]);

  const placePreview = useCallback(() => {
    const box = record.current?.getBoundingClientRect();
    if (box) anchor.current = { left: box.left, top: box.top };
    const width = Math.min(380, window.innerWidth - 32);
    const height = preview.current?.offsetHeight || 320;
    position.current = {
      left: Math.max(
        16,
        Math.min(
          anchor.current.left - width - 24,
          window.innerWidth - width - 16,
        ),
      ),
      top: Math.max(
        96,
        Math.min(anchor.current.top, window.innerHeight - height - 16),
      ),
    };
    if (preview.current) {
      preview.current.style.left = `${position.current.left}px`;
      preview.current.style.top = `${position.current.top}px`;
    }
  }, []);

  useLayoutEffect(() => {
    if (!previewing) return;
    const handleResize = () => {
      if (window.innerWidth <= 760) dismissPreview();
      else placePreview();
    };
    handleResize();
    window.addEventListener("resize", handleResize);
    window.addEventListener("scroll", placePreview, { passive: true });
    return () => {
      window.removeEventListener("resize", handleResize);
      window.removeEventListener("scroll", placePreview);
    };
  }, [previewing, placePreview, dismissPreview]);

  useEffect(() => {
    if (!previewing) return;
    const dismiss = (event: KeyboardEvent) => {
      if (event.key === "Escape") dismissPreview();
    };
    window.addEventListener("keydown", dismiss);
    return () => window.removeEventListener("keydown", dismiss);
  }, [previewing, dismissPreview]);

  useEffect(() => cancelDismiss, [cancelDismiss]);

  const dates = formatExperienceDates(experience);
  const iconUrl = experience.icon?.asset
    ? urlForImage({ asset: experience.icon.asset })
        ?.width(96)
        .height(96)
        .fit("max")
        .url()
    : experience.localIcon;

  function showPreview(box: DOMRect) {
    cancelDismiss();
    if (!hasHighlights || previewing || window.innerWidth <= 760) return;
    anchor.current = { left: box.left, top: box.top };
    placePreview();
    onShowPreview(experience._id);
  }

  function scheduleDismiss() {
    cancelDismiss();
    const active = document.activeElement;
    if (
      active instanceof HTMLElement &&
      active.matches(":focus-visible") &&
      (record.current?.contains(active) || preview.current?.contains(active))
    )
      return;
    dismissTimer.current = window.setTimeout(dismissPreview, 160);
  }

  return (
    <li
      className={`experience-item${current ? " is-current" : ""}`}
      onPointerEnter={(event) => {
        if (event.pointerType === "mouse")
          showPreview(event.currentTarget.getBoundingClientRect());
      }}
      onPointerLeave={scheduleDismiss}
      onFocusCapture={(event) => {
        if (!(event.target as HTMLElement).matches(":focus-visible")) return;
        showPreview(event.currentTarget.getBoundingClientRect());
      }}
      onBlurCapture={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null))
          dismissPreview();
      }}
    >
      <details ref={record} className="experience-record" open={expanded}>
        <summary
          className="experience-heading"
          aria-describedby={previewing ? previewId : undefined}
          onClick={(event) => {
            event.preventDefault();
            setExpanded((wasExpanded) => !wasExpanded);
            dismissPreview();
          }}
        >
          <span className="experience-date">
            <time dateTime={dates.start.dateTime}>{dates.start.label}</time>
            {dates.end && (
              <span className="experience-date-end">
                <span aria-hidden="true">–</span>{" "}
                <time dateTime={dates.end.dateTime}>{dates.end.label}</time>
              </span>
            )}
          </span>
          <span className="experience-topline">
            <span className="experience-position">
              <span className="experience-role">{experience.role}</span>
              <span className="company-name">{experience.company}</span>
            </span>
            {iconUrl && (
              <span className="experience-company-icon">
                <Image src={iconUrl} alt="" width={32} height={32} />
              </span>
            )}
          </span>
        </summary>
        <div className="experience-body">
          <ExperienceHighlights experience={experience} />
          {!!experience.links.length && (
            <div className="experience-links">
              {experience.links.map((link) => (
                <a
                  key={link.href}
                  className="company-link"
                  href={link.href}
                  target="_blank"
                  rel="noreferrer noopener"
                >
                  {link.label} <span aria-hidden="true">↗</span>
                </a>
              ))}
            </div>
          )}
        </div>
      </details>
      {hasHighlights && previewing && (
        <div
          ref={preview}
          id={previewId}
          className="experience-preview"
          style={position.current}
          role="tooltip"
          tabIndex={0}
          onPointerEnter={cancelDismiss}
          onPointerLeave={scheduleDismiss}
        >
          <p className="experience-preview-company">{experience.company}</p>
          <p className="experience-preview-role">{experience.role}</p>
          <div className="experience-preview-content">
            <ExperienceHighlights experience={experience} />
          </div>
        </div>
      )}
    </li>
  );
}

export function ExperienceViewer({
  experiences,
}: {
  experiences: ExperienceEntry[];
}) {
  const [activePreview, setActivePreview] = useState<string | null>(null);
  const showPreview = useCallback((id: string) => setActivePreview(id), []);
  const hidePreview = useCallback((id: string) => {
    setActivePreview((active) => (active === id ? null : active));
  }, []);

  return (
    <div className="experience-groups">
      {(
        [
          {
            category: "professional",
            id: "professional-experience",
            title: "Professional experience",
          },
          { category: "client", id: "client-work", title: "Client work" },
        ] as const
      ).map((group) => {
        const entries = experiences.filter(
          (experience) => experience.category === group.category,
        );
        if (!entries.length) return null;
        return (
          <section
            key={group.id}
            id={group.id}
            className="experience-group"
            aria-labelledby={`${group.id}-heading`}
          >
            <h3 id={`${group.id}-heading`}>{group.title}</h3>
            <ol className="experience-timeline">
              {entries.map((experience) => (
                <ExperienceItem
                  key={experience._id}
                  experience={experience}
                  previewing={activePreview === experience._id}
                  onShowPreview={showPreview}
                  onHidePreview={hidePreview}
                />
              ))}
            </ol>
          </section>
        );
      })}
    </div>
  );
}

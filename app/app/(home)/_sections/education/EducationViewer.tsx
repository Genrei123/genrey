"use client";

import Image, { getImageProps } from "next/image";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { useEffect, useId, useState } from "react";
import MediaLightbox from "@/components/content/MediaLightbox";

export type EducationEvidence = {
  id: "rescon" | "gitgoing" | "graduation" | "program-committee" | "mlsa";
  kind: "certificate" | "photo";
  title: string;
  subtitle: string;
  date?: string;
  caption: string;
  alt: string;
  previewSrc: string;
  fullSrc: string;
};

const previewSizes =
  "(max-width: 760px) calc(100vw - 40px), (max-width: 1216px) 50vw, 528px";
const activities = [
  {
    title: "Microsoft Learn Student Ambassadors",
    description: "Member of the Microsoft Learn Student Ambassadors program.",
    evidenceId: "mlsa",
  },
  {
    title: "ResCon speaker",
    description: "Spoke at ResCon, the school’s Research Conference.",
    evidenceId: "rescon",
  },
  {
    title: "GitGoing speaker",
    description: "Taught GitHub at the school’s GitGoing webinar.",
    evidenceId: "gitgoing",
  },
  {
    title: "Head of the Program Committee",
    description: "Led the committee in planning and organizing school events.",
    evidenceId: "program-committee",
  },
  {
    title: "Internal systems",
    description: "Built internal systems to improve organizational processes.",
    evidenceId: "graduation",
  },
] as const;

export default function EducationViewer({
  evidence,
}: {
  evidence: EducationEvidence[];
}) {
  const [requestedId, setRequestedId] = useState(evidence[0].id);
  const requested =
    evidence.find((item) => item.id === requestedId) || evidence[0];
  const [displayed, setDisplayed] = useState(requested);
  const [loading, setLoading] = useState(false);
  const [lightbox, setLightbox] = useState<EducationEvidence | null>(null);
  const reducedMotion = useReducedMotion();
  const previewId = useId();

  useEffect(() => {
    let active = true;
    const { props } = getImageProps({
      src: requested.previewSrc,
      alt: requested.alt,
      fill: true,
      sizes: previewSizes,
    });
    const image = new window.Image();
    image.decoding = "async";
    if (props.sizes) image.sizes = props.sizes;
    if (props.srcSet) image.srcset = props.srcSet;
    image.src = props.src;
    setLoading(true);

    // Retain the current image while loading, and ignore outdated hover requests.
    image.decode().then(
      () => {
        if (!active) return;
        setDisplayed(requested);
        setLoading(false);
      },
      () => {
        if (active) setLoading(false);
      },
    );
    return () => {
      active = false;
    };
  }, [requested]);

  function select(id: EducationEvidence["id"]) {
    if (evidence.some((item) => item.id === id)) setRequestedId(id);
  }

  return (
    <div className="education-layout">
      <div className="education-background">
        <div
          className="education-entry"
          onPointerEnter={(event) => {
            if (event.pointerType === "mouse") select("graduation");
          }}
        >
          <span className="education-year">2026</span>
          <div>
            <h3>
              <button
                type="button"
                className="education-degree-trigger"
                aria-controls={previewId}
                onFocus={() => select("graduation")}
                onClick={() => select("graduation")}
              >
                BS Computer Science
              </button>
            </h3>
            <p>University of Caloocan City</p>
            <span className="education-honor">Cum Laude</span>
          </div>
        </div>
        <ul className="education-activities">
          {activities.map((activity) => (
            <li key={activity.title}>
              <button
                type="button"
                className={`education-activity-trigger${activity.evidenceId === "mlsa" ? " education-ambassador-trigger" : ""}`}
                aria-controls={previewId}
                onPointerEnter={(event) => {
                  if (event.pointerType === "mouse")
                    select(activity.evidenceId);
                }}
                onFocus={() => select(activity.evidenceId)}
                onClick={() => select(activity.evidenceId)}
              >
                <strong>{activity.title}</strong>
                <span>{activity.description}</span>
              </button>
            </li>
          ))}
        </ul>
        <div className="flex flex-wrap gap-x-6">
          <Link
            className="education-event-link"
            href="/posts/rescon-2026"
            onPointerEnter={() => select("rescon")}
            onFocus={() => select("rescon")}
          >
            Read about ResCon
          </Link>
          <Link
            className="education-event-link"
            href="/posts/gitgoing-computer-science-github-webinar"
            onPointerEnter={() => select("gitgoing")}
            onFocus={() => select("gitgoing")}
          >
            Read about GitGoing
          </Link>
        </div>
      </div>
      <div
        id={previewId}
        className="education-recognition"
        role="region"
        aria-label="Education image preview"
        aria-busy={loading}
        data-evidence-id={displayed.id}
      >
        <div className="education-evidence-copy" aria-live="polite" aria-atomic>
          <h3>{displayed.title}</h3>
          <p>
            {displayed.subtitle}
            {displayed.date && (
              <>
                <br />
                {displayed.date}
              </>
            )}
          </p>
        </div>
        <button
          type="button"
          className="certificate-card education-evidence-card"
          aria-label={`Open ${displayed.kind === "certificate" ? "certificate" : "photograph"}: ${displayed.caption}`}
          aria-haspopup="dialog"
          onClick={() => setLightbox(displayed)}
        >
          <span
            className={`certificate-preview education-evidence-frame${displayed.kind === "photo" ? " is-photo" : ""}`}
          >
            <AnimatePresence initial={false}>
              <motion.span
                key={displayed.id}
                className="education-evidence-image"
                initial={reducedMotion ? false : { opacity: 0 }}
                animate={{ opacity: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: reducedMotion ? 0 : 0.24 }}
              >
                <Image
                  src={displayed.previewSrc}
                  alt={displayed.alt}
                  fill
                  sizes={previewSizes}
                  className="object-contain"
                />
              </motion.span>
            </AnimatePresence>
          </span>
          <span className="certificate-caption">
            <span>{displayed.caption}</span>
            <span aria-hidden="true">↗</span>
          </span>
        </button>
      </div>
      {lightbox && (
        <MediaLightbox
          src={lightbox.fullSrc}
          alt={lightbox.alt}
          onClose={() => setLightbox(null)}
        />
      )}
    </div>
  );
}

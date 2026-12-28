"use client";

import Image from "next/image";
import { useEffect, useId, useRef, useState } from "react";
import { motion, useIsPresent, useReducedMotion } from "framer-motion";
import GalleryPhotoStage from "./GalleryPhotoStage";

export type GalleryPhoto = {
  id: string;
  src: string;
  thumb: string;
  preview: string;
  title: string;
  alt: string;
  caption: string | null;
  credit: string | null;
};

export default function GalleryLightbox({
  photos,
  initialIndex,
  onClose,
}: {
  photos: GalleryPhoto[];
  initialIndex: number;
  onClose: () => void;
}) {
  const [selectedIndex, setSelectedIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(1);
  const reducedMotion = useReducedMotion() ?? false;
  const isPresent = useIsPresent();
  const dialog = useRef<HTMLDialogElement>(null);
  const thumbnails = useRef<HTMLUListElement>(null);
  const titleId = useId();
  const helpId = useId();
  const photo = photos[selectedIndex];

  useEffect(() => {
    const element = dialog.current;
    const previousOverflow = document.body.style.overflow;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    element?.showModal();
    document.body.style.overflow = "hidden";

    return () => {
      element?.close();
      document.body.style.overflow = previousOverflow;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  useEffect(() => {
    const rail = thumbnails.current;
    const selected = rail?.children[selectedIndex] as HTMLElement | undefined;
    if (!rail || !selected) return;

    rail.scrollTo({
      left:
        selected.offsetLeft -
        rail.offsetLeft -
        (rail.clientWidth - selected.offsetWidth) / 2,
      behavior: reducedMotion ? "instant" : "smooth",
    });
  }, [selectedIndex, reducedMotion]);

  function move(direction: number) {
    setDirection(direction);
    setSelectedIndex(
      (index) => (index + direction + photos.length) % photos.length,
    );
  }

  return (
    <motion.dialog
      ref={dialog}
      className={`gallery-dialog${isPresent ? "" : " is-closing"}`}
      aria-labelledby={titleId}
      aria-describedby={helpId}
      initial={reducedMotion ? false : { opacity: 0, y: 16, scale: 0.985 }}
      animate={{ opacity: 1, y: 0, scale: 1 }}
      exit={{
        opacity: 0,
        y: reducedMotion ? 0 : 8,
        scale: reducedMotion ? 1 : 0.985,
        transition: { duration: reducedMotion ? 0 : 0.18 },
      }}
      transition={{
        duration: reducedMotion ? 0 : 0.28,
        ease: [0.22, 1, 0.36, 1],
      }}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
      onKeyDown={(event) => {
        if (!isPresent || event.altKey || event.ctrlKey || event.metaKey)
          return;
        if (event.key === "Tab") {
          const controls =
            event.currentTarget.querySelectorAll<HTMLButtonElement>(
              "button:not(:disabled)",
            );
          const first = controls[0];
          const last = controls[controls.length - 1];
          if (event.shiftKey && document.activeElement === first) {
            event.preventDefault();
            last?.focus();
          } else if (!event.shiftKey && document.activeElement === last) {
            event.preventDefault();
            first?.focus();
          }
          return;
        }
        if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
          event.preventDefault();
          move(event.key === "ArrowLeft" ? -1 : 1);
        }
      }}
    >
      <div className="gallery-dialog-layout">
        <GalleryPhotoStage
          photo={photo}
          direction={direction}
          reducedMotion={reducedMotion}
        />
        <div className="gallery-browser">
          <header className="gallery-browser-header">
            <h2 id={titleId}>Gallery</h2>
            <button
              type="button"
              className="gallery-close"
              onClick={onClose}
              aria-label="Close gallery"
              autoFocus
            >
              <span aria-hidden="true">×</span>
            </button>
          </header>
          <div className="gallery-browser-collection">
            <div className="gallery-collection-heading">
              <p>All photographs</p>
            </div>
            <ul
              ref={thumbnails}
              className="gallery-thumbnails"
              aria-label="Photographs"
            >
              {photos.map((item, index) => (
                <li key={item.id}>
                  <button
                    type="button"
                    className="gallery-thumbnail"
                    aria-label={`Select photograph: ${item.title}`}
                    aria-current={index === selectedIndex ? "true" : undefined}
                    onClick={() => {
                      setDirection(index >= selectedIndex ? 1 : -1);
                      setSelectedIndex(index);
                    }}
                  >
                    <span className="gallery-thumbnail-image">
                      <Image
                        src={item.preview}
                        alt=""
                        fill
                        sizes="(max-width: 650px) 116px, 160px"
                        className="object-cover"
                      />
                    </span>
                    <span className="gallery-thumbnail-title">
                      {item.title}
                    </span>
                  </button>
                </li>
              ))}
            </ul>
          </div>
          <footer className="gallery-browser-footer">
            <p
              className="gallery-position"
              aria-live="polite"
              aria-atomic="true"
            >
              {selectedIndex + 1} <span>of {photos.length}</span>
              <span className="sr-only">: {photo.title}</span>
            </p>
            <div className="gallery-navigation">
              <button
                type="button"
                onClick={() => move(-1)}
                aria-label="Previous photograph"
                disabled={photos.length < 2}
              >
                Previous
              </button>
              <button
                type="button"
                onClick={() => move(1)}
                aria-label="Next photograph"
                disabled={photos.length < 2}
              >
                Next
              </button>
            </div>
          </footer>
        </div>
      </div>
      <p id={helpId} className="sr-only">
        Use the left and right arrow keys to browse photographs. Press Escape to
        close.
      </p>
    </motion.dialog>
  );
}

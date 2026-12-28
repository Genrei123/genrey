"use client";

import Image from "next/image";
import { useEffect, useId, useRef } from "react";

export default function MediaLightbox({
  src,
  alt,
  onClose,
}: {
  src: string;
  alt: string;
  onClose: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const title = useId();
  useEffect(() => {
    const element = dialog.current;
    const previous = document.body.style.overflow;
    const trigger =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;
    element?.showModal();
    document.body.style.overflow = "hidden";
    return () => {
      element?.close();
      document.body.style.overflow = previous;
      if (trigger?.isConnected) trigger.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={dialog}
      className="media-lightbox"
      aria-labelledby={title}
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      onClick={(event) => {
        if (event.target === event.currentTarget) onClose();
      }}
    >
      <h2 id={title} className="sr-only">
        {alt}
      </h2>
      <button
        type="button"
        className="lightbox-close button button-secondary btn"
        onClick={onClose}
        aria-label="Close image"
      >
        Close <span aria-hidden="true">×</span>
      </button>
      <div className="lightbox-image">
        <Image
          src={src}
          alt={alt}
          fill
          sizes="95vw"
          className="object-contain"
          priority
        />
      </div>
    </dialog>
  );
}

"use client";

import Image, { getImageProps } from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { useEffect, useState } from "react";
import type { GalleryPhoto } from "./GalleryLightbox";

const sizes = "(max-width: 650px) 100vw, 50vw";
const slide = {
  enter: (direction: number) => ({
    opacity: 0,
    x: direction * 24,
    scale: 1.012,
  }),
  visible: { opacity: 1, x: 0, scale: 1 },
  exit: (direction: number) => ({ opacity: 0, x: direction * -16, scale: 1 }),
};

export default function GalleryPhotoStage({
  photo,
  direction,
  reducedMotion,
}: {
  photo: GalleryPhoto;
  direction: number;
  reducedMotion: boolean;
}) {
  const [displayed, setDisplayed] = useState(photo);
  const [loading, setLoading] = useState(true);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let active = true;
    const { props } = getImageProps({
      src: photo.src,
      alt: photo.alt,
      fill: true,
      sizes,
      quality: 90,
    });
    const image = new window.Image();
    image.decoding = "async";
    if (props.sizes) image.sizes = props.sizes;
    if (props.srcSet) image.srcset = props.srcSet;
    image.src = props.src;
    setLoading(true);
    setFailed(false);

    // Keep the current photograph until the requested image is decoded.
    image.decode().then(
      () => {
        if (!active) return;
        setDisplayed(photo);
        setLoading(false);
      },
      () => {
        if (!active) return;
        setLoading(false);
        setFailed(true);
      },
    );

    return () => {
      active = false;
    };
  }, [photo]);

  return (
    <div className="gallery-stage" aria-busy={loading}>
      {(loading || failed) && displayed.id === photo.id && (
        <Image
          src={displayed.thumb}
          alt=""
          fill
          sizes={sizes}
          className="gallery-stage-image"
          priority
        />
      )}
      <AnimatePresence initial={false} custom={direction}>
        <motion.div
          key={displayed.id}
          className="gallery-slide"
          data-photo-id={displayed.id}
          custom={direction}
          variants={slide}
          initial={reducedMotion ? false : "enter"}
          animate="visible"
          exit={reducedMotion ? undefined : "exit"}
          transition={{
            duration: reducedMotion ? 0 : 0.46,
            ease: [0.22, 1, 0.36, 1],
          }}
        >
          <Image
            src={displayed.src}
            alt={displayed.alt}
            fill
            sizes={sizes}
            quality={90}
            className="gallery-stage-image"
            priority
          />
          <div className="gallery-stage-copy">
            {displayed.caption && displayed.caption !== displayed.title && (
              <p>{displayed.caption}</p>
            )}
            <h3>{displayed.title}</h3>
            {displayed.credit && (
              <p className="gallery-photo-credit">{displayed.credit}</p>
            )}
          </div>
        </motion.div>
      </AnimatePresence>
      {loading && (
        <span className="sr-only" role="status">
          Loading photograph
        </span>
      )}
      {failed && (
        <p className="gallery-load-error" role="status">
          This photo could not load. Please select another photograph.
        </p>
      )}
    </div>
  );
}

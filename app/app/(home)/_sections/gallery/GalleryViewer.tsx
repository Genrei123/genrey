"use client";

import Image from "next/image";
import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import type { AllGalleryImagesQueryResult } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/utils";
import GalleryLightbox, { type GalleryPhoto } from "./GalleryLightbox";

export function GalleryViewer({ data }: { data: AllGalleryImagesQueryResult }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const photos: GalleryPhoto[] = data.flatMap((item) => {
    const image = item.image?.asset
      ? item.image
      : item.asset
        ? item
        : undefined;
    const thumb = image
      ? urlForImage(image)
          ?.width(960)
          .height(1200)
          .fit("crop")
          .quality(85)
          .url()
      : undefined;
    const src = image?.asset
      ? urlForImage({ asset: image.asset })?.width(2000).quality(90).url()
      : undefined;
    const preview = image
      ? urlForImage(image)?.width(360).height(270).fit("crop").quality(80).url()
      : undefined;
    return src && thumb && preview
      ? [
          {
            id: item._id,
            src,
            thumb,
            preview,
            title: item.title || "Photograph",
            alt: item.alt || item.title || "Photograph from Genrey’s gallery",
            caption: item.caption || null,
            credit: item.credit || null,
          },
        ]
      : [];
  });
  if (!photos.length) return null;

  const visible = photos.slice(0, 3);
  return (
    <>
      <div id="gallery-grid" className="gallery-grid">
        {visible.map((photo, index) => (
          <button
            key={photo.id}
            type="button"
            className="gallery-photo"
            onClick={() => setSelectedIndex(index)}
            aria-label={`Open photograph: ${photo.title}`}
            aria-haspopup="dialog"
          >
            <span className="gallery-photo-image">
              <Image
                src={photo.thumb}
                alt={photo.alt}
                fill
                sizes="(max-width: 650px) 90vw, 33vw"
                className="object-cover"
              />
            </span>
            <span className="gallery-photo-caption">
              <span>{photo.title}</span>
            </span>
          </button>
        ))}
      </div>
      {photos.length > 3 && (
        <div className="gallery-bottom">
          <p>{photos.length} photos</p>
          <button
            type="button"
            className="text-link"
            aria-haspopup="dialog"
            onClick={() => setSelectedIndex(0)}
          >
            See the full gallery
          </button>
        </div>
      )}
      <AnimatePresence>
        {selectedIndex !== null && (
          <GalleryLightbox
            photos={photos}
            initialIndex={selectedIndex}
            onClose={() => setSelectedIndex(null)}
          />
        )}
      </AnimatePresence>
    </>
  );
}

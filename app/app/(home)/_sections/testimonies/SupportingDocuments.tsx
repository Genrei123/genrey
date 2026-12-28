"use client";

import Image from "next/image";
import { useState } from "react";
import MediaLightbox from "@/components/content/MediaLightbox";
import type { TestimoniesQueryResult } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/utils";

export function SupportingDocuments({
  data,
}: {
  data: TestimoniesQueryResult;
}) {
  const [selected, setSelected] = useState<{ src: string; alt: string } | null>(
    null,
  );

  return (
    <>
      <ul className="document-list">
        {data?.items?.flatMap((item) =>
          item.images?.map((image, index) => {
            if (!image.asset) return null;

            // Show the whole document, including any edges cropped in the CMS.
            const source = { asset: image.asset };
            const src = urlForImage(source)?.width(1800).quality(90).url();
            const thumbnail = urlForImage(source)?.width(900).quality(85).url();
            if (!src || !thumbnail) return null;

            const label = `${item.title}${item.images && item.images.length > 1 ? `, page ${index + 1}` : ""}`;
            const alt = image.alt || label;

            return (
              <li key={`${item._key}-${image.asset._ref}-${index}`}>
                <button
                  type="button"
                  className="document-card"
                  aria-label={`Open document: ${label}`}
                  aria-haspopup="dialog"
                  onClick={() => setSelected({ src, alt })}
                >
                  <span className="document-preview">
                    <Image
                      src={thumbnail}
                      alt={alt}
                      fill
                      sizes="(max-width: 550px) 90vw, (max-width: 899px) 45vw, 360px"
                      className="object-contain"
                    />
                  </span>
                  <span className="document-caption">
                    <span>
                      <span className="document-title">{item.title}</span>
                      {item.subtitle && (
                        <span className="document-subtitle">
                          {item.subtitle}
                        </span>
                      )}
                    </span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
              </li>
            );
          }),
        )}
      </ul>
      {selected && (
        <MediaLightbox
          src={selected.src}
          alt={selected.alt}
          onClose={() => setSelected(null)}
        />
      )}
    </>
  );
}

"use client";

import { useState } from "react";
import Image from "next/image";
import type { AllCertificateQueryResult } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/utils";
import MediaLightbox from "@/components/content/MediaLightbox";

export function CertificateViewer({
  data,
  sizes = "(max-width: 550px) 90vw, (max-width: 899px) 45vw, 360px",
}: {
  data: AllCertificateQueryResult;
  sizes?: string;
}) {
  const [selected, setSelected] = useState<{ src: string; alt: string } | null>(
    null,
  );
  return (
    <>
      <ul className="certificate-list">
        {data.map((certificate) => {
          const image = certificate.image?.asset
            ? certificate.image
            : certificate.asset
              ? certificate
              : undefined;
          const src = image
            ? urlForImage(image)?.width(1800).quality(90).url()
            : undefined;
          const thumbnail = image
            ? urlForImage(image)?.width(900).quality(85).url()
            : undefined;
          return (
            <li key={certificate._id}>
              {src && thumbnail ? (
                <button
                  type="button"
                  className="certificate-card"
                  aria-label={`Open certificate: ${certificate.title || "Certificate"}`}
                  aria-haspopup="dialog"
                  onClick={() =>
                    setSelected({
                      src,
                      alt:
                        certificate.alt || certificate.title || "Certificate",
                    })
                  }
                >
                  <span className="certificate-preview">
                    <Image
                      src={thumbnail}
                      alt={
                        certificate.alt || certificate.title || "Certificate"
                      }
                      fill
                      sizes={sizes}
                      className="object-contain"
                    />
                  </span>
                  <span className="certificate-caption">
                    <span>{certificate.title}</span>
                    <span aria-hidden="true">↗</span>
                  </span>
                </button>
              ) : (
                <span>{certificate.title}</span>
              )}
            </li>
          );
        })}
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

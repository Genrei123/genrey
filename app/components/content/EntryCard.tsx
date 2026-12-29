import Image from "next/image";
import Link from "next/link";
import type { AllProjectsQueryResult } from "@/sanity.types";
import { urlForImage } from "@/sanity/lib/utils";
import Arrow from "@/components/ui/Arrow";
import DateComponent from "./Date";
import TechnologyList from "./TechnologyList";

interface EntryCardProps {
  href: string;
  title: string;
  date?: string | null;
  coverImage?: AllProjectsQueryResult[number]["coverImage"];
  thumbnail?: { src: string; alt: string };
  excerpt?: string | null;
  technicalSummary?: string | null;
  technologies?: string[] | null;
  variant?: "work" | "writing";
  actionLabel?: string;
}

export default function EntryCard({
  href,
  title,
  date,
  coverImage,
  thumbnail,
  excerpt,
  technicalSummary,
  technologies,
  variant = "work",
  actionLabel,
}: EntryCardProps) {
  const src =
    thumbnail?.src ||
    (coverImage?.asset
      ? urlForImage(coverImage)
          ?.width(1000)
          .height(680)
          .fit("crop")
          .quality(85)
          .url()
      : undefined);
  return (
    <Link href={href} className={`entry-card entry-card-${variant}`}>
      {src && (
        <div className="entry-card-image">
          <Image
            src={src}
            alt={thumbnail?.alt || coverImage?.alt || title}
            fill
            sizes={
              variant === "writing"
                ? "(max-width: 600px) 30vw, 220px"
                : "(max-width: 700px) 90vw, 560px"
            }
            className={thumbnail ? "object-contain" : "object-cover"}
          />
        </div>
      )}
      <div className="entry-card-copy">
        {date && (
          <p className="entry-card-meta">
            <DateComponent dateString={date} />
          </p>
        )}
        <h3>
          {title}
          <Arrow />
        </h3>
        {excerpt && <p className="entry-excerpt">{excerpt}</p>}
        {technicalSummary && (
          <p className="technical-contribution">{technicalSummary}</p>
        )}
        <TechnologyList technologies={technologies} />
        <span className="entry-card-link">
          {actionLabel ||
            (variant === "writing" ? "Read post" : "View project")}
          <span aria-hidden="true">↗</span>
        </span>
      </div>
    </Link>
  );
}

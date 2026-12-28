import Link from "next/link";
import type { ReactNode } from "react";
import { type PortableTextBlock } from "next-sanity";
import Avatar from "./Avatar";
import DateComponent from "./Date";
import PortableText from "./PortableText";
import ImageCarousel from "./ImageCarousel";
import EntryHeader from "@/components/layout/EntryHeader";
import Footer from "@/components/layout/Footer";
import TechnologyList from "./TechnologyList";

interface EntryDetailViewProps {
  title: string;
  excerpt?: string | null;
  technicalSummary?: string | null;
  technologies?: string[] | null;
  author?: any;
  date?: string | null;
  content?: PortableTextBlock[] | null;
  children?: ReactNode;
  coverImage?: any;
  images?: any[] | null;
  youtube?: string | null;
  backHref: string;
  backLabel: string;
  externalLinkUrl?: string | null;
  externalLinkLabel?: string | null;
}

export default function EntryDetailView({
  title,
  excerpt,
  technicalSummary,
  technologies,
  author,
  date,
  content,
  children,
  coverImage,
  images,
  youtube,
  backHref,
  backLabel,
  externalLinkUrl,
  externalLinkLabel,
}: EntryDetailViewProps) {
  const seen = new Set<string>();
  const allImages = [
    ...(coverImage?.asset
      ? [{ _key: "cover", alt: coverImage.alt, asset: coverImage.asset }]
      : []),
    ...(images || []),
  ].filter((image) => {
    if (!image.asset) return false;
    const ref = image.asset._ref;
    if (ref && seen.has(ref)) return false;
    if (ref) seen.add(ref);
    return true;
  });

  return (
    <div className="site-page reading-page">
      <EntryHeader title={title} backHref={backHref} backLabel={backLabel} />
      <main id="page-content" className="subpage-main">
        <div className="wrap site-container article-intro">
          <Link className="text-link article-back" href={backHref}>
            ← {backLabel}
          </Link>
          {date && (
            <p className="entry-date">
              <DateComponent dateString={date} />
            </p>
          )}
          <h1>{title}</h1>
          {excerpt && <p className="article-excerpt">{excerpt}</p>}
          {(technicalSummary || !!technologies?.length) && (
            <section
              className="article-technical-profile"
              aria-label="Technical contribution"
            >
              <h2>Technical contribution</h2>
              {technicalSummary && <p>{technicalSummary}</p>}
              <TechnologyList technologies={technologies} />
            </section>
          )}
          {externalLinkUrl && (
            <a
              href={externalLinkUrl}
              className="button button-secondary btn article-external"
              target="_blank"
              rel="noreferrer noopener"
            >
              {externalLinkLabel || "Visit the project"}
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {author?.firstName && author?.lastName && (
            <div className="article-author">
              <Avatar person={author} date={date || undefined} />
            </div>
          )}
        </div>
        {allImages.length > 0 && (
          <div className="article-media site-container">
            <ImageCarousel
              images={allImages}
              youtubeUrl={youtube}
              variant="cover"
            />
          </div>
        )}
        <article className="reading-body site-container">
          {children ? (
            <div className="article-prose prose prose-invert max-w-none">
              {children}
            </div>
          ) : content?.length ? (
            <PortableText
              className="article-prose prose prose-invert max-w-none"
              value={content}
            />
          ) : null}
        </article>
      </main>
      <Footer />
    </div>
  );
}

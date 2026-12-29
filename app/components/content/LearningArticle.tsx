import Image from "next/image";
import Link from "next/link";
import { YEAR_2026_HREF, type Year2026Post } from "@/lib/year-2026";

export default function LearningArticle({ post }: { post: Year2026Post }) {
  return (
    <div className="learning-article year-learning-article">
      <p>{post.lead}</p>
      <a
        className="year-article-image"
        href={post.thumbnail.src}
        target="_blank"
        rel="noreferrer noopener"
        aria-label={`Open the full-size image for ${post.title}`}
      >
        <Image
          src={post.thumbnail.src}
          alt={post.thumbnail.alt}
          width={1350}
          height={post.imageHeight}
          sizes="(max-width: 800px) 100vw, 760px"
          quality={90}
        />
      </a>
      {post.sections.map((section) => (
        <section key={section.heading} className="learning-article-section">
          <h2>{section.heading}</h2>
          {section.paragraphs.map((paragraph) => (
            <p key={paragraph}>{paragraph}</p>
          ))}
          {section.bullets && (
            <ul>
              {section.bullets.map((bullet) => (
                <li key={bullet}>{bullet}</li>
              ))}
            </ul>
          )}
          {section.code && (
            <pre>
              <code>{section.code}</code>
            </pre>
          )}
        </section>
      ))}
      {post.resources && (
        <section className="learning-article-section">
          <h2>Project files and links</h2>
          <ul>
            {post.resources.map((resource) => (
              <li key={resource.href}>
                {resource.download ? (
                  <a href={resource.href} download>
                    {resource.label}
                  </a>
                ) : (
                  <Link href={resource.href}>{resource.label}</Link>
                )}
              </li>
            ))}
          </ul>
        </section>
      )}
      <p className="year-article-return">
        <Link href={YEAR_2026_HREF}>
          View all my 2026 projects and achievements
        </Link>
      </p>
    </div>
  );
}

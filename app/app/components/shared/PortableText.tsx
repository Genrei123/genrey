/**
 * This component uses Portable Text to render a post body.
 *
 * You can learn more about Portable Text on:
 * https://www.sanity.io/docs/block-content
 * https://github.com/portabletext/react-portabletext
 * https://portabletext.org/
 *
 */

import {
  PortableText,
  type PortableTextComponents,
  type PortableTextBlock,
} from "next-sanity";

import ResolvedLink from "@/app/components/shared/ResolvedLink";

// YouTube embed component
const YouTubeEmbed = ({ value }: { value: any }) => {
  // Extract the YouTube video ID from the URL
  const getYouTubeId = (url: string) => {
    // Handle different YouTube URL formats
    const regExp = /^.*(youtu.be\/|v\/|u\/\w\/|embed\/|watch\?v=|&v=)([^#&?]*).*/;
    const match = url.match(regExp);
    return match && match[2].length === 11 ? match[2] : null;
  };

  const videoId = value?.url ? getYouTubeId(value.url) : null;
  
  if (!videoId) {
    return <div className="text-red-500">Invalid YouTube URL</div>;
  }

  return (
    <div className="aspect-w-16 aspect-h-9 my-8 rounded-lg overflow-hidden shadow-lg">
      <iframe 
        src={`https://www.youtube.com/embed/${videoId}`}
        title="YouTube video player"
        className="w-full h-full"
        frameBorder="0"
        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
        allowFullScreen
      ></iframe>
    </div>
  );
};

export default function CustomPortableText({
  className,
  value,
}: {
  className?: string;
  value: PortableTextBlock[];
}) {
  const components: PortableTextComponents = {
    block: {
      // Normal paragraph
      normal: ({ children }) => (
        <p className="my-4 text-gray-300 leading-relaxed">{children}</p>
      ),
      // Headings — Notion-style: understated weight, hover-revealed anchor link
      h1: ({ children, value }) => (
        <h1
          id={value?._key}
          className="group relative scroll-mt-24 text-3xl font-semibold mt-10 mb-4 text-white"
        >
          <a
            href={`#${value?._key}`}
            className="absolute left-0 top-0 bottom-0 -ml-6 flex items-center opacity-0 group-hover:opacity-100 transition-opacity text-gray-600 hover:text-cyan-400"
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-4 w-4"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
              />
            </svg>
          </a>
          {children}
        </h1>
      ),
      h2: ({ children, value }) => {
        return (
          <h2
            id={value?._key}
            className="group relative scroll-mt-24 text-2xl font-semibold mt-8 mb-3 text-white"
          >
            <a
              href={`#${value?._key}`}
              className="absolute left-0 top-0 bottom-0 -ml-6 flex items-center opacity-0 group-hover:opacity-100 transition-opacity text-gray-600 hover:text-cyan-400"
            >
              <svg
                xmlns="http://www.w3.org/2000/svg"
                className="h-4 w-4"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M13.828 10.172a4 4 0 00-5.656 0l-4 4a4 4 0 105.656 5.656l1.102-1.101m-.758-4.899a4 4 0 005.656 0l4-4a4 4 0 00-5.656-5.656l-1.1 1.1"
                />
              </svg>
            </a>
            {children}
          </h2>
        );
      },
      h3: ({ children, value }) => (
        <h3
          id={value?._key}
          className="scroll-mt-24 text-xl font-semibold mt-6 mb-3 text-white"
        >
          {children}
        </h3>
      ),
      h4: ({ children }) => (
        <h4 className="text-lg font-semibold mt-5 mb-2 text-white">{children}</h4>
      ),
      // Blockquotes — Notion quotes aren't italic, just indented with a quiet rule
      blockquote: ({ children }) => (
        <blockquote className="border-l-[3px] border-gray-600 pl-4 my-6 text-gray-300">
          {children}
        </blockquote>
      ),
      // Lists
      bullet: ({ children }) => (
        <ul className="list-disc pl-6 my-4 space-y-2">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="list-decimal pl-6 my-4 space-y-2">{children}</ol>
      ),
    },
    marks: {
      // Text formatting
      strong: ({ children }) => (
        <strong className="font-bold text-cyan-300">{children}</strong>
      ),
      em: ({ children }) => (
        <em className="italic text-gray-300">{children}</em>
      ),
      code: ({ children }) => (
        <code className="bg-gray-800/80 rounded-[4px] px-[0.35em] py-[0.15em] font-mono text-[0.85em] text-cyan-300">
          {children}
        </code>
      ),
      underline: ({ children }) => (
        <span className="underline decoration-cyan-400">{children}</span>
      ),
      strike: ({ children }) => (
        <span className="line-through text-gray-500">{children}</span>
      ),
      // Links
      link: ({ children, value: link }) => {
        return <ResolvedLink link={link} className="text-cyan-400 hover:underline">{children}</ResolvedLink>;
      },
    },
    list: {
      bullet: ({ children }) => (
        <ul className="list-disc pl-6 my-4 space-y-2">{children}</ul>
      ),
      number: ({ children }) => (
        <ol className="list-decimal pl-6 my-4 space-y-2">{children}</ol>
      ),
    },
    listItem: {
      bullet: ({ children }) => (
        <li className="text-gray-300">{children}</li>
      ),
      number: ({ children }) => (
        <li className="text-gray-300">{children}</li>
      ),
    },
    // Custom types
    types: {
      // YouTube video embedding
      youtube: YouTubeEmbed,
      // Add other custom types if needed
      image: ({ value }) => {
        return (
          <div className="my-8 rounded-lg overflow-hidden shadow-lg">
            <img 
              src={value?.url} 
              alt={value?.alt || ''} 
              className="w-full h-auto"
            />
            {value?.caption && (
              <div className="text-sm text-gray-400 text-center mt-2">
                {value.caption}
              </div>
            )}
          </div>
        );
      },
    },
  };

  return (
    <div
      className={[
        "prose prose-invert prose-cyan max-w-none", 
        "prose-headings:text-white prose-p:text-gray-300",
        "prose-strong:font-bold prose-strong:text-cyan-300",
        "prose-a:text-cyan-400 prose-a:no-underline hover:prose-a:underline",
        "prose-blockquote:border-cyan-500 prose-blockquote:text-gray-400",
        "prose-code:text-cyan-400 prose-code:bg-gray-800",
        "prose-pre:bg-gray-800 prose-pre:text-gray-300",
        "prose-ol:text-gray-300 prose-ul:text-gray-300",
        "prose-li:text-gray-300",
        className
      ]
        .filter(Boolean)
        .join(" ")}
    >
      <PortableText components={components} value={value} />
    </div>
  );
}
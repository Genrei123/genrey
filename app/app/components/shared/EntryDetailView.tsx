import { type PortableTextBlock } from "next-sanity";
import Avatar from "@/app/components/shared/Avatar";
import PortableText from "@/app/components/shared/PortableText";
import ImageCarousel from "@/app/components/shared/ImageCarousel";
import EntryHeader from "@/app/components/shared/EntryHeader";
import Footer from "@/app/components/shared/Footer";

interface EntryDetailViewProps {
  title: string;
  excerpt?: string | null;
  author?: any;
  date?: string | null;
  content?: PortableTextBlock[] | null;
  coverImage?: any;
  images?: any[] | null;
  youtube?: string | null;
  backHref: string;
  backLabel: string;
}

/**
 * Shared reading layout for post and project detail pages. Both entry types
 * render through this component so a UI change here applies to both at once.
 */
export default function EntryDetailView({
  title,
  excerpt,
  author,
  date,
  content,
  coverImage,
  images,
  youtube,
  backHref,
  backLabel,
}: EntryDetailViewProps) {
  // Merge coverImage as the first slide, followed by any extra images
  const seenRefs = new Set<string>();
  const allImages = [
    ...(coverImage?.asset ? [{ _key: "cover", alt: coverImage.alt, asset: coverImage.asset }] : []),
    ...(images ?? []),
  ]
    .filter((img) => img.asset)
    .filter((img) => {
      // The cover image is sometimes also included in the images array —
      // skip repeats so the carousel doesn't show the same photo twice.
      const ref = img.asset?._ref;
      if (!ref) return true;
      if (seenRefs.has(ref)) return false;
      seenRefs.add(ref);
      return true;
    });

  return (
    <div className="bg-gradient-to-b from-[#0a192f] via-[#0a192f] to-gray-900 text-gray-300 min-h-screen">
      <EntryHeader title={title} backHref={backHref} backLabel={backLabel} />

      <main className="pt-16">
        {allImages.length > 0 && (
          <ImageCarousel images={allImages} youtubeUrl={youtube} variant="cover" />
        )}

        <div className="justify-center container mx-auto px-4 my-12 lg:my-24 grid gap-12">
          <div>
            <div className="pb-6 grid gap-6 mb-6 border-b border-gray-700">
              <div className="max-w-3xl flex flex-col gap-6">
                <h2 className="text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-7xl">
                  {title}
                </h2>
                {excerpt && (
                  <p className="text-lg text-gray-300">{excerpt}</p>
                )}
              </div>
              <div className="max-w-3xl flex gap-4 items-center">
                {author?.firstName && author?.lastName && (
                  <Avatar person={author} date={date ?? undefined} />
                )}
              </div>
            </div>

            <article className="gap-8 grid max-w-4xl">
              {content?.length ? (
                <PortableText
                  className="max-w-2xl text-gray-300 prose prose-invert prose-cyan"
                  value={content}
                />
              ) : null}
            </article>
          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}

import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { type PortableTextBlock } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { postPagesSlugs, postQuery } from "@/sanity/lib/queries";
import { resolveOpenGraphImage } from "@/sanity/lib/utils";
import EntryDetailView from "@/components/content/EntryDetailView";
import LearningArticle from "@/components/content/LearningArticle";
import { localPostSlugs } from "@/lib/posts";
import {
  getYear2026Post,
  year2026Posts,
  YEAR_2026_HREF,
} from "@/lib/year-2026";

type Props = {
  params: Promise<{ slug: string }>;
};

/**
 * Generate the static params for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-static-params
 */
export async function generateStaticParams() {
  const { data } = await sanityFetch({
    query: postPagesSlugs,
    // Use the published perspective in generateStaticParams
    perspective: "published",
    stega: false,
  });
  return [
    ...year2026Posts.map((post) => ({ slug: post.slug })),
    ...(data || []).filter((post) => !localPostSlugs.has(post.slug)),
  ];
}

/**
 * Generate metadata for the page.
 * Learn more: https://nextjs.org/docs/app/api-reference/functions/generate-metadata#generatemetadata-function
 */
export async function generateMetadata(
  props: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const localPost = getYear2026Post(params.slug);
  if (localPost) {
    return {
      title: localPost.title,
      description: localPost.excerpt,
      authors: [{ name: "Genrey O. Cristobal" }],
      alternates: { canonical: `/posts/${localPost.slug}` },
      openGraph: {
        type: "article",
        title: localPost.title,
        description: localPost.excerpt,
        publishedTime: localPost.date,
        images: [
          {
            url: localPost.thumbnail.src,
            width: 1350,
            height: localPost.imageHeight,
            alt: localPost.thumbnail.alt,
          },
        ],
      },
    };
  }
  const { data: post } = await sanityFetch({
    query: postQuery,
    params,
    // Metadata should never contain stega
    stega: false,
  });
  const previousImages = (await parent).openGraph?.images || [];
  const ogImage = resolveOpenGraphImage(post?.coverImage);

  return {
    authors:
      post?.author?.firstName && post?.author?.lastName
        ? [{ name: `${post.author.firstName} ${post.author.lastName}` }]
        : [],
    title: post?.title,
    description: post?.excerpt,
    openGraph: {
      images: ogImage ? [ogImage, ...previousImages] : previousImages,
    },
  } satisfies Metadata;
}

export default async function PostPage(props: Props) {
  const params = await props.params;
  const localPost = getYear2026Post(params.slug);
  if (localPost) {
    return (
      <EntryDetailView
        title={localPost.title}
        excerpt={localPost.excerpt}
        date={localPost.date}
        backHref={YEAR_2026_HREF}
        backLabel="2026 collection"
      >
        <LearningArticle post={localPost} />
      </EntryDetailView>
    );
  }
  const [{ data: post }] = await Promise.all([
    sanityFetch({ query: postQuery, params }),
  ]);

  if (!post?._id) {
    return notFound();
  }

  return (
    <EntryDetailView
      title={post.title}
      excerpt={post.excerpt}
      author={post.author}
      date={post.date}
      content={post.content as PortableTextBlock[]}
      coverImage={post.coverImage}
      images={post.images}
      youtube={post.youtube}
      backHref="/#blog"
      backLabel="All Posts"
    />
  );
}

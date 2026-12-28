import type { Metadata, ResolvingMetadata } from "next";
import { notFound } from "next/navigation";
import { type PortableTextBlock } from "next-sanity";
import { sanityFetch } from "@/sanity/lib/live";
import { projectPagesSlugs, projectQuery } from "@/sanity/lib/queries";
import { resolveOpenGraphImage } from "@/sanity/lib/utils";
import EntryDetailView from "@/components/content/EntryDetailView";
import { getProjectTechnicalProfile } from "@/lib/technical-profile";

type Props = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const { data } = await sanityFetch({
    query: projectPagesSlugs,
    perspective: "published",
    stega: false,
  });
  return data;
}

export async function generateMetadata(
  props: Props,
  parent: ResolvingMetadata,
): Promise<Metadata> {
  const params = await props.params;
  const { data: project } = await sanityFetch({
    query: projectQuery,
    params,
    stega: false,
  });
  const previousImages = (await parent).openGraph?.images || [];
  const ogImage = resolveOpenGraphImage(project?.coverImage);

  return {
    authors:
      project?.author?.firstName && project?.author?.lastName
        ? [{ name: `${project.author.firstName} ${project.author.lastName}` }]
        : [],
    title: project?.title,
    description: project?.excerpt,
    openGraph: {
      images: ogImage ? [ogImage, ...previousImages] : previousImages,
    },
  } satisfies Metadata;
}

export default async function ProjectPage(props: Props) {
  const params = await props.params;
  const [{ data: project }] = await Promise.all([
    sanityFetch({ query: projectQuery, params }),
  ]);

  if (!project?._id) {
    return notFound();
  }

  return (
    <EntryDetailView
      title={project.title}
      excerpt={project.excerpt}
      {...getProjectTechnicalProfile(project)}
      author={project.author}
      date={project.date}
      content={project.content as PortableTextBlock[]}
      coverImage={project.coverImage}
      images={project.images}
      youtube={project.youtube}
      externalLinkUrl={project.externalLinkUrl}
      externalLinkLabel={project.externalLinkLabel}
      backHref="/projects"
      backLabel="All Projects"
    />
  );
}

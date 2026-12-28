import type { AllPostsQueryResult } from "@/sanity.types";

export type PostSummary = Pick<
  AllPostsQueryResult[number],
  "_id" | "title" | "slug" | "date" | "excerpt"
> & {
  coverImage?: AllPostsQueryResult[number]["coverImage"];
  thumbnail?: { src: string; alt: string };
};

// This learning journal lives in the repository with the owner's graph assets.
// The other blog entries continue to come from Sanity.
export const neuralNetworksPost = {
  _id: "local-learning-neural-networks-from-scratch",
  slug: "learning-neural-networks-from-scratch",
  title: "Learning neural networks by building a computation graph",
  date: "2026-12-28",
  excerpt:
    "My current focus: forward propagation, backpropagation, and building my own neural networks, inspired by Andrej Karpathy. I’m making the calculations visible through a computation-graph viewer.",
  thumbnail: {
    src: "/images/blog/neural-network-operations.png",
    alt: "A two-input forward pass: weighted inputs combine with a bias, then sigmoid produces 0.5.",
  },
} satisfies PostSummary;

export const NEURAL_NETWORKS_POST_HREF = `/posts/${neuralNetworksPost.slug}`;

export function withLocalPosts(posts: PostSummary[]): PostSummary[] {
  return [
    neuralNetworksPost,
    ...posts.filter((post) => post.slug !== neuralNetworksPost.slug),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

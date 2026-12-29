import type { AllPostsQueryResult } from "@/sanity.types";
import { year2026Posts } from "./year-2026";

export type PostSummary = Pick<
  AllPostsQueryResult[number],
  "_id" | "title" | "slug" | "date" | "excerpt"
> & {
  coverImage?: AllPostsQueryResult[number]["coverImage"];
  thumbnail?: { src: string; alt: string };
};

// Learning journals live with the owner's source assets. Existing CMS posts
// continue to come from Sanity and are merged without duplicate slugs.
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

export const localPosts: PostSummary[] = [...year2026Posts, neuralNetworksPost];
export const localPostSlugs = new Set(localPosts.map((post) => post.slug));

export const year2026Achievements = [
  ...year2026Posts.filter((post) => post.kind === "Technical"),
  {
    ...neuralNetworksPost,
    thumbnail: {
      src: "/images/2026/neural-networks.png",
      alt: "The original forward-pass graph, Python Value class, and selected nodes from the larger graph viewer.",
    },
  },
  ...year2026Posts.filter((post) => post.kind === "Personal"),
];

export function withLocalPosts(posts: PostSummary[]): PostSummary[] {
  return [
    ...localPosts,
    ...posts.filter((post) => !localPostSlugs.has(post.slug)),
  ].sort((a, b) => Date.parse(b.date) - Date.parse(a.date));
}

import type { Metadata } from "next";
import EntryDetailView from "@/components/content/EntryDetailView";
import { neuralNetworksPost } from "@/lib/posts";
import NeuralNetworksArticle from "./_sections/NeuralNetworksArticle";

export const metadata: Metadata = {
  title: neuralNetworksPost.title,
  description: neuralNetworksPost.excerpt,
  authors: [{ name: "Genrey O. Cristobal" }],
  openGraph: {
    type: "article",
    title: neuralNetworksPost.title,
    description: neuralNetworksPost.excerpt,
  },
};

export default function NeuralNetworksPost() {
  return (
    <EntryDetailView
      title={neuralNetworksPost.title}
      excerpt={neuralNetworksPost.excerpt}
      date={neuralNetworksPost.date}
      backHref="/#blog"
      backLabel="All posts"
    >
      <NeuralNetworksArticle />
    </EntryDetailView>
  );
}

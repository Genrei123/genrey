import EntryCard from "@/components/content/EntryCard";
import type { PostSummary } from "@/lib/posts";

export function PostViewer({ data }: { data: PostSummary[] }) {
  return (
    <div id="writing-list" className="writing-list">
      {data.map((post) => (
        <EntryCard
          key={post._id}
          href={`/posts/${post.slug}`}
          title={post.title}
          date={post.date}
          coverImage={post.coverImage}
          thumbnail={post.thumbnail}
          excerpt={post.excerpt}
          variant="writing"
        />
      ))}
    </div>
  );
}

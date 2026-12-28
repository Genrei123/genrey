import type { AllPostsQueryResult } from "@/sanity.types";
import SectionHeading from "@/components/layout/SectionHeading";
import { PostViewer } from "./PostViewer";
import { withLocalPosts } from "@/lib/posts";

export function AllPosts({ data }: { data: AllPostsQueryResult }) {
  return (
    <section id="blog" className="resume-section writing-section">
      <div className="site-container">
        <SectionHeading title="Blog" />
        <PostViewer data={withLocalPosts(data)} />
      </div>
    </section>
  );
}

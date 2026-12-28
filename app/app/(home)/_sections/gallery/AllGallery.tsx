import type { AllGalleryImagesQueryResult } from "@/sanity.types";
import SectionHeading from "@/components/layout/SectionHeading";
import { GalleryViewer } from "./GalleryViewer";

export function AllGallery({ data }: { data: AllGalleryImagesQueryResult }) {
  if (!data?.length) return null;
  return (
    <section id="gallery" className="resume-section gallery-section">
      <div className="site-container">
        <SectionHeading title="Gallery" />
        <GalleryViewer data={data} />
      </div>
    </section>
  );
}

import { allGalleryImagesQuery } from "@/sanity/lib/queries";
import { GalleryViewer } from "./GalleryViewer";
import { sanityFetch } from "@/sanity/lib/live";

export const AllGallery = async () => {
  const { data } = await sanityFetch({
    query: allGalleryImagesQuery,
  });

  if (!data || data.length === 0) {
    return <div>No gallery images available.</div>;
  }

  return (
    <div>
      <p className="mt-2 text-lg leading-8 text-gray-300 italic">
        “To my Family and Friends, the purpose on why we should excel.”
      </p>
      <div className="mt-6">
        <GalleryViewer data={data} />
      </div>
    </div>
  );
};
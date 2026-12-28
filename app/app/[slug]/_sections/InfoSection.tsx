import { type PortableTextBlock } from "next-sanity";

import PortableText from "@/components/content/PortableText";
import { InfoSection } from "@/sanity.types";

type InfoProps = {
  block: InfoSection;
  index: number;
};

export default function CTA({ block }: InfoProps) {
  return (
    <div className="wrap site-container my-12">
      <div className="max-w-3xl">
        {block?.heading && (
          <h2 className="text-2xl md:text-3xl lg:text-4xl font-bold">
            {block.heading}
          </h2>
        )}
        {block?.subheading && (
          <span className="block mt-4 mb-8 text-lg text-gray-400">
            {block.subheading}
          </span>
        )}
        <div className="mt-4">
          {block?.content?.length && (
            <PortableText
              className=""
              value={block.content as PortableTextBlock[]}
            />
          )}
        </div>
      </div>
    </div>
  );
}

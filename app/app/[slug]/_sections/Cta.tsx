import { Suspense } from "react";

import ResolvedLink from "@/components/content/ResolvedLink";
import { CallToAction } from "@/sanity.types";

type CtaProps = {
  block: CallToAction;
  index: number;
};

export default function CTA({ block }: CtaProps) {
  return (
    <div className="wrap site-container my-12">
      <div className="bg-white/[0.03] border border-white/10 rounded-lg max-w-3xl">
        <div className="px-12 py-12 flex flex-col gap-6">
          <div className="max-w-xl flex flex-col gap-3">
            <h2 className="text-3xl font-medium tracking-tight text-white sm:text-4xl">
              {block.heading}
            </h2>
            <p className="text-lg leading-8 text-gray-400">{block.text}</p>
          </div>

          <Suspense fallback={null}>
            <div className="flex items-center gap-x-6 lg:mt-0 lg:flex-shrink-0">
              <ResolvedLink
                link={block.link}
                className="button button-primary btn"
              >
                {block.buttonText}
              </ResolvedLink>
            </div>
          </Suspense>
        </div>
      </div>
    </div>
  );
}

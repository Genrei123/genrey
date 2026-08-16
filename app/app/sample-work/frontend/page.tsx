import type { Metadata } from "next";
import StorefrontDemo from "@/app/components/SampleWork/StorefrontDemo";

export const metadata: Metadata = {
  title: "Sample Work — Frontend",
};

export default function SampleWorkFrontendPage() {
  return <StorefrontDemo />;
}

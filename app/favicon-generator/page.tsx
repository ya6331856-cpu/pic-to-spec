import type { Metadata } from "next";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";
import ImageUtilityTool from "@/components/ImageUtilityTool";

export const metadata: Metadata = {
  title: "Favicon Generator – Create favicon.ico Online | PicToSpec",
  description:
    "Create a favicon.ico from a PNG, JPG or WebP image online. Download one 256 × 256 PNG-backed icon, generated in your browser without uploading your image.",
  alternates: { canonical: "/favicon-generator" },
  openGraph: {
    title: "Favicon Generator: Create favicon.ico from an Image | PicToSpec",
    description:
      "Turn a PNG, JPG or WebP image into a single 256 × 256 PNG-backed favicon.ico file with local browser processing.",
    type: "website",
    url: "https://pictospec.com/favicon-generator",
  },
  twitter: {
    card: "summary",
    title: "Free Favicon Generator – Create favicon.ico | PicToSpec",
    description:
      "Create a 256 × 256 PNG-backed favicon.ico from a PNG, JPG or WebP image in your browser.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/favicon-generator"
        name="Favicon Generator from PNG, JPG and WebP"
        description="Create a single 256 × 256 PNG-backed favicon.ico from a PNG, JPG or WebP source image. The image is fitted inside a transparent square canvas and processed in the browser."
        applicationCategory="UtilitiesApplication"
        features={[
          "Create a favicon.ico from PNG, JPG or WebP",
          "Accept source images up to 25 MB",
          "Fit the full image inside a 256 × 256 transparent canvas without cropping",
          "Generate one PNG-backed ICO image entry",
          "Process the source image locally in the browser",
        ]}
      />
      <ImageUtilityTool kind="favicon" />
      <ToolKnowledgeGuide tool="favicon-generator" />
    </>
  );
}

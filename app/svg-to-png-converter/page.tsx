import type { Metadata } from "next";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";
import ImageUtilityTool from "@/components/ImageUtilityTool";

export const metadata: Metadata = {
  title: "SVG to PNG Converter Online – PNG & JPG | PicToSpec",
  description:
    "Convert pasted SVG code to PNG or JPG online. Browser-based filtering blocks scripts and external links; no SVG upload or server-side image processing.",
  alternates: { canonical: "/svg-to-png-converter" },
  openGraph: {
    title: "Free SVG to PNG / JPG Converter | PicToSpec",
    description:
      "Paste SVG markup and convert it to a downloadable PNG or JPG image in your browser. Active content and external resource links are filtered.",
    type: "website",
    url: "https://pictospec.com/svg-to-png-converter",
  },
  twitter: {
    card: "summary",
    title: "SVG to PNG Converter Online | PicToSpec",
    description:
      "Convert pasted SVG code to PNG or JPG with browser-based processing and SVG safety checks.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/svg-to-png-converter"
        name="SVG to PNG and JPG Converter"
        description="Convert pasted SVG markup to a PNG or JPG raster image in the browser. The tool filters active and external content; it does not accept direct SVG file uploads or custom output dimensions."
        applicationCategory="UtilitiesApplication"
        features={[
          "Convert pasted SVG markup to PNG or JPG",
          "Accept SVG source text up to 5 MB",
          "Filter scripts, embedded HTML, unsafe attributes and external resource links",
          "Rasterize in a browser canvas with a 4096-pixel maximum longest edge",
          "Download a raster image without uploading SVG markup to a PicToSpec processing server",
        ]}
      />
      <ImageUtilityTool kind="svg" />
      <ToolKnowledgeGuide tool="svg-to-png-converter" />
    </>
  );
}

import type { Metadata } from "next";
import ImageToolGuide from "@/components/ImageToolGuide";
import BackgroundRemoverTool from "@/components/BackgroundRemoverTool";
import ToolStructuredData from "@/components/ToolStructuredData";

export const metadata: Metadata = {
  title: "Free AI Background Remover – Remove Image Background Online",
  description:
    "Remove the background from a JPG, PNG or WebP image with browser-based AI. Download a transparent PNG or choose a white, grey or black background.",
  alternates: { canonical: "/background-remover" },
  openGraph: {
    title: "Free AI Background Remover – Transparent PNG | PicToSpec",
    description:
      "Remove photo backgrounds online in your browser. Preview the cutout and download a transparent PNG or a solid-background image.",
    type: "website",
    url: "https://pictospec.com/background-remover",
  },
  twitter: {
    card: "summary",
    title: "Free AI Background Remover | PicToSpec",
    description:
      "Remove a photo background from JPG, PNG or WebP and create a transparent PNG in your browser.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/background-remover"
        name="Free AI Background Remover Online"
        description="Remove the background from a JPG, PNG or WebP image using an AI model in the browser. Preview and download a transparent PNG or place the cutout on a white, light grey or black background."
        applicationCategory="UtilitiesApplication"
        features={[
          "Remove backgrounds from JPG, PNG and WebP images",
          "Create a transparent PNG",
          "Choose white, light grey or black output backgrounds",
          "Preview the original image and processed result",
          "Process images locally in the browser",
          "Support images up to 25 MB, subject to device capability",
        ]}
      />
      <BackgroundRemoverTool />
      <ImageToolGuide tool="background-remover" />
    </>
  );
}

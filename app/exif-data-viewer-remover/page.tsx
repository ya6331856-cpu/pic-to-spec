import type { Metadata } from "next";
import ImageToolGuide from "@/components/ImageToolGuide";
import ImageBatchTools from "@/components/ImageBatchTools";
import ToolStructuredData from "@/components/ToolStructuredData";

export const metadata: Metadata = {
  title: "EXIF Data Viewer & Remover – View and Clean Photo Metadata",
  description:
    "View common EXIF data in JPEG photos, including camera and date fields. Re-encode JPG, PNG or WebP images to remove metadata supported by browser canvas.",
  alternates: { canonical: "/exif-data-viewer-remover" },
  openGraph: {
    title: "EXIF Data Viewer & Photo Metadata Remover | PicToSpec",
    description:
      "Inspect common JPEG EXIF details and create a re-encoded image with supported metadata removed, directly in your browser.",
    type: "website",
    url: "https://pictospec.com/exif-data-viewer-remover",
  },
  twitter: {
    card: "summary",
    title: "EXIF Data Viewer & Remover | PicToSpec",
    description:
      "Check common JPEG camera and date metadata, then re-encode an image to remove metadata supported by browser canvas.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/exif-data-viewer-remover"
        name="EXIF Data Viewer and Photo Metadata Remover"
        description="Inspect common camera and date EXIF fields in JPEG images and re-encode JPG, PNG and WebP images in the browser to remove metadata supported by browser canvas."
        applicationCategory="UtilitiesApplication"
        features={[
          "Inspect common EXIF camera and date fields in JPEG files",
          "Re-encode JPG, PNG and WebP images",
          "Download a processed copy with supported metadata removed",
          "Process images locally in the browser",
          "Support images up to 20 MB",
          "Apply a 40-megapixel processing safety limit",
        ]}
      />
      <ImageBatchTools mode="exif" />
      <ImageToolGuide tool="exif-data-viewer-remover" />
    </>
  );
}

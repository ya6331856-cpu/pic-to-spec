import type { Metadata } from "next";
import ExamPhotoSignatureGuide from "@/components/ExamPhotoSignatureGuide";
import { getExamPhotoGuide } from "@/lib/exam-photo-guides";

export const metadata: Metadata = {
  title: "SSC 2026 Photo & Signature Upload Rules – Notice Example",
  description: "Read the SSC Stenographer Grade C LDEC 2026 notice-specific live-photo and signature upload rules, including JPG file size and signature dimensions.",
  alternates: { canonical: "/ssc-photo-signature-size" },
  openGraph: {
    title: "SSC 2026 Photo & Signature Requirements | PicToSpec",
    description: "A reference to the November 26, 2026 SSC Stenographer Grade C LDEC notice, not a universal SSC size chart.",
    type: "article",
    url: "https://pictospec.com/ssc-photo-signature-size",
  },
};

export default function SscPhotoSignaturePage() {
  const guide = getExamPhotoGuide("ssc-photo-signature-size");
  if (!guide) return null;
  return <ExamPhotoSignatureGuide guide={guide} />;
}

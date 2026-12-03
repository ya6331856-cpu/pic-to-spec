import type { Metadata } from "next";
import ExamPhotoSignatureGuide from "@/components/ExamPhotoSignatureGuide";
import { getExamPhotoGuide } from "@/lib/exam-photo-guides";

export const metadata: Metadata = {
  title: "SSC Stenographer LDEC 2026 Photo & Signature Rules",
  description: "Check the November 26, 2026 SSC Stenographer Grade C LDEC notice for live-photo instructions and the JPG signature file-size and dimension rules.",
  alternates: { canonical: "/ssc-photo-signature-size" },
  openGraph: {
    title: "SSC Stenographer 2026 Photo & Signature Rules | PicToSpec",
    description: "A notice-specific guide to SSC Stenographer Grade C LDEC 2026 requirements, not a universal SSC size chart.",
    type: "article",
    url: "https://pictospec.com/ssc-photo-signature-size",
  },
};

export default function SscPhotoSignaturePage() {
  const guide = getExamPhotoGuide("ssc-photo-signature-size");
  if (!guide) return null;
  return <ExamPhotoSignatureGuide guide={guide} />;
}

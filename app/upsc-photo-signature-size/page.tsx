import type { Metadata } from "next";
import ExamPhotoSignatureGuide from "@/components/ExamPhotoSignatureGuide";
import { getExamPhotoGuide } from "@/lib/exam-photo-guides";

export const metadata: Metadata = {
  title: "UPSC ESE 2027 Photo & Signature Size and KB Rules",
  description: "Check the UPSC Engineering Services Examination 2027 notice requirements for JPG photo and signature file sizes, live photo capture and signature format.",
  alternates: { canonical: "/upsc-photo-signature-size" },
  openGraph: {
    title: "UPSC ESE 2027 Photo & Signature Requirements | PicToSpec",
    description: "A notice-specific guide to UPSC ESE 2027 photo and signature upload instructions.",
    type: "article",
    url: "https://pictospec.com/upsc-photo-signature-size",
  },
};

export default function UpscPhotoSignaturePage() {
  const guide = getExamPhotoGuide("upsc-photo-signature-size");
  if (!guide) return null;
  return <ExamPhotoSignatureGuide guide={guide} />;
}

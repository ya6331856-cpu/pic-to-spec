import type { Metadata } from "next";
import ExamPhotoSignatureGuide from "@/components/ExamPhotoSignatureGuide";
import { getExamPhotoGuide } from "@/lib/exam-photo-guides";

export const metadata: Metadata = {
  title: "GATE 2027 Photo & Signature Size, KB and Pixel Rules",
  description: "Check official GATE 2027 photo and signature dimensions, file-size limits, aspect ratios, background and handwriting rules from IIT Madras.",
  alternates: { canonical: "/gate-photo-signature-size" },
  openGraph: {
    title: "GATE 2027 Photo & Signature Requirements | PicToSpec",
    description: "A cycle-specific reference to IIT Madras photo and signature upload rules for GATE 2027.",
    type: "article",
    url: "https://pictospec.com/gate-photo-signature-size",
  },
};

export default function GatePhotoSignaturePage() {
  const guide = getExamPhotoGuide("gate-photo-signature-size");
  if (!guide) return null;
  return <ExamPhotoSignatureGuide guide={guide} />;
}

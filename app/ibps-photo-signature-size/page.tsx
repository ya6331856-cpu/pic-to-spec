import type { Metadata } from "next";
import ExamPhotoSignatureGuide from "@/components/ExamPhotoSignatureGuide";
import { getExamPhotoGuide } from "@/lib/exam-photo-guides";

export const metadata: Metadata = {
  title: "IBPS RRB XV 2026 Photo, Signature & Thumb Size",
  description: "Review IBPS CRP-RRB XV 2026–27 photo, signature, thumb impression and handwritten declaration file-size and preferred pixel requirements.",
  alternates: { canonical: "/ibps-photo-signature-size" },
  openGraph: {
    title: "IBPS RRB XV 2026 Upload Requirements | PicToSpec",
    description: "A cycle-specific reference for IBPS RRB XV photograph, signature and supporting image files.",
    type: "article",
    url: "https://pictospec.com/ibps-photo-signature-size",
  },
};

export default function IbpsPhotoSignaturePage() {
  const guide = getExamPhotoGuide("ibps-photo-signature-size");
  if (!guide) return null;
  return <ExamPhotoSignatureGuide guide={guide} />;
}

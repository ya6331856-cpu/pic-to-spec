import type { Metadata } from "next";
import { examPhotoGuides } from "@/lib/exam-photo-guides";

export const metadata: Metadata = {
  title: "Exam Photo & Signature Size Guides: SSC, UPSC, IBPS, GATE",
  description: "Find notice-specific photo, signature and document upload requirements for current SSC, UPSC, IBPS and GATE exam cycles, with official source links.",
  alternates: { canonical: "/exam-photo-signature-guides" },
  openGraph: {
    title: "India Exam Photo & Signature Size Guides | PicToSpec",
    description: "Cycle-specific photo and signature upload references for SSC, UPSC, IBPS and GATE applications.",
    type: "website",
    url: "https://pictospec.com/exam-photo-signature-guides",
  },
};

export default function ExamPhotoSignatureGuidesPage() {
  const schema = {
    "@context": "https://schema.org",
    "@type": "CollectionPage",
    name: "Exam Photo and Signature Size Guides",
    url: "https://pictospec.com/exam-photo-signature-guides",
    description: "Notice-specific photo and signature upload references for Indian exam applications.",
    hasPart: examPhotoGuides.map((guide) => ({
      "@type": "WebPage",
      name: guide.title,
      url: "https://pictospec.com/" + guide.slug,
    })),
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="seo-page" style={{ maxWidth: 980, margin: "36px auto 76px", padding: "0 20px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, marginBottom: 20 }}><a href="/">Home</a> <span aria-hidden="true">›</span> <span aria-current="page">Exam photo &amp; signature guides</span></nav>
        <p className="kicker">INDIA EXAM APPLICATION REFERENCES</p>
        <h1>Photo and signature size guides for Indian exams</h1>
        <p className="lead">Find official, cycle-specific instructions for exam photographs, signatures and supporting upload files. Each guide links to its source notice and separates file size, pixel dimensions, aspect ratio and visual requirements.</p>
        <p className="note"><strong>Important:</strong> There is no single photo or signature size that works for every exam. Requirements can change between recruitment cycles. Always read the official notice and the live application portal for your exact exam before uploading.</p>
        <h2>Choose your examination</h2>
        <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(230px, 1fr))", gap: 14, margin: "20px 0 28px" }}>
          {examPhotoGuides.map((guide) => (
            <article key={guide.slug} style={{ border: "1px solid #dfe8e2", borderRadius: 12, padding: 16, background: "#fff" }}>
              <p className="kicker">{guide.cycle}</p>
              <h2 style={{ fontSize: 19, lineHeight: 1.3, marginTop: 8 }}>{guide.shortName}</h2>
              <p>{guide.intro}</p>
              <a href={"/" + guide.slug}>Read official requirement summary →</a>
            </article>
          ))}
        </div>
        <h2>Prepare your files with PicToSpec</h2>
        <ul>
          <li><a href="/resize-photo-for-online-form">Resize Photo for Online Forms</a> — set width and height in pixels.</li>
          <li><a href="/compress-image-to-50kb">Compress Image to 50KB</a> — target a maximum file size where the exam notice specifies one.</li>
          <li><a href="/signature-resizer">Signature Resizer</a> — adjust a signature image and inspect readability.</li>
          <li><a href="/formrule-ai">FormRule AI</a> — extract possible upload rules from a notice, then review every suggested value against the original.</li>
        </ul>
        <h2>How to use these guides safely</h2>
        <ol>
          <li>Select the exact exam name and recruitment cycle, not just the exam board.</li>
          <li>Open the linked official notice and scan the full upload instructions, including file type and any live photo or camera-capture steps.</li>
          <li>Compare the official requirements with your image's pixel dimensions, file size, aspect ratio and appearance.</li>
          <li>Resize or compress only the values that need adjustment. Do not stretch a face or signature simply to force a match.</li>
          <li>Reopen the downloaded file and confirm it is readable before submitting it to the official portal.</li>
        </ol>
        <p className="note">PicToSpec is an independent image-preparation tool, not an exam authority or application portal. Preparing a file here does not guarantee acceptance by SSC, UPSC, IBPS, GATE or any other organisation.</p>
        <p><a href="/resources">Browse all PicToSpec guides and resources</a></p>
      </main>
    </>
  );
}

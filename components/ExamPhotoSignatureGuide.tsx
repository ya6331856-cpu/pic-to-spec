import type { ExamPhotoGuide } from "@/lib/exam-photo-guides";

type Props = {
  guide: ExamPhotoGuide;
};

function RequirementTable({ title, rows }: { title: string; rows: ExamPhotoGuide["photo"] }) {
  return (
    <section>
      <h2>{title}</h2>
      <div style={{ overflowX: "auto", margin: "14px 0 22px" }}>
        <table style={{ width: "100%", minWidth: 560, borderCollapse: "collapse", fontSize: 14 }}>
          <thead>
            <tr>
              {["Item", "Official requirement", "Notes"].map((heading) => (
                <th key={heading} scope="col" style={{ textAlign: "left", padding: 12, borderBottom: "2px solid #dce6df", background: "#f4f8f5" }}>{heading}</th>
              ))}
            </tr>
          </thead>
          <tbody>
            {rows.map((row) => (
              <tr key={row.item}>
                <th scope="row" style={{ textAlign: "left", verticalAlign: "top", padding: 12, borderBottom: "1px solid #e5ece7" }}>{row.item}</th>
                <td style={{ verticalAlign: "top", padding: 12, borderBottom: "1px solid #e5ece7", fontWeight: 650 }}>{row.requirement}</td>
                <td style={{ verticalAlign: "top", padding: 12, borderBottom: "1px solid #e5ece7" }}>{row.notes || "—"}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </section>
  );
}

export default function ExamPhotoSignatureGuide({ guide }: Props) {
  const url = `https://pictospec.com/${guide.slug}`;
  const schema = {
    "@context": "https://schema.org",
    "@type": "WebPage",
    "@id": `${url}#webpage`,
    url,
    name: guide.title,
    description: guide.intro,
    dateModified: "2026-12-04",
    inLanguage: "en-IN",
    isPartOf: { "@id": "https://pictospec.com/#website" },
    breadcrumb: {
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: "https://pictospec.com/" },
        { "@type": "ListItem", position: 2, name: "Exam photo and signature guides", item: "https://pictospec.com/exam-photo-signature-guides" },
        { "@type": "ListItem", position: 3, name: guide.shortName, item: url }
      ]
    }
  };

  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="seo-page" style={{ maxWidth: 980, margin: "36px auto 76px", padding: "0 20px" }}>
        <nav aria-label="Breadcrumb" style={{ fontSize: 13, marginBottom: 20 }}>
          <a href="/">Home</a> <span aria-hidden="true">›</span> <a href="/exam-photo-signature-guides">Exam photo &amp; signature guides</a> <span aria-hidden="true">›</span> <span aria-current="page">{guide.shortName}</span>
        </nav>
        <p className="kicker">INDIA EXAM APPLICATION GUIDE · LAST CHECKED {guide.updated.toUpperCase()}</p>
        <h1>{guide.title}</h1>
        <p className="lead">{guide.intro}</p>
        <p className="note"><strong>Scope:</strong> {guide.noticeScope} <strong>Important:</strong> {guide.importantNote}</p>

        <h2>Photograph requirements</h2>
        <RequirementTable title="Photo file and appearance rules" rows={guide.photo} />
        <RequirementTable title="Signature requirements" rows={guide.signature} />
        {guide.additional?.length ? <RequirementTable title="Other files in this application" rows={guide.additional} /> : null}

        <section>
          <h2>How to prepare the files</h2>
          <ol>{guide.workflow.map((step) => <li key={step}>{step}</li>)}</ol>
        </section>

        <section>
          <h2>Common mistakes to avoid</h2>
          <ul>{guide.mistakes.map((mistake) => <li key={mistake}>{mistake}</li>)}</ul>
        </section>

        <section>
          <h2>PicToSpec tools for preparing application images</h2>
          <p>Use these tools to adjust the file only after you have checked the official notice. They can help with pixel dimensions and file size, but they cannot verify your identity, confirm that a signature is authentic or guarantee acceptance by an exam portal.</p>
          <ul>
            <li><a href="/resize-photo-for-online-form">Resize Photo for Online Forms</a> — set the required pixel width and height.</li>
            <li><a href="/compress-image-to-50kb">Compress Image to 50KB or a custom KB limit</a> — reduce a file when the notice gives a maximum size.</li>
            <li><a href="/signature-resizer">Signature Resizer</a> — resize a scanned signature while checking its readability.</li>
            <li><a href="/formrule-ai">FormRule AI</a> — extract possible photo and signature rules from a notice or screenshot; review every extracted value manually.</li>
          </ul>
        </section>

        <section>
          <h2>Frequently asked questions</h2>
          {guide.faqs.map((faq) => (
            <details key={faq.question} style={{ margin: "10px 0", padding: "12px 14px", border: "1px solid #e1e9e3", borderRadius: 10 }}>
              <summary style={{ cursor: "pointer", fontWeight: 700 }}>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>

        <section>
          <h2>Official sources</h2>
          <p>Use the original notice as the final authority. The values above are a reading aid, not a replacement for the current application portal.</p>
          <ul>{guide.sources.map((source) => <li key={source.href}><a href={source.href} target="_blank" rel="noopener noreferrer">{source.label}</a></li>)}</ul>
        </section>

        <p className="note">Privacy note: PicToSpec's image resizing and compression tools process selected image files in your browser. For FormRule AI, the extracted text and file preparation are browser-based, but the page may load PDF/OCR processing libraries from their providers. Always avoid using shared devices for confidential documents and verify the final output before uploading it to an exam portal.</p>
        <p><a href="/exam-photo-signature-guides">← View all exam photo and signature guides</a></p>
      </main>
    </>
  );
}

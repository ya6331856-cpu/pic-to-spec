import type { Metadata } from "next";
import TextToPdfTool from "@/components/TextToPdfTool";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "Text to PDF Converter Online – Save Text as PDF | PicToSpec";
const description = "Convert text, notes and simple documents to PDF online. Format font size and line spacing, preview your document, then save as PDF using your browser. Free and private.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "text to PDF converter",
    "convert text to PDF online",
    "TXT to PDF converter",
    "save text as PDF",
    "plain text to PDF",
    "online text document to PDF",
    "create PDF from notes",
    "convert notes to PDF free",
    "text file to PDF online",
    "make PDF from copied text",
    "text to PDF converter for Android",
    "print text as PDF",
    "convert paragraphs to PDF",
    "simple document PDF maker",
    "free text PDF maker",
    "text to PDF without installing software"
  ],
  alternates: { canonical: "/text-to-pdf" },
  openGraph: { type: "website", url: "https://pictospec.com/text-to-pdf", title, description, siteName: "PicToSpec" },
  twitter: { card: "summary", title, description }
};

const faqs = [
  ["How do I convert text to PDF online?", "Paste or type your text, choose the font size and line spacing, review the preview, then select Print / Save as PDF. Choose Save as PDF in your browser's print destination."],
  ["Is this text to PDF converter free?", "Yes. The tool is free to use and does not require an account."],
  ["Can I convert a TXT file directly?", "This page accepts text pasted into the editor. Open your TXT file in a text editor, copy its contents and paste them here."],
  ["Can I create a multi-page PDF?", "Yes. Longer text automatically flows onto additional A4 pages in the browser's print layout."],
  ["Can I change the font size?", "Yes. Choose from compact, standard, large and extra-large text sizes before saving."],
  ["Can I add a document title?", "Yes. Enter a title and keep Show title selected to place it above the document text."],
  ["Does it work on Android phones?", "Yes, in a modern browser that supports printing. Open the print menu and select Save as PDF if your browser or Android print service offers that destination."],
  ["Can I convert Hindi and other Unicode text?", "The print-to-PDF method uses your browser and device fonts, so it can support Hindi and other scripts when the selected fonts are installed and available to the browser."],
  ["Are my notes uploaded to a server?", "The text is rendered in your browser page and is not sent to a PicToSpec conversion server by this tool."],
  ["Can I choose A4 paper?", "The print layout is configured for A4 paper. Your browser or system print dialog may also let you choose another paper size."],
  ["Why does the PDF look different from the preview?", "Print margins, paper settings, installed fonts and browser print options can affect the final layout. Use the preview and check the print dialog before saving."],
  ["Does this tool convert Word documents or PDFs back to text?", "No. It creates a PDF from text entered in this page. For Word or PDF conversion, use the relevant document conversion tools."]
];

export default function TextToPdfPage() {
  return (
    <>
      <TextToPdfTool />
      <main className="seo-page">
        <ToolStructuredData
          path="/text-to-pdf"
          name="Text to PDF Converter"
          description="Format text in a browser and use the print-to-PDF workflow to create a multi-page PDF document."
          applicationCategory="UtilitiesApplication"
          features={[
            "Convert pasted text and notes into a printable PDF",
            "Choose font size and line spacing",
            "Add an optional document title",
            "Preview text before printing",
            "Support multi-page A4 print output",
            "Use browser and device fonts for supported Unicode scripts",
            "Process text locally in the browser"
          ]}
        />
        <p className="kicker">TEXT AND PDF TOOL</p>
        <h2>Convert Plain Text, Notes and Paragraphs into a PDF</h2>
        <p className="lead">
          Use this free text to PDF converter to prepare simple documents without installing
          desktop software. Paste your content, set readable typography, review the preview and
          save the print output as a PDF from your browser.
        </p>
        <h2>How to create a PDF from text</h2>
        <ol>
          <li>Paste or type your content in the text editor.</li>
          <li>Add an optional title for your document.</li>
          <li>Choose a font size and line spacing.</li>
          <li>Review the document preview.</li>
          <li>Select Print / Save as PDF and choose Save as PDF in the print dialog.</li>
        </ol>
        <h2>When is a text to PDF tool useful?</h2>
        <p>
          It can help turn class notes, meeting notes, simple letters, checklists, instructions,
          plain-text drafts and copied information into a shareable document. It is designed for
          text-first documents rather than complex page layouts with tables, columns or embedded
          images.
        </p>
        <h2>Private, browser-based text preparation</h2>
        <p>
          Your entered text is displayed in the browser and printed through the browser's print
          system. PicToSpec does not need your notes to be uploaded to a server for this workflow.
          The final PDF is saved through the print destination you choose.
        </p>
        <h2>Frequently asked questions</h2>
        {faqs.map(([question, answer]) => (
          <section className="faq" key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </section>
        ))}
        <h2>Related tools</h2>
        <ul>
          <li><a href="/word-counter">Word Counter</a></li>
          <li><a href="/markdown-preview">Markdown Previewer</a></li>
          <li><a href="/jpg-to-pdf">JPG to PDF Converter</a></li>
          <li><a href="/pdf-to-word">PDF to Word Converter</a></li>
          <li><a href="/pdf-merger">PDF Merger</a></li>
        </ul>
      </main>
    </>
  );
}

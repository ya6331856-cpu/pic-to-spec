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

        <h2>What this converter creates — and what it does not</h2>
        <p>
          This tool turns text entered in the editor into a printable document. It uses the
          browser's print layout and the device's Save as PDF destination; it does not generate
          a fully designed word-processing file. It is a good fit for notes, simple letters,
          checklists, study material, instructions and text copied from another app.
        </p>
        <p>
          It is not a DOCX converter, PDF editor, OCR tool or page-layout application. It does
          not import a TXT file directly: open that file in a text editor, copy its contents and
          paste them into the editor. It also does not add images, tables, headers, footers,
          page numbers, hyperlinks or custom page templates.
        </p>
        <h2>How the PDF is produced</h2>
        <ol>
          <li>The text editor stores the content in the page while you type or paste.</li>
          <li>The preview displays the title and text using your selected font size and line spacing.</li>
          <li>When you select Print / Save as PDF, the browser opens its print interface.</li>
          <li>The print stylesheet sets an A4 page with margins and hides the editing controls.</li>
          <li>Your browser or operating system creates the PDF when you choose Save as PDF.</li>
        </ol>
        <p>
          Because the final file is created by the browser's print system, the exact dialog and
          available destinations depend on your device, browser and installed print service.
          Check the print preview before saving.
        </p>
        <h2>How to get a clean result</h2>
        <ul>
          <li>Use a short, clear title and turn off Show title if the text already begins with its own heading.</li>
          <li>Use 10–12 pt for dense notes; choose 14–18 pt when readability is more important than fitting text on fewer pages.</li>
          <li>Use normal line spacing for everyday documents and wider spacing when readers need room to annotate.</li>
          <li>Keep paragraphs separated with blank lines. The editor preserves line breaks and paragraph spacing as entered.</li>
          <li>Preview long documents from beginning to end, especially where a heading or important list item may fall near a page boundary.</li>
          <li>For Hindi or another script, check that the characters appear correctly in the preview and in the saved PDF. Font availability depends on the device.</li>
        </ul>
        <h2>Phone and desktop instructions</h2>
        <p>
          On Android, tap Print / Save as PDF. In the system print screen, open the printer or
          destination selector and choose Save as PDF when available, then save the file to the
          folder you want. If the print screen does not appear, check whether the browser and
          Android print service are enabled or try another modern browser.
        </p>
        <p>
          On a desktop browser, choose Save as PDF in the destination menu, review paper size and
          margins, then save. The page is configured for A4; a browser or system dialog may offer
          additional paper and scale controls.
        </p>
        <h2>Limitations to check before using it</h2>
        <ul>
          <li><strong>Formatting:</strong> the tool focuses on plain text, a title, font size and line spacing. It does not preserve rich formatting copied from Word or a website.</li>
          <li><strong>Page layout:</strong> page breaks are handled by the browser. There is no manual page-break editor or precise control over headers and footers.</li>
          <li><strong>Tables and columns:</strong> plain text is not converted into structured tables. Use a document editor when the layout depends on columns, grids or complex tables.</li>
          <li><strong>Images:</strong> pasted text is the input; images and embedded media are not part of this workflow.</li>
          <li><strong>Fonts:</strong> output depends on fonts available to the browser and operating system. Rare symbols or scripts may render differently across devices.</li>
          <li><strong>Print settings:</strong> browser margins, scale, paper selection and system print services can affect the final file.</li>
        </ul>
        <h2>Troubleshooting</h2>
        <h3>The Save as PDF option is missing</h3>
        <p>Open the print destination or printer selector and look for Save as PDF. On Android, check the system print service. If the option is still unavailable, try a different supported browser or device.</p>
        <h3>The PDF is blank or the text is cut off</h3>
        <p>Return to the print preview, confirm the text is visible, and check the selected destination, paper size, scale and margins. Very long unbroken strings can be difficult to lay out; add spaces or line breaks where appropriate.</p>
        <h3>Hindi characters or symbols look incorrect</h3>
        <p>Check the browser preview first. If characters are missing there, the device may not have a suitable font. Try a device with the required language fonts and verify the saved PDF before sharing it.</p>
        <h3>The PDF has more pages than expected</h3>
        <p>Reduce the font size or line spacing, shorten repeated blank lines, or review the print scale. A larger font improves readability but naturally uses more pages.</p>
        <h2>Privacy and handling sensitive text</h2>
        <p>
          The converter renders your entered text in the browser and invokes the device's print
          workflow; the tool does not upload the text to a PicToSpec conversion server. Your
          browser, operating system, extensions or selected print destination may have their own
          data handling. Avoid printing confidential information on a shared device, and remove
          saved files from shared folders when they are no longer needed.
        </p>
        <h2>When to use a different tool</h2>
        <ul>
          <li>For editable Word documents, use <a href="/pdf-to-word">PDF to Word</a> only when your source is a PDF.</li>
          <li>For images that need to become a PDF, use <a href="/jpg-to-pdf">JPG to PDF</a>.</li>
          <li>For combining existing PDF files, use <a href="/pdf-merger">PDF Merger</a>.</li>
          <li>For counting words before exporting notes, use <a href="/word-counter">Word Counter</a>.</li>
        </ul>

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

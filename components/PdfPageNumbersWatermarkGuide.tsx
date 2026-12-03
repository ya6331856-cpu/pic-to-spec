"use client";

export default function PdfPageNumbersWatermarkGuide() {
  return (
    <article className="tool-content" aria-label="Complete PDF page numbering and watermark guide">
      <header>
        <p className="kicker">PDF PAGE NUMBERING & WATERMARK KNOWLEDGE CENTRE</p>
        <h2>How to Add Page Numbers and Watermarks to a PDF: Complete Guide</h2>
        <p>Page numbers make long documents easier to navigate. A watermark adds a visible label such as DRAFT, SAMPLE, REVIEW COPY or CONFIDENTIAL. PicToSpec can add either mark, or both together, to one continuous range of pages and export a separate PDF.</p>
        <p>This is a stamping tool, not a complete PDF layout editor. Page numbers are placed near the bottom centre, while the optional watermark is placed diagonally around the centre of each selected page. You can control the available text, colour, size and opacity settings, but you cannot drag marks to custom positions.</p>
        <p>The original file is not overwritten. The selected PDF is read and modified in your browser, and a new file ending in <strong>-stamped.pdf</strong> is downloaded.</p>
      </header>

      <nav aria-label="Guide contents">
        <h3>Guide contents</h3>
        <ol>
          <li><a href="#stamp-meaning">What page numbering and watermarking do</a></li>
          <li><a href="#stamp-how-it-works">How this tool changes a PDF</a></li>
          <li><a href="#stamp-steps">Step-by-step instructions</a></li>
          <li><a href="#stamp-page-ranges">Page ranges and numbering examples</a></li>
          <li><a href="#stamp-number-styles">The four page-number styles</a></li>
          <li><a href="#stamp-number-position">Number placement and design limits</a></li>
          <li><a href="#stamp-watermark">How to choose a watermark</a></li>
          <li><a href="#stamp-watermark-settings">Watermark size, colour and opacity</a></li>
          <li><a href="#stamp-fonts">Supported characters and fonts</a></li>
          <li><a href="#stamp-use-cases">Useful workflows and examples</a></li>
          <li><a href="#stamp-not-security">What a watermark cannot do</a></li>
          <li><a href="#stamp-limits">Exact file and feature limits</a></li>
          <li><a href="#stamp-compatibility">PDF compatibility and content</a></li>
          <li><a href="#stamp-privacy">Privacy and local processing</a></li>
          <li><a href="#stamp-signatures">Digital signatures and important records</a></li>
          <li><a href="#stamp-troubleshooting">Troubleshooting common problems</a></li>
          <li><a href="#stamp-best-practice">How to get a clean result</a></li>
          <li><a href="#stamp-alternatives">Related PDF tools</a></li>
          <li><a href="#stamp-faq">Frequently asked questions</a></li>
        </ol>
      </nav>

      <section id="stamp-meaning">
        <h2>1. What do page numbering and watermarking mean?</h2>
        <h3>Page numbering</h3>
        <p>Page numbering adds a small label to a page so readers can refer to a particular place in a report, assignment, manual, contract draft or handout. A number may appear as <strong>3</strong>, <strong>Page 3</strong>, <strong>Page 3 of 12</strong> or <strong>3 / 12</strong>. The last two styles also show the number of pages in the selected section.</p>
        <h3>Watermarking</h3>
        <p>A text watermark is a visible word or phrase drawn over a page. Teams commonly use labels such as DRAFT, NOT FOR DISTRIBUTION, SAMPLE, REVIEW COPY or CONFIDENTIAL to communicate how a copy should be treated. A watermark is a visual message; it does not prove who created a file or who is allowed to open it.</p>
        <h3>What PicToSpec does</h3>
        <p>The tool opens one PDF, detects its page count, and lets you choose a first and last page. On those pages it can draw a page-number label, a diagonal watermark, or both. Pages outside the selected range receive no new marks. The output remains a PDF and contains the complete document, not only the pages you selected.</p>
      </section>

      <section id="stamp-how-it-works">
        <h2>2. How this PDF stamping tool works</h2>
        <p>A PDF page is made from content instructions, positioned text, fonts, images and other page objects. This tool uses a PDF library in the browser to open the document and draw additional text on the selected pages. It does not take screenshots of the pages and turn the whole document into JPG images.</p>
        <ol>
          <li>The browser reads the selected PDF file and loads its page structure.</li>
          <li>The tool checks the document page count and validates the selected page range.</li>
          <li>For each selected page, it draws the chosen number label, watermark, or both.</li>
          <li>The updated PDF is saved as a new file and offered as a browser download.</li>
        </ol>
        <p>The page number uses the built-in Helvetica font at a fixed 9-point size. The watermark also uses built-in Helvetica, but its size, colour and opacity can be adjusted. Because the tool adds marks to existing pages, it does not automatically move the original text, pictures or footer content out of the way.</p>
        <p>The file is not converted into an editable Word document. For text extraction and DOCX output, use <a href="/pdf-to-word">PDF to Word</a>. For page images, use <a href="/pdf-to-jpg">PDF to JPG / PNG</a>.</p>
      </section>

      <section id="stamp-steps">
        <h2>3. Step-by-step: add page numbers or a watermark</h2>
        <ol>
          <li><strong>Choose a PDF.</strong> Select a PDF from your device. The tool detects its total page count. The file must be no larger than 100 MB and must contain no more than 500 pages.</li>
          <li><strong>Choose the page range.</strong> Enter the first and last page numbers. Both endpoints are included. To mark the entire file, use page 1 through the final detected page.</li>
          <li><strong>Choose page numbers.</strong> Leave “Add page numbers” enabled to add numbers. Select one of the four formats and choose a number colour.</li>
          <li><strong>Choose a watermark.</strong> Enable “Add diagonal watermark”, enter the label, and choose the size, opacity and colour. Watermark text must use printable basic-English/ASCII characters.</li>
          <li><strong>Review the options.</strong> At least one of page numbers or watermark must be enabled. Check the page range and keep the watermark readable without hiding important content.</li>
          <li><strong>Download the result.</strong> Select “Download stamped PDF”. The browser creates a new PDF whose filename ends in “-stamped.pdf”.</li>
          <li><strong>Inspect before sharing.</strong> Open the downloaded file, check marked pages and confirm that signatures or other important document properties have not been relied on incorrectly.</li>
        </ol>
        <p>You can apply only page numbers, only a watermark, or both in the same run. You do not need to use both features.</p>
      </section>

      <section id="stamp-page-ranges">
        <h2>4. Page ranges: source pages versus displayed numbers</h2>
        <p>The first-page and last-page fields refer to the actual page order in the uploaded PDF. The selected range is continuous: you cannot choose scattered pages such as 1, 3 and 8 in one operation. The start page must be a whole number of at least 1, the end page cannot be before the start, and the end cannot exceed the document's page count.</p>
        <p><strong>Important:</strong> numbering starts at 1 at the beginning of the selected range. It does not automatically continue from the source PDF's page number.</p>
        <div className="uuid-table-wrap">
          <table>
            <thead><tr><th>Selected source pages</th><th>Displayed labels using “Page X of Y”</th><th>Why</th></tr></thead>
            <tbody>
              <tr><td>1–5</td><td>Page 1 of 5 … Page 5 of 5</td><td>The selection starts at the first page.</td></tr>
              <tr><td>8–12</td><td>Page 1 of 5 … Page 5 of 5</td><td>Numbering restarts inside the five-page selection.</td></tr>
              <tr><td>20–20</td><td>Page 1 of 1</td><td>A one-page selection is numbered as a one-page section.</td></tr>
            </tbody>
          </table>
        </div>
        <p>For example, if you select source pages 8 to 12, the tool marks those five pages with labels 1 to 5. The output still contains pages 1 to the end of the original PDF; pages outside 8–12 are included without newly added marks.</p>
        <p>If you need numbering to continue from an earlier chapter, start at a custom number, use Roman numerals, or apply different numbering rules to multiple sections, use a full-featured PDF editor or the original document editor.</p>
      </section>

      <section id="stamp-number-styles">
        <h2>5. The four available page-number styles</h2>
        <div className="uuid-table-wrap">
          <table>
            <thead><tr><th>Style in the tool</th><th>Example</th><th>Useful for</th></tr></thead>
            <tbody>
              <tr><td>1, 2, 3</td><td>3</td><td>Minimal page labels where the context is already clear.</td></tr>
              <tr><td>Page 1, Page 2</td><td>Page 3</td><td>Reader-friendly labels in short handouts and notes.</td></tr>
              <tr><td>Page 1 of 5</td><td>Page 3 of 5</td><td>Reports and document sections where readers should see the selected section's total length.</td></tr>
              <tr><td>1 / 5</td><td>3 / 5</td><td>Compact documents where space is limited.</td></tr>
            </tbody>
          </table>
        </div>
        <p>The total shown in “Page X of Y” and “X / Y” is the count of the selected range, not necessarily the total number of pages in the full source PDF. The page-number colour comes from the colour picker. There is no custom page-number text field.</p>
      </section>

      <section id="stamp-number-position">
        <h2>6. Where page numbers appear—and what you cannot customise</h2>
        <p>Page numbers are placed near the bottom centre of each selected page. Their font size is fixed at 9 PDF points, and the number text is drawn at 92% opacity. The bottom margin is calculated automatically from page height and kept within a small fixed range. These settings are not editable in the interface.</p>
        <p>There are no controls for left, right, top or custom placement; no font-family or font-size selector; no transparency slider for the page number; and no separate number position for portrait and landscape pages. Existing footers, footnotes or content close to the bottom edge may overlap the added number.</p>
        <p>Before processing a long document, try a short range that includes different page sizes or orientations. If the fixed position overlaps an existing footer, a dedicated PDF editor with manual positioning is a better choice.</p>
      </section>

      <section id="stamp-watermark">
        <h2>7. Choosing a clear and appropriate watermark</h2>
        <p>A useful watermark is short, accurate and easy to understand. Examples include:</p>
        <ul>
          <li><strong>DRAFT:</strong> a working copy that is not yet final.</li>
          <li><strong>REVIEW COPY:</strong> a document shared for comments or checking.</li>
          <li><strong>SAMPLE:</strong> an illustrative copy rather than the final deliverable.</li>
          <li><strong>CONFIDENTIAL:</strong> a label for material that is genuinely classified as confidential under the relevant organisation's rules.</li>
          <li><strong>NOT FOR DISTRIBUTION:</strong> a visible reminder that wider sharing is not intended.</li>
        </ul>
        <p>Only use labels that accurately describe the document and that you are authorised to apply. A watermark does not create a confidentiality agreement or change a document's legal status. A visible label may also be inappropriate on a clean customer-facing or official submission copy.</p>
        <h3>Keep the page readable</h3>
        <p>A watermark sits across the page, so a very dark colour, high opacity or large text can make paragraphs and diagrams harder to read. For an ordinary reading copy, start with a muted colour and low opacity. Increase contrast only when the label needs to be prominent. Always inspect dense pages, charts and signatures after export.</p>
      </section>

      <section id="stamp-watermark-settings">
        <h2>8. Watermark size, colour and opacity</h2>
        <ul>
          <li><strong>Text:</strong> up to 80 printable ASCII characters after surrounding whitespace is trimmed.</li>
          <li><strong>Font size:</strong> an integer from 8 to 72 points.</li>
          <li><strong>Opacity:</strong> from 5% to 60%. Lower values make the mark more transparent; higher values make it more visible.</li>
          <li><strong>Colour:</strong> chosen with the colour picker.</li>
          <li><strong>Rotation and position:</strong> diagonal at a fixed angle and placed around the centre of the page.</li>
        </ul>
        <p>The default watermark is “CONFIDENTIAL”, with a 42-point requested size, 18% opacity and grey colour (#777777). These are starting values, not a recommendation to label every document confidential.</p>
        <p>The tool attempts to fit the watermark text to the page. A long phrase may be drawn smaller than the selected size so it can fit. If the text would need to become too small, the tool rejects it and asks you to use shorter text. Different page dimensions can therefore produce different effective text sizes even when you enter the same setting.</p>
        <p>For a landscape page, a small page, or a document with content near the centre, inspect the result carefully. The tool does not let you drag the watermark, move it into a corner, change its angle or choose a different position for each page.</p>
      </section>

      <section id="stamp-fonts">
        <h2>9. Supported watermark characters and font limitations</h2>
        <p>The current watermark validator accepts printable basic-English/ASCII characters: ordinary English letters, digits, spaces and standard keyboard punctuation. The text is limited to 80 characters. It does not accept Hindi or other non-Latin scripts, accented characters outside ASCII, or emoji. For example, “DRAFT 2026” is suitable, while “नमूना” and emoji are not supported.</p>
        <p>The tool uses the standard Helvetica font bundled with the PDF library. It does not upload or embed a user-selected font. Page numbers use the same built-in font. There is no font upload, font-weight selection, italic option or custom typography control.</p>
        <p>When the label contains unsupported characters, simplify it to basic English text or use another PDF editor with suitable font support. Do not assume that a font installed on your device will automatically be available to this browser-based PDF tool.</p>
      </section>

      <section id="stamp-use-cases">
        <h2>10. Useful workflows and practical examples</h2>
        <h3>Number a report before sharing</h3>
        <p>Choose the entire report, enable page numbers, and select “Page 1 of 25” or the equivalent total for the selected range. After downloading, inspect the footer of the first, middle and last pages. If the report already has a footer, check for overlap.</p>
        <h3>Mark an unfinished assignment or proposal</h3>
        <p>Enable the watermark, enter “DRAFT” or “REVIEW COPY”, and use a light colour with modest opacity. This can help reviewers distinguish an unfinished copy from a final version. Remove the label from the final document by returning to the original file and creating a clean export; this tool does not provide a watermark-removal feature.</p>
        <h3>Mark only an appendix</h3>
        <p>Enter the appendix's first and last source page. The output keeps the full PDF, but only the selected appendix pages receive the new mark. If numbering is enabled, the appendix labels begin at 1 within that selected range.</p>
        <h3>Prepare a sample or internal review copy</h3>
        <p>Add a concise label such as “SAMPLE” or “INTERNAL REVIEW”. Before sharing, make sure the label is accurate and that the file does not contain information that should be removed rather than merely marked.</p>
        <h3>Apply both marks to a manual</h3>
        <p>Enable page numbers and a short watermark together. Use the page number to help navigation and the watermark to communicate document status. Review pages with diagrams, tables and full-page images because the centre watermark can cross those elements.</p>
      </section>

      <section id="stamp-not-security">
        <h2>11. A watermark is not redaction, encryption or copy protection</h2>
        <p>This distinction is important. A visible watermark adds a mark to a page. It does not securely remove the text underneath, encrypt the document, prevent printing, block screenshots or control who can open the PDF.</p>
        <ul>
          <li><strong>Not redaction:</strong> do not cover a bank account number, address, signature or other sensitive detail with a watermark and assume the information has been removed. Use a proper redaction workflow that removes the underlying content, then verify the result.</li>
          <li><strong>Not password protection:</strong> a watermark does not require a password to open the file and does not set document permissions.</li>
          <li><strong>Not digital signing:</strong> a watermark does not prove identity, document origin or whether a file has been altered.</li>
          <li><strong>Not DRM:</strong> the mark does not prevent someone from copying text, taking screenshots or using other software to edit the PDF.</li>
        </ul>
        <p>For sensitive documents, use an approved security, redaction and access-control workflow. A watermark can be a useful visual reminder, but it must not be treated as the security measure itself.</p>
      </section>

      <section id="stamp-limits">
        <h2>12. Exact PicToSpec file limits and available controls</h2>
        <p>The following table describes the current implementation, rather than a general limit for all PDF files. A file within these limits can still fail if it is damaged, encrypted in an unsupported way, or too demanding for the device's available memory.</p>
        <div className="uuid-table-wrap">
          <table>
            <thead><tr><th>Item</th><th>Current support</th></tr></thead>
            <tbody>
              <tr><td>Input file</td><td>One PDF</td></tr>
              <tr><td>Maximum input size</td><td>100 MB</td></tr>
              <tr><td>Maximum source document length</td><td>500 pages</td></tr>
              <tr><td>Page selection</td><td>One continuous inclusive range</td></tr>
              <tr><td>Maximum selected range</td><td>Up to the supported 500-page document limit</td></tr>
              <tr><td>Page-number styles</td><td>1, 2, 3 · Page 1 · Page 1 of 5 · 1 / 5</td></tr>
              <tr><td>Page-number font and size</td><td>Built-in Helvetica, fixed 9 points</td></tr>
              <tr><td>Page-number placement</td><td>Bottom centre, automatic margin</td></tr>
              <tr><td>Page-number colour</td><td>Selectable</td></tr>
              <tr><td>Watermark text</td><td>Up to 80 printable ASCII characters</td></tr>
              <tr><td>Watermark font</td><td>Built-in Helvetica</td></tr>
              <tr><td>Watermark size</td><td>8–72 points entered; long text may be fitted smaller</td></tr>
              <tr><td>Watermark opacity</td><td>5–60%</td></tr>
              <tr><td>Watermark colour</td><td>Selectable</td></tr>
              <tr><td>Watermark angle and position</td><td>Fixed diagonal angle, around page centre</td></tr>
              <tr><td>Output</td><td>A separate PDF ending in -stamped.pdf</td></tr>
              <tr><td>Processing</td><td>In the browser; source PDF is not sent to a PicToSpec PDF processing server</td></tr>
            </tbody>
          </table>
        </div>
        <h3>Features that are not available</h3>
        <ul>
          <li>No custom starting number, Roman numerals, alphabetic numbering or section-specific numbering.</li>
          <li>No scattered multi-selection of non-consecutive pages in one run.</li>
          <li>No custom page-number position, font size, font family or opacity.</li>
          <li>No draggable watermark, custom angle, per-page placement or uploaded font.</li>
          <li>No watermark removal, redaction, OCR, PDF repair or password-removal feature.</li>
          <li>No merge, split, rotate or reorder operation in this stamping tool.</li>
        </ul>
      </section>

      <section id="stamp-compatibility">
        <h2>13. PDF compatibility, content and common layout effects</h2>
        <p>The tool must be able to read the source PDF before it can add marks. Damaged files, unsupported encrypted files or files that exceed the size or page limit may fail to load. If a PDF is password-protected or restricted, use an authorised copy and follow the document owner's permitted workflow; do not attempt to bypass access controls.</p>
        <h3>Original content and the new marks</h3>
        <p>The tool draws new text on selected pages. It does not intentionally replace each page with a flat image, and it does not provide a full editing interface for the original paragraphs, pictures, tables or charts. However, the new marks can visually overlap existing content because the tool does not move that content or detect safe empty areas automatically.</p>
        <h3>Existing numbers and watermarks</h3>
        <p>The tool adds marks; it does not detect, erase or replace page numbers or watermarks already in the PDF. If the original document already has numbering, the new labels may appear in addition to it. Use a dedicated editor or revise the source document if you need to remove or redesign existing marks.</p>
        <h3>Different page sizes and orientations</h3>
        <p>A PDF may mix A4 portrait, landscape, letter-size or custom pages. The watermark is fitted to the dimensions of each page, while page numbers are placed with a calculated bottom margin. Check pages with unusual proportions, very small dimensions, full-bleed artwork or footers close to the lower edge.</p>
      </section>

      <section id="stamp-privacy">
        <h2>14. Privacy: what local browser processing means</h2>
        <p>The current stamping workflow reads the selected PDF and creates the stamped output in your browser. The source document is not sent to a PicToSpec PDF processing server for this conversion. This can reduce the need to transfer the document to a remote conversion service.</p>
        <p>Local processing is not a guarantee that every device or network is private. Other browser extensions, malware, shared-device access, screen recording, downloaded copies and cloud backups are separate considerations. Use a trusted, updated browser and a device you control when handling personal or confidential files.</p>
        <ul>
          <li>Do not leave sensitive PDFs or stamped copies in a public downloads folder.</li>
          <li>Review the file before sharing; a watermark does not hide the original information underneath it.</li>
          <li>Keep a clean original in a safe location, especially for official or signed documents.</li>
          <li>Follow your organisation's approved document-handling policy for regulated or confidential records.</li>
        </ul>
      </section>

      <section id="stamp-signatures">
        <h2>15. Digital signatures and important records</h2>
        <p>Adding page numbers or a watermark changes the PDF. A digital signature normally protects the integrity of a particular signed version, so editing the file can cause a signature or certification check to report that the document changed after signing. The output should not be treated as the original signed record.</p>
        <p>Keep the digitally signed source file unchanged. When a stamped copy is needed for reference, label it clearly and retain the original signature evidence separately. For contracts, legal submissions, financial records, certificates or official documents, follow the issuer's instructions before making any edit.</p>
        <p>A visible signature image is not the same as a cryptographic digital signature. Adding a watermark or page number does not create a valid digital signature.</p>
      </section>

      <section id="stamp-troubleshooting">
        <h2>16. Troubleshooting common problems</h2>
        <h3>The file is rejected or will not load</h3>
        <p>Confirm that the selected file is a real PDF, is no larger than 100 MB and contains no more than 500 pages. A damaged or encrypted file may not open. Try a fresh, authorised copy exported from a trusted PDF reader.</p>
        <h3>The tool says the page range is invalid</h3>
        <p>Use whole numbers. The first page must be at least 1, the last page must be equal to or greater than the first, and the last page cannot exceed the detected page count. Both endpoints are included.</p>
        <h3>Numbers start at 1 instead of the source page number</h3>
        <p>This is the designed behaviour. Numbering restarts within the selected range. For source pages 8–12, the selected five pages are numbered 1–5.</p>
        <h3>My PDF contains no marks after processing</h3>
        <p>Check that at least one option was enabled, that the selected range includes the pages you inspected, and that you opened the newly downloaded file ending in “-stamped.pdf” rather than the original.</p>
        <h3>The page number covers a footer</h3>
        <p>Page numbers use a fixed bottom-centre position. The tool cannot move them around an existing footer. Use a different PDF editor with manual placement or adjust the source document before exporting it again.</p>
        <h3>The watermark is too dark or hides text</h3>
        <p>Lower the opacity, choose a lighter colour or reduce the size. The watermark is positioned around the centre and cannot be dragged elsewhere. Test the settings on a short range before processing the full file.</p>
        <h3>The watermark text is rejected</h3>
        <p>Remove emoji, Hindi characters, accented letters or other non-ASCII characters. Use up to 80 printable basic-English characters and remove unnecessary line breaks or special symbols.</p>
        <h3>The watermark becomes smaller than the selected size</h3>
        <p>Long text is fitted to the page and can be drawn smaller than the requested size. Shorten the phrase. If it cannot fit at a usable size, the tool will ask you to use shorter text.</p>
        <h3>Existing page numbers appear twice</h3>
        <p>The tool does not remove existing numbering. Return to the original source document or use a PDF editor that can safely remove or reposition old content before adding new labels.</p>
        <h3>The browser becomes slow or the operation fails</h3>
        <p>Large PDFs can use substantial memory. Close other memory-heavy tabs or apps, keep the browser open during processing and try a smaller document. A phone with limited available memory may struggle even when the PDF is within the stated file limits.</p>
        <h3>A digital signature is no longer valid</h3>
        <p>That can happen because the PDF has been modified. Keep the signed original unchanged and use the stamped file only as a separate working or reference copy when appropriate.</p>
      </section>

      <section id="stamp-best-practice">
        <h2>17. How to get the best result</h2>
        <ol>
          <li>Keep an untouched copy of the original PDF before editing.</li>
          <li>Decide whether you need page numbers, a watermark or both; avoid adding a mark that does not help the reader.</li>
          <li>Confirm the first and last source page carefully. Remember that a selected range starts its numbering at 1.</li>
          <li>Choose the number format that fits the document. “Page X of Y” is useful when readers need to know the selected section's length.</li>
          <li>Use a short watermark label. Start with a subtle colour and opacity so the content remains readable.</li>
          <li>Run a small test range if the PDF has unusual page sizes, footers, signatures or dense diagrams.</li>
          <li>Open the downloaded stamped PDF and inspect the first, middle and last selected pages.</li>
          <li>Check that unselected pages remain without new marks and that the output still contains the full document.</li>
          <li>For important records, verify the signature status and follow the document owner's requirements.</li>
          <li>Share the stamped copy only after confirming the label and page sequence are correct.</li>
        </ol>
      </section>

      <section id="stamp-alternatives">
        <h2>18. Related PDF workflows and alternatives</h2>
        <p>Use the tool that matches the job instead of forcing every PDF task into a watermark workflow:</p>
        <ul>
          <li><a href="/pdf-organizer">PDF Organizer</a> — reorder, rotate or remove pages when the document's page structure needs to change.</li>
          <li><a href="/pdf-splitter">PDF Splitter</a> — extract a continuous page range into a separate PDF.</li>
          <li><a href="/pdf-merger">PDF Merger</a> — combine several PDF files into one document.</li>
          <li><a href="/pdf-to-jpg">PDF to JPG / PNG</a> — render PDF pages as image files.</li>
          <li><a href="/pdf-to-word">PDF to Word</a> — extract selectable PDF text into an editable DOCX draft.</li>
          <li><a href="/image-to-text">Image to Text OCR</a> — recognise text from supported images when you need OCR rather than a visual watermark.</li>
        </ul>
        <p>For custom headers and footers, exact position controls, section-based numbering, custom fonts or secure redaction, choose a dedicated PDF editor with the required features. Always confirm the editor's handling of signatures and sensitive files before using it for important documents.</p>
      </section>

      <section id="stamp-faq">
        <h2>19. Frequently asked questions</h2>
        <div className="faq"><h3>1. Can I add page numbers without a watermark?</h3><p>Yes. Leave “Add page numbers” enabled and keep “Add diagonal watermark” disabled.</p></div>
        <div className="faq"><h3>2. Can I add a watermark without page numbers?</h3><p>Yes. Disable page numbers and enable the watermark option.</p></div>
        <div className="faq"><h3>3. Can I add page numbers and a watermark together?</h3><p>Yes. Enable both options and the tool adds both marks to each page in the selected range.</p></div>
        <div className="faq"><h3>4. Can I change only selected pages?</h3><p>Yes. Enter the first and last source page. The range is continuous and includes both endpoints.</p></div>
        <div className="faq"><h3>5. Does the output contain only the selected pages?</h3><p>No. The output contains the full source PDF. Only the selected pages receive new marks.</p></div>
        <div className="faq"><h3>6. Does numbering continue from the original PDF page number?</h3><p>No. Numbering restarts at 1 for the first page in the selected range.</p></div>
        <div className="faq"><h3>7. What does “Page 1 of 5” count?</h3><p>It counts pages in the selected range. A five-page selection is labelled from Page 1 of 5 through Page 5 of 5.</p></div>
        <div className="faq"><h3>8. Which page-number styles are available?</h3><p>1, 2, 3; Page 1, Page 2; Page 1 of 5; and 1 / 5.</p></div>
        <div className="faq"><h3>9. Can I move page numbers to the top or left corner?</h3><p>No. They are placed near the bottom centre. Custom placement is not available.</p></div>
        <div className="faq"><h3>10. Can I change the page-number font or size?</h3><p>No. Page numbers use built-in Helvetica at a fixed 9-point size.</p></div>
        <div className="faq"><h3>11. Can I choose a different watermark position?</h3><p>No. The watermark is placed diagonally around the centre of each selected page. It cannot be dragged or positioned separately per page.</p></div>
        <div className="faq"><h3>12. What is the maximum watermark text length?</h3><p>The limit is 80 printable ASCII characters. Shorter wording is generally easier to read.</p></div>
        <div className="faq"><h3>13. Can I use Hindi text or emoji in the watermark?</h3><p>No. The current validator accepts printable basic-English/ASCII characters only.</p></div>
        <div className="faq"><h3>14. What watermark size and opacity can I choose?</h3><p>The size input accepts 8–72 points and opacity accepts 5–60%. Long text may be automatically fitted to a smaller size.</p></div>
        <div className="faq"><h3>15. Will the watermark prevent copying or printing?</h3><p>No. It is a visible mark, not encryption, access control, redaction or copy protection.</p></div>
        <div className="faq"><h3>16. Does the tool remove existing watermarks or page numbers?</h3><p>No. It adds new marks and does not detect or remove marks already present in the PDF.</p></div>
        <div className="faq"><h3>17. What is the maximum PDF size?</h3><p>The current input limit is 100 MB and the document can contain up to 500 pages.</p></div>
        <div className="faq"><h3>18. Can I stamp a 500-page PDF?</h3><p>Yes, provided it can be loaded by the browser and is within the 100 MB file-size limit. Device memory and PDF structure can still affect success.</p></div>
        <div className="faq"><h3>19. Are my PDF files uploaded to PicToSpec?</h3><p>The current stamping workflow processes the source file in your browser and does not send it to a PicToSpec PDF processing server.</p></div>
        <div className="faq"><h3>20. Can I use the tool on Android or iPhone?</h3><p>You can use a modern mobile browser, but large PDFs may take longer or use more memory. Try a smaller document if the browser becomes slow.</p></div>
        <div className="faq"><h3>21. Can I stamp a digitally signed PDF?</h3><p>The tool may create an edited output, but editing can invalidate an existing signature or certification. Keep the signed original unchanged.</p></div>
        <div className="faq"><h3>22. Does the tool redact information under a watermark?</h3><p>No. A watermark does not remove underlying content. Use a proper redaction process when information must be permanently removed.</p></div>
        <div className="faq"><h3>23. Does it change my original PDF?</h3><p>No. The original file on your device is not overwritten. The tool downloads a separate stamped PDF.</p></div>
        <div className="faq"><h3>24. Why did the watermark become smaller?</h3><p>The tool fits long text to the page dimensions. Shorten the label if the result is too small or the tool rejects it.</p></div>
      </section>
    </article>
  );
}

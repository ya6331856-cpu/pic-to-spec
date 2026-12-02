export default function PdfToExcelGuide() {
  return (
    <section className="seo-page" aria-labelledby="pdf-to-excel-guide">
      <p className="kicker">PDF TO EXCEL GUIDE</p>
      <h2 id="pdf-to-excel-guide">Convert PDF data into an editable Excel spreadsheet</h2>
      <p className="lead">
        This tool reads selectable text from a PDF and groups nearby text into approximate rows and
        columns for an XLSX workbook. It is useful for simple, text-based tables, but it is not a
        full table-recognition system and cannot promise the original PDF layout will be reproduced.
      </p>
      <h2>How to convert a PDF to Excel</h2>
      <ol>
        <li>Choose a text-based PDF up to 40 MB and 200 pages.</li>
        <li>Select a continuous page range of up to 40 pages for this conversion.</li>
        <li>Run the extraction and download the generated XLSX file.</li>
        <li>Open the workbook in Excel, Google Sheets or another XLSX-compatible spreadsheet app.</li>
        <li>Check column alignment, totals, dates, decimal separators and any wrapped text before using the data.</li>
      </ol>
      <h2>What converts well—and what may not</h2>
      <p>
        PDFs with selectable text arranged in simple, consistent rows are usually the best candidates.
        The converter estimates rows and columns from text positions. Multi-column pages, merged
        cells, nested headers, irregular spacing, footnotes and tables split across pages can be
        interpreted incorrectly. The resulting workbook contains editable cells, not a guaranteed
        visual replica of the PDF.
      </p>
      <h2>Scanned PDFs and OCR</h2>
      <p>
        A scanned PDF is often a set of page images rather than selectable text. This converter does
        not perform OCR, so scanned pages may produce little or no useful spreadsheet data. Run OCR
        with a suitable OCR tool first, then review the recognized text before converting.
      </p>
      <h2>Limits and privacy</h2>
      <ul>
        <li>Input: PDF only, up to 40 MB and 200 pages.</li>
        <li>One conversion: up to 40 pages from a continuous page range.</li>
        <li>Output: editable XLSX; extraction is based on selectable text and approximate positions.</li>
        <li>Files are processed in your browser and are not uploaded to PicToSpec's conversion server.</li>
        <li>Large or complex documents may use substantial device memory and take longer to process.</li>
      </ul>
      <h2>Important checks for financial or business data</h2>
      <p>
        Treat extracted numbers as unverified until compared with the source. Confirm minus signs,
        decimal points, thousands separators, dates, account identifiers and totals. Do not rely on
        the workbook for payment, accounting, tax or compliance decisions without independent review.
      </p>
      <h2>Troubleshooting</h2>
      <ul>
        <li><strong>Empty workbook:</strong> the PDF may be scanned or contain text that cannot be extracted.</li>
        <li><strong>Columns are mixed:</strong> the source layout may be irregular; inspect and rearrange cells in Excel.</li>
        <li><strong>Some pages are missing:</strong> confirm the selected page range and retry a smaller range.</li>
        <li><strong>Conversion is slow:</strong> try fewer pages and close memory-heavy browser tabs.</li>
        <li><strong>Numbers look wrong:</strong> compare them with the PDF; text extraction does not validate numeric meaning.</li>
      </ul>
      <h2>Frequently asked questions</h2>
      <div className="faq"><h3>Can this convert a scanned PDF to Excel?</h3><p>Not directly. Scanned pages need OCR first; this tool extracts selectable PDF text.</p></div>
      <div className="faq"><h3>Will the original table formatting be preserved?</h3><p>No guarantee. It creates editable spreadsheet cells using approximate text positions, so complex tables may need manual cleanup.</p></div>
      <div className="faq"><h3>Can I convert the whole PDF at once?</h3><p>The source may contain up to 200 pages, but each conversion is limited to a continuous range of up to 40 pages.</p></div>
      <div className="faq"><h3>Is my PDF uploaded?</h3><p>The conversion runs in your browser; the source file is not uploaded to PicToSpec's conversion server.</p></div>
      <div className="faq"><h3>Is the output an Excel file?</h3><p>Yes. The tool exports an XLSX workbook with editable cells.</p></div>
      <h2>Related tools</h2>
      <p><a href="/pdf-to-word">PDF to Word</a> · <a href="/pdf-to-jpg">PDF to JPG</a> · <a href="/pdf-merger">PDF Merger</a> · <a href="/xml-to-csv-converter">XML to CSV</a></p>
    </section>
  );
}

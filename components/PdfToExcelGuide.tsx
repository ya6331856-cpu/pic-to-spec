"use client";

const sections = [
  {
    title: "What PDF to Excel conversion actually does",
    body: "A PDF is a fixed-layout document, while an Excel workbook is a grid of cells. This converter reads selectable text from chosen PDF pages, groups nearby text by vertical position, sorts items from left to right, and places the resulting values into worksheet cells. It creates an editable XLSX file, but it does not understand every table's meaning or guarantee that each value lands in the original column.",
  },
  {
    title: "How to convert a PDF to Excel",
    steps: [
      "Choose a readable, digitally generated PDF. The file must be 40 MB or smaller and contain no more than 200 pages.",
      "Wait for the browser to read the document and show its page count.",
      "Enter the first and last page. The range is inclusive and can contain up to 40 pages per conversion.",
      "Select Convert PDF to Excel and keep the tab open while text is extracted and the workbook is prepared.",
      "Download the XLSX file, open it in Excel, Google Sheets or LibreOffice Calc, and inspect the extracted rows and columns.",
      "Correct the layout and verify important values against the source PDF before using or sharing the spreadsheet.",
    ],
  },
  {
    title: "When this converter is a good fit",
    bullets: [
      "Digitally generated reports with selectable text and relatively consistent row alignment.",
      "Simple lists, schedules or tables where each row is visually separated and columns are reasonably aligned.",
      "Extracting a limited page range for manual cleanup in a spreadsheet.",
      "Creating a starting point for analysis when a fully structured export is unavailable.",
    ],
  },
  {
    title: "When to use another method",
    bullets: [
      "Scanned or image-only PDFs: run OCR first; this converter does not perform OCR.",
      "Complex financial statements, merged cells, nested tables or irregular layouts: use a table-aware extraction tool and reconcile every value.",
      "PDFs with multiple columns, sidebars or text positioned freely: reading order and column grouping may be inaccurate.",
      "If the source application can export CSV or XLSX directly, prefer that structured export over reconstructing a table from page layout.",
    ],
  },
  {
    title: "How row and column detection works—and its limits",
    body: "Text items are grouped into a row when their vertical coordinates are within about 3 PDF points. Within a row, items are sorted by horizontal position; nearby items whose x-coordinates differ by less than 10 points may be joined with a space. The algorithm does not detect table borders, merged cells, headers, semantic data types or relationships. A visually aligned PDF can still produce unexpected cells when fonts, spacing or layout vary.",
  },
  {
    title: "Page breaks and multiple pages",
    body: "The output adds a label such as “PDF page 4” before extracted rows from each page that contains text. This helps you trace data back to the source, but it is not a formatted replica of the PDF. The selected page range is one continuous inclusive range; separate non-adjacent page selections are not supported in one conversion. You can run multiple conversions and combine the resulting data manually.",
  },
  {
    title: "Output workbook and editable cells",
    body: "The download is an XLSX workbook with one worksheet named “Extracted data”. Numeric-looking text is written as a numeric cell when it matches a simple number pattern; other values are written as text. The converter does not infer formulas, preserve the original PDF's styling, recreate charts, or validate totals. Leading zeros, dates, currency symbols and identifiers deserve special attention because spreadsheet software may interpret or display them differently.",
  },
  {
    title: "File and extraction limits",
    bullets: [
      "Input format: PDF only; maximum file size 40 MB.",
      "Source document: maximum 200 pages.",
      "Selected extraction range: maximum 40 pages per conversion.",
      "Output: maximum 5,000 extracted rows and 100 columns.",
      "A very wide or text-heavy selection may be rejected even when it is within the page limit.",
      "Encrypted, damaged or unsupported PDFs may fail to open.",
    ],
  },
  {
    title: "Accuracy checks for invoices, statements and business data",
    steps: [
      "Compare the first and last rows with the PDF and check that no page was skipped.",
      "Verify column headings, signs, decimal points, thousands separators and negative values.",
      "Check long account numbers, postal codes, dates and other identifiers for lost leading zeros or altered formatting.",
      "Reconcile subtotals, totals and row counts against the source; the converter does not validate arithmetic.",
      "Keep the original PDF with the workbook so another person can audit the extracted values.",
    ],
  },
  {
    title: "Scanned PDFs and OCR",
    body: "A scan usually stores each page as an image, so there may be no selectable text for this tool to extract. OCR converts image content into recognized text, but recognition can confuse similar characters such as 0/O, 1/I, decimal points and minus signs. OCR output must be checked before it is used for accounting, legal, medical or other consequential work. PicToSpec's Image to Text OCR may help with recognition, but it does not automatically turn a scanned table into a validated spreadsheet.",
  },
  {
    title: "Privacy and browser processing",
    body: "The PDF is read and converted in your browser; the source file is not uploaded to PicToSpec's conversion server. The PDF.js worker is loaded from a public CDN, so an internet connection is needed to load that worker. Browser-local processing does not protect a file from someone who already has access to your device, browser session, extensions or downloaded output. Avoid shared devices for sensitive records and store the resulting workbook securely.",
  },
  {
    title: "Troubleshooting",
    bullets: [
      "“No selectable text found”: the PDF may be scanned or image-only; use OCR first or obtain a text-based copy.",
      "Wrong or merged columns: the PDF's text coordinates may not reflect a true table; try fewer pages or a table-aware tool.",
      "Rows appear out of order: multi-column layouts or inconsistent text positions can confuse the approximate reading order.",
      "Too many rows or columns: reduce the selected page range and convert smaller sections.",
      "File cannot be read: check that it is a valid, accessible PDF and not damaged or encrypted.",
      "Browser becomes slow: close other tabs, use a current browser and process fewer pages at a time.",
      "Download is missing: check browser download permissions and the downloads list; rerun after allowing downloads.",
      "Numbers or identifiers look changed: inspect cell values and formatting, especially leading zeros, dates and long numeric strings.",
    ],
  },
  {
    title: "Alternatives and related tools",
    body: "If you need editable paragraphs rather than spreadsheet cells, try PDF to Word. For image-only pages, use OCR before extracting data. If you have structured CSV or JSON already, use a direct CSV/JSON conversion tool instead of reconstructing data from a PDF. For complex tables or high-stakes financial records, use a dedicated table-extraction application and verify the result against the original.",
  },
];

const faqs = [
  ["Does this convert every PDF table accurately?", "No. It groups selectable text by approximate positions and cannot guarantee exact table reconstruction. Review and correct the workbook."],
  ["Can I convert a scanned PDF?", "Not directly. Scanned pages need OCR first, and OCR results must be checked for recognition errors."],
  ["What is the maximum file size?", "40 MB. The source PDF can contain up to 200 pages."],
  ["How many pages can I extract at once?", "Up to 40 pages in one continuous inclusive range."],
  ["What are the output limits?", "The converter supports up to 5,000 extracted rows and 100 columns."],
  ["Does it preserve formatting, colors or borders?", "No. It exports extracted values into a basic worksheet, not a visual copy of the PDF table."],
  ["Will formulas and totals be created?", "No. It extracts visible text and simple numeric values; it does not infer formulas or validate calculations."],
  ["Why did a number become a date or lose leading zeros?", "Spreadsheet applications may interpret cell values. Check identifiers, dates and numeric-looking text, then set the appropriate cell format."],
  ["Can I choose separate pages such as 1, 3 and 8?", "Not in one run. Choose one continuous range or perform separate conversions."],
  ["Are my PDFs uploaded?", "The source PDF is processed in your browser and is not uploaded to PicToSpec's conversion server. The PDF.js worker is loaded from a public CDN."],
  ["Can I use the output for accounting or official records?", "Only after carefully reconciling every relevant value with the original PDF. The tool does not validate totals or guarantee table accuracy."],
  ["Which spreadsheet apps can open the file?", "The XLSX file can be opened in Microsoft Excel, Google Sheets or LibreOffice Calc."],
  ["Why are columns misplaced?", "PDF text positions do not always encode table structure. Merged cells, columns, variable spacing and unusual layouts can cause grouping errors."],
  ["Does it modify the original PDF?", "No. It creates a separate XLSX download and leaves the selected source file unchanged."],
  ["What should I do if conversion fails?", "Try a valid, unencrypted PDF, reduce the selected page range, and check whether the pages contain selectable text."],
];

export default function PdfToExcelGuide() {
  return (
    <section className="tool-content" aria-label="PDF to Excel complete guide">
      <p className="kicker">PDF TO EXCEL GUIDE</p>
      <h2>PDF to Excel: complete conversion and accuracy guide</h2>
      <p>
        Learn what this converter extracts, how its approximate table detection works, which PDFs
        are suitable, how to check spreadsheet accuracy, and what to do with scanned or complex files.
      </p>
      {sections.map((section) => (
        <section key={section.title}>
          <h2>{section.title}</h2>
          {"body" in section && section.body && <p>{section.body}</p>}
          {"steps" in section && section.steps && (
            <ol>{section.steps.map((item) => <li key={item}>{item}</li>)}</ol>
          )}
          {"bullets" in section && section.bullets && (
            <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>
          )}
        </section>
      ))}
      <section>
        <h2>Frequently asked questions</h2>
        {faqs.map(([question, answer]) => (
          <details key={question}>
            <summary>{question}</summary>
            <p>{answer}</p>
          </details>
        ))}
      </section>
      <section>
        <h2>Related PicToSpec tools</h2>
        <ul>
          <li><a href="/pdf-to-word">PDF to Word</a> — extract text into editable paragraphs.</li>
          <li><a href="/pdf-to-jpg">PDF to JPG / PNG</a> — render PDF pages as images.</li>
          <li><a href="/image-to-text">Image to Text OCR</a> — recognize text in image-based documents.</li>
          <li><a href="/csv-json-converter">CSV to JSON Converter</a> — work with structured tabular data.</li>
        </ul>
      </section>
    </section>
  );
}

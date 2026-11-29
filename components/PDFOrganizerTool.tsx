"use client";

import { useState } from "react";
import { PDFDocument, degrees } from "pdf-lib";
import ToolSearch from "@/components/ToolSearch";
import { parsePdfPageOrder } from "@/lib/pdf-organizer-page-order.mjs";

export default function PDFOrganizerTool() {
  const [file, setFile] = useState<File | null>(null);
  const [pages, setPages] = useState("");
  const [rotation, setRotation] = useState("0");
  const [pageCount, setPageCount] = useState(0);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [status, setStatus] = useState("");

  const pageOrder = parsePdfPageOrder(pages, pageCount);

  async function load(nextFile: File | null) {
    setFile(null);
    setError("");
    setStatus("");
    setPageCount(0);
    setPages("");

    if (!nextFile) return;

    if (
      nextFile.type !== "application/pdf" &&
      !nextFile.name.toLowerCase().endsWith(".pdf")
    ) {
      setError("Please choose a PDF file.");
      return;
    }

    if (nextFile.size > 100 * 1024 * 1024) {
      setError("Choose a PDF smaller than 100 MB.");
      return;
    }

    setBusy(true);
    try {
      const pdf = await PDFDocument.load(await nextFile.arrayBuffer());

      if (pdf.getPageCount() < 1) {
        throw new Error("This PDF does not contain any pages.");
      }

      if (pdf.getPageCount() > 500) {
        throw new Error("This tool supports up to 500 pages per PDF.");
      }

      const detectedPages = pdf.getPageCount();
      setFile(nextFile);
      setPageCount(detectedPages);
      setPages(
        Array.from({ length: detectedPages }, (_, index) => String(index + 1)).join(", ")
      );
    } catch (loadError) {
      setError(
        loadError instanceof Error
          ? loadError.message
          : "Could not read this PDF."
      );
    } finally {
      setBusy(false);
    }
  }

  async function exportPdf() {
    if (!file || !pageOrder.valid) return;

    setBusy(true);
    setError("");
    setStatus("");

    try {
      const source = await PDFDocument.load(await file.arrayBuffer());
      const checkedOrder = parsePdfPageOrder(pages, source.getPageCount());

      if (!checkedOrder.valid) {
        throw new Error(checkedOrder.error);
      }

      const output = await PDFDocument.create();
      const copiedPages = await output.copyPages(
        source,
        checkedOrder.pages.map((pageNumber) => pageNumber - 1)
      );
      const rotationDegrees = Number(rotation);

      copiedPages.forEach((page) => {
        if (rotationDegrees !== 0) {
          page.setRotation(
            degrees((page.getRotation().angle + rotationDegrees) % 360)
          );
        }
        output.addPage(page);
      });

      const bytes = await output.save();
      const blob = new Blob([bytes as BlobPart], { type: "application/pdf" });
      const url = URL.createObjectURL(blob);
      const anchor = document.createElement("a");
      anchor.href = url;
      anchor.download = "pictospec-organized.pdf";
      anchor.click();
      window.setTimeout(() => URL.revokeObjectURL(url), 60000);

      setStatus(
        "Your organized PDF download has started. Open the file and review its page order and orientation."
      );
    } catch (exportError) {
      setError(
        exportError instanceof Error
          ? exportError.message
          : "Could not organize this PDF."
      );
    } finally {
      setBusy(false);
    }
  }

  function updatePageList(value: string) {
    setPages(value);
    setError("");
    setStatus("");
  }

  return (
    <main className="seo-page">
      <div className="tool-page-top">
        <a className="back" href="/">← PicToSpec home</a>
        <ToolSearch />
      </div>

      <p className="kicker">FREE PDF PAGE TOOL</p>
      <h1>PDF Page Organizer – Reorder, Remove & Rotate</h1>
      <p className="lead">
        Rearrange PDF pages by entering the exact page order, remove pages by
        leaving them out, and rotate the selected pages before downloading a new PDF.
      </p>
      <p className="note">
        Files are processed in your browser. Keep an original copy. Encrypted or
        damaged PDFs may not work.
      </p>

      <section className="workspace" style={{ margin: "24px 0", padding: 20 }}>
        <h2>1. Choose one PDF</h2>
        <input
          type="file"
          accept=".pdf,application/pdf"
          disabled={busy}
          onChange={(event) => {
            load(event.target.files?.[0] || null);
            event.currentTarget.value = "";
          }}
        />

        {pageCount > 0 && <p>{pageCount} pages detected.</p>}

        <h2>2. Set page order</h2>
        <p>
          Enter page numbers separated by commas. Example: 3, 1, 2 keeps page 3
          first, then 1, then 2. Leave out a page to remove it. Use each page
          number once; page ranges such as 2-5 are not supported.
        </p>
        <textarea
          value={pages}
          onChange={(event) => updatePageList(event.target.value)}
          disabled={!file || busy}
          rows={4}
          aria-label="PDF page order"
          aria-describedby="pdf-page-order-help"
          style={{
            width: "100%",
            padding: 12,
            border: "1px solid #dbe5dd",
            borderRadius: 8,
          }}
          placeholder="3, 1, 2, 4"
        />
        <p id="pdf-page-order-help" className="note" aria-live="polite">
          {file
            ? pageOrder.valid
              ? `${pageOrder.pages.length} page(s) selected; ${pageCount - pageOrder.pages.length} page(s) will be removed.`
              : pageOrder.error
            : "Choose a PDF to enable page-order editing."}
        </p>

        <label style={{ display: "block", marginTop: 14 }}>
          Rotate every included page
          <select
            value={rotation}
            onChange={(event) => {
              setRotation(event.target.value);
              setStatus("");
            }}
            disabled={!file || busy}
            style={{ display: "block", padding: 12, marginTop: 7, width: "100%" }}
          >
            <option value="0">No rotation</option>
            <option value="90">90° clockwise</option>
            <option value="180">180°</option>
            <option value="270">270° clockwise</option>
          </select>
        </label>

        <button
          className="primary download-action"
          disabled={!file || busy || !pageOrder.valid}
          onClick={exportPdf}
          style={{ marginTop: 18 }}
        >
          {busy ? "Processing…" : "↓ Download organized PDF"}
        </button>

        {error && <p className="error" role="alert">{error}</p>}
        {status && <p className="result" role="status">{status}</p>}
      </section>
    </main>
  );
}

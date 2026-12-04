"use client";

import { useState } from "react";
import ToolSearch from "@/components/ToolSearch";

export default function TextToPdfTool() {
  const [title, setTitle] = useState("My document");
  const [text, setText] = useState("Paste or type your text here.\n\nYou can add multiple paragraphs, blank lines and longer content. The browser will automatically split the document across pages when you save it as a PDF.");
  const [fontSize, setFontSize] = useState("12");
  const [lineHeight, setLineHeight] = useState("1.5");
  const [includeTitle, setIncludeTitle] = useState(true);
  const [error, setError] = useState("");

  function saveAsPdf() {
    if (!text.trim()) {
      setError("Please enter some text before creating your PDF.");
      return;
    }
    setError("");
    window.print();
  }

  const previewStyle = {
    fontSize: `${(Number(fontSize) * 4 / 3).toFixed(2)}px`,
    lineHeight,
    whiteSpace: "pre-wrap" as const,
    overflowWrap: "anywhere" as const,
    color: "#24372c" as const,
  };

  return (
    <main style={{ maxWidth: 900, margin: "38px auto", padding: 20, color: "#17251e" }}>
      <style>{`
        @page { size: A4; margin: 18mm; }
        @media print {
          body * { visibility: hidden !important; }
          #text-pdf-print, #text-pdf-print * { visibility: visible !important; }
          #text-pdf-print {
            display: block !important;
            position: absolute !important;
            left: 0 !important;
            top: 0 !important;
            width: 100% !important;
            margin: 0 !important;
            padding: 0 !important;
            border: 0 !important;
            box-shadow: none !important;
            color: #111 !important;
            background: #fff !important;
          }
          #text-pdf-print .pdf-print-content {
            white-space: pre-wrap !important;
            overflow-wrap: anywhere !important;
            word-break: normal !important;
          }
          #text-pdf-print h1 { color: #111 !important; }
        }
      `}</style>
      <div className="tool-page-top">
        <a href="/" style={{ color: "#14634b", fontWeight: 700, textDecoration: "none" }}>← PicToSpec home</a>
        <ToolSearch />
      </div>
      <p style={{ fontSize: 11, letterSpacing: 2, color: "#14634b", fontWeight: 800, marginTop: 35 }}>FREE TEXT DOCUMENT TOOL</p>
      <h1 style={{ fontSize: "clamp(32px,6vw,46px)", letterSpacing: -1.5, margin: "10px 0" }}>Text to PDF Converter</h1>
      <p style={{ color: "#75847c", lineHeight: 1.7 }}>
        Turn notes, plain text, assignments and simple documents into a printable PDF.
        Format your text, preview the page and choose Save as PDF in your browser's print dialog.
      </p>

      <section style={{ marginTop: 24, padding: 20, border: "1px solid #dce7df", borderRadius: 14, background: "#fbfdfb" }}>
        <label htmlFor="text-pdf-title" style={{ display: "block", fontWeight: 750, marginBottom: 7 }}>Document title</label>
        <input id="text-pdf-title" value={title} onChange={event => setTitle(event.target.value)} maxLength={120}
          style={{ width: "100%", boxSizing: "border-box", padding: 12, border: "1px solid #cbdccf", borderRadius: 9, fontSize: 15, background: "#fff", color: "#203329" }} />
        <label htmlFor="text-pdf-content" style={{ display: "block", fontWeight: 750, margin: "18px 0 7px" }}>Your text</label>
        <textarea id="text-pdf-content" value={text} onChange={event => setText(event.target.value)} rows={13}
          placeholder="Paste or type your text here..."
          style={{ width: "100%", boxSizing: "border-box", padding: 14, border: "1px solid #cbdccf", borderRadius: 9, fontSize: 15, lineHeight: 1.6, resize: "vertical", background: "#fff", color: "#203329" }} />
        <div style={{ display: "flex", gap: 14, flexWrap: "wrap", alignItems: "end", marginTop: 15 }}>
          <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 700 }}>Font size
            <select value={fontSize} onChange={event => setFontSize(event.target.value)} style={{ padding: 10, border: "1px solid #cbdccf", borderRadius: 8, background: "#fff", color: "#203329" }}>
              <option value="10">10 pt (compact)</option><option value="12">12 pt (standard)</option><option value="14">14 pt (large)</option><option value="16">16 pt (extra large)</option><option value="18">18 pt</option>
            </select>
          </label>
          <label style={{ display: "grid", gap: 6, fontSize: 13, fontWeight: 700 }}>Line spacing
            <select value={lineHeight} onChange={event => setLineHeight(event.target.value)} style={{ padding: 10, border: "1px solid #cbdccf", borderRadius: 8, background: "#fff", color: "#203329" }}>
              <option value="1.2">Compact</option><option value="1.5">Normal</option><option value="1.8">Wide</option><option value="2">Extra wide</option>
            </select>
          </label>
          <label style={{ display: "flex", gap: 8, alignItems: "center", fontSize: 13, fontWeight: 700, padding: 10 }}>
            <input type="checkbox" checked={includeTitle} onChange={event => setIncludeTitle(event.target.checked)} /> Show title
          </label>
        </div>
        <p style={{ fontSize: 12, color: "#718177", margin: "14px 0 0" }}>{text.length.toLocaleString()} characters · {text.trim() ? text.trim().split(/\s+/).length.toLocaleString() : 0} words</p>
        {error && <p role="alert" style={{ color: "#b42318", fontSize: 13 }}>{error}</p>}
        <button type="button" onClick={saveAsPdf} style={{ marginTop: 17, padding: "13px 20px", border: 0, borderRadius: 9, background: "#176b4b", color: "#fff", fontWeight: 800, fontSize: 15, cursor: "pointer" }}>
          Print / Save as PDF
        </button>
        <p style={{ fontSize: 12, color: "#718177", lineHeight: 1.6, marginBottom: 0 }}>
          In the print window, choose <b>Save as PDF</b> as the destination. On some phones, use the system print menu and select Save as PDF.
        </p>
      </section>

      <section style={{ marginTop: 26 }}>
        <h2 style={{ fontSize: 21, marginBottom: 10 }}>Document preview</h2>
        <div style={{ padding: "34px clamp(18px,6vw,60px)", minHeight: 320, background: "#fff", border: "1px solid #e0e9e2", borderRadius: 12, boxShadow: "0 5px 22px rgba(20,50,30,.05)" }}>
          {includeTitle && title.trim() && <h2 style={{ fontSize: 25, margin: "0 0 22px", color: "#17251e", overflowWrap: "anywhere" }}>{title}</h2>}
          <div style={previewStyle}>{text || "Your document preview will appear here."}</div>
        </div>
      </section>

      <div id="text-pdf-print" style={{ display: "none" }}>
        {includeTitle && title.trim() && <h1 style={{ fontSize: "22pt", margin: "0 0 18pt", fontWeight: 700 }}>{title}</h1>}
        <div className="pdf-print-content" style={{ fontFamily: "Arial, sans-serif", fontSize: `${fontSize}pt`, lineHeight, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}>{text}</div>
      </div>
    </main>
  );
}

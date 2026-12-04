"use client";

import { useEffect, useState } from "react";

type TransparencyReport = {
  width: number;
  height: number;
  total: number;
  transparent: number;
  semiTransparent: number;
  opaque: number;
  sampled: number;
};

const MAX_FILE_SIZE = 25 * 1024 * 1024;
const MAX_SIDE = 2000;

function percent(value: number, total: number) {
  return total ? ((value / total) * 100).toFixed(2) : "0.00";
}

export default function ImageTransparencyChecker() {
  const [report, setReport] = useState<TransparencyReport | null>(null);
  const [previewUrl, setPreviewUrl] = useState("");
  const [fileName, setFileName] = useState("");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    return () => {
      if (previewUrl) URL.revokeObjectURL(previewUrl);
    };
  }, [previewUrl]);

  async function inspect(file?: File) {
    setError("");
    setReport(null);
    setPreviewUrl("");
    setCopied(false);
    if (!file) return;
    if (!["image/png", "image/webp"].includes(file.type)) {
      setError("Choose a PNG or WebP image. JPEG does not support transparent pixels.");
      return;
    }
    if (file.size > MAX_FILE_SIZE) {
      setError("The image must be 25 MB or smaller.");
      return;
    }

    setBusy(true);
    const objectUrl = URL.createObjectURL(file);
    try {
      const image = new Image();
      image.src = objectUrl;
      await image.decode();

      const scale = Math.min(1, MAX_SIDE / Math.max(image.naturalWidth, image.naturalHeight));
      const canvas = document.createElement("canvas");
      canvas.width = Math.max(1, Math.round(image.naturalWidth * scale));
      canvas.height = Math.max(1, Math.round(image.naturalHeight * scale));
      const context = canvas.getContext("2d", { willReadFrequently: true });
      if (!context) throw new Error("This browser could not prepare the image for analysis.");

      context.clearRect(0, 0, canvas.width, canvas.height);
      context.drawImage(image, 0, 0, canvas.width, canvas.height);
      const pixels = context.getImageData(0, 0, canvas.width, canvas.height).data;
      let transparent = 0;
      let semiTransparent = 0;
      let opaque = 0;

      for (let i = 3; i < pixels.length; i += 4) {
        const alpha = pixels[i];
        if (alpha === 0) transparent += 1;
        else if (alpha < 255) semiTransparent += 1;
        else opaque += 1;
      }

      setReport({
        width: image.naturalWidth,
        height: image.naturalHeight,
        total: canvas.width * canvas.height,
        transparent,
        semiTransparent,
        opaque,
        sampled: canvas.width * canvas.height
      });
      setFileName(file.name);
      setPreviewUrl(objectUrl);
    } catch (cause) {
      URL.revokeObjectURL(objectUrl);
      setError(cause instanceof Error ? cause.message : "Could not inspect this image.");
    } finally {
      setBusy(false);
    }
  }

  async function copyReport() {
    if (!report) return;
    const hasTransparency = report.transparent + report.semiTransparent > 0;
    const text = [
      "Image transparency report",
      "File: " + fileName,
      "Dimensions: " + report.width + " × " + report.height + " px",
      "Transparency: " + (hasTransparency ? "Detected" : "Not detected"),
      "Fully transparent: " + percent(report.transparent, report.total) + "%",
      "Partially transparent: " + percent(report.semiTransparent, report.total) + "%",
      "Opaque: " + percent(report.opaque, report.total) + "%",
      "Note: Alpha statistics are estimated from a browser-scaled preview."
    ].join("\n");
    try {
      await navigator.clipboard.writeText(text);
      setCopied(true);
    } catch {
      setError("Clipboard access was blocked. Please copy the results manually.");
    }
  }

  const hasTransparency = report ? report.transparent + report.semiTransparent > 0 : false;

  return (
    <section id="image-transparency-checker" aria-label="Image transparency checker" style={{ maxWidth: 860, margin: "28px auto", padding: 22, border: "1px solid #dce8df", borderRadius: 16, background: "#fff", boxShadow: "0 12px 34px #163a200b", color: "#203329" }}>
      <p style={{ margin: "0 0 16px", color: "#397252", fontSize: 12, fontWeight: 800, letterSpacing: 1.5 }}>FREE IMAGE TRANSPARENCY CHECKER</p>
      <label style={{ display: "block", padding: 22, border: "2px dashed #b9d2c1", borderRadius: 12, textAlign: "center", cursor: "pointer", background: "#f7fbf8" }}>
        <strong style={{ display: "block", fontSize: 16 }}>Choose a PNG or WebP image</strong>
        <span style={{ display: "block", marginTop: 6, color: "#63766a", fontSize: 13 }}>Maximum 25 MB · Analyzed locally in your browser</span>
        <input type="file" accept="image/png,image/webp" onChange={(event) => inspect(event.target.files?.[0])} style={{ display: "block", margin: "16px auto 0", maxWidth: "100%" }} />
      </label>

      {error && <p role="alert" style={{ marginTop: 14, color: "#a12d2d", background: "#fff1f0", padding: 12, borderRadius: 8 }}>{error}</p>}
      {busy && <p role="status" style={{ marginTop: 16, color: "#397252" }}>Checking alpha-channel data…</p>}

      {report && (
        <div style={{ marginTop: 22 }}>
          <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: 12, flexWrap: "wrap" }}>
            <div>
              <h2 style={{ margin: 0, fontSize: 19 }}>Transparency results</h2>
              <p style={{ margin: "4px 0 0", color: "#63766a", fontSize: 13 }}>{fileName} · {report.width} × {report.height} px</p>
            </div>
            <span role="status" style={{ padding: "8px 12px", borderRadius: 20, background: hasTransparency ? "#e8f5ec" : "#fff4df", color: hasTransparency ? "#21623b" : "#815515", fontWeight: 800, fontSize: 13 }}>
              {hasTransparency ? "Transparency detected" : "No transparency detected"}
            </span>
          </div>

          {previewUrl && (
            <div style={{ marginTop: 16, padding: 12, borderRadius: 10, border: "1px solid #dce8df", backgroundColor: "#fff", backgroundImage: "linear-gradient(45deg,#e8e8e8 25%,transparent 25%),linear-gradient(-45deg,#e8e8e8 25%,transparent 25%),linear-gradient(45deg,transparent 75%,#e8e8e8 75%),linear-gradient(-45deg,transparent 75%,#e8e8e8 75%)", backgroundSize: "20px 20px", backgroundPosition: "0 0,0 10px,10px -10px,-10px 0" }}>
              <img src={previewUrl} alt="Selected image preview over a checkerboard background" style={{ display: "block", maxWidth: "100%", maxHeight: 260, objectFit: "contain", margin: "0 auto" }} />
            </div>
          )}

          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 10, marginTop: 16 }}>
            {[
              { label: "Fully transparent", count: report.transparent, color: "#8b63b6" },
              { label: "Partially transparent", count: report.semiTransparent, color: "#2879a5" },
              { label: "Opaque pixels", count: report.opaque, color: "#397252" }
            ].map((item) => (
              <div key={item.label} style={{ border: "1px solid #e0e9e2", borderRadius: 10, padding: 13 }}>
                <p style={{ margin: 0, fontSize: 12, color: "#63766a" }}>{item.label}</p>
                <strong style={{ display: "block", marginTop: 5, fontSize: 22, color: item.color }}>{percent(item.count, report.total)}%</strong>
                <span style={{ fontSize: 12, color: "#63766a" }}>{item.count.toLocaleString()} sampled pixels</span>
              </div>
            ))}
          </div>

          <div style={{ height: 14, display: "flex", overflow: "hidden", borderRadius: 20, background: "#edf1ee", marginTop: 16 }} aria-label="Pixel transparency distribution">
            <span title="Fully transparent" style={{ width: percent(report.transparent, report.total) + "%", background: "#8b63b6" }} />
            <span title="Partially transparent" style={{ width: percent(report.semiTransparent, report.total) + "%", background: "#2879a5" }} />
            <span title="Opaque" style={{ width: percent(report.opaque, report.total) + "%", background: "#397252" }} />
          </div>
          <button type="button" onClick={copyReport} style={{ marginTop: 16, border: 0, borderRadius: 8, padding: "11px 15px", background: "#246b45", color: "#fff", fontWeight: 700, cursor: "pointer" }}>
            {copied ? "Report copied" : "Copy transparency report"}
          </button>
          <p style={{ margin: "12px 0 0", fontSize: 12, color: "#63766a" }}>
            Pixel percentages are estimated from a browser-scaled analysis preview (maximum 2000 px on the longest side), not a forensic inspection of the original file bytes.
          </p>
        </div>
      )}
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";

function positiveNumber(value: string) {
  const number = Number(value);
  return Number.isFinite(number) && number > 0 ? number : null;
}

function format(value: number) {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(value);
}

export default function ImageDpiCalculator() {
  const [pixelsWide, setPixelsWide] = useState("3000");
  const [pixelsHigh, setPixelsHigh] = useState("2400");
  const [dpi, setDpi] = useState("300");
  const [printWidth, setPrintWidth] = useState("10");
  const [printHeight, setPrintHeight] = useState("8");

  const result = useMemo(() => {
    const w = positiveNumber(pixelsWide);
    const h = positiveNumber(pixelsHigh);
    const resolution = positiveNumber(dpi);
    const targetW = positiveNumber(printWidth);
    const targetH = positiveNumber(printHeight);
    if (!w || !h || !resolution || !targetW || !targetH) return null;
    if ([w, h, resolution, targetW, targetH].some((n) => n > 100000)) return null;
    return {
      widthIn: w / resolution,
      heightIn: h / resolution,
      widthCm: (w / resolution) * 2.54,
      heightCm: (h / resolution) * 2.54,
      requiredW: Math.ceil(targetW * resolution),
      requiredH: Math.ceil(targetH * resolution),
      actualDpiW: w / targetW,
      actualDpiH: h / targetH,
      megapixels: (w * h) / 1000000,
    };
  }, [pixelsWide, pixelsHigh, dpi, printWidth, printHeight]);

  const field = (label: string, value: string, set: (value: string) => void, suffix: string) => (
    <label style={{ display: "block", fontSize: 14, fontWeight: 650, color: "#24352c" }}>
      {label}
      <div style={{ display: "flex", alignItems: "center", gap: 8, marginTop: 7 }}>
        <input
          type="number"
          min="1"
          max="100000"
          step="1"
          inputMode="numeric"
          value={value}
          onChange={(event) => set(event.target.value)}
          style={{ minWidth: 0, width: "100%", padding: "12px 13px", border: "1px solid #cfded4", borderRadius: 9, fontSize: 16, color: "#17251e", background: "#fff" }}
        />
        <span style={{ minWidth: 48, color: "#63756a", fontSize: 13 }}>{suffix}</span>
      </div>
    </label>
  );

  return (
    <section id="dpi-calculator" aria-label="Image DPI and print size calculator" style={{ maxWidth: 820, margin: "28px auto", padding: 22, border: "1px solid #dce8df", borderRadius: 16, background: "#fff", boxShadow: "0 12px 34px #163a200b" }}>
      <p style={{ margin: "0 0 18px", color: "#397252", fontSize: 12, fontWeight: 800, letterSpacing: 1.5 }}>FREE IMAGE DPI CALCULATOR</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 16 }}>
        {field("Image width", pixelsWide, setPixelsWide, "pixels")}
        {field("Image height", pixelsHigh, setPixelsHigh, "pixels")}
        {field("Target print resolution", dpi, setDpi, "DPI")}
      </div>
      {result ? (
        <div aria-live="polite" style={{ marginTop: 22, padding: 18, borderRadius: 12, background: "#f1f8f3", color: "#1e3929" }}>
          <h2 style={{ margin: "0 0 12px", fontSize: 19 }}>Estimated print size at {format(Number(dpi))} DPI</h2>
          <p style={{ margin: "0 0 5px", fontSize: 26, fontWeight: 800 }}>{format(result.widthIn)} × {format(result.heightIn)} inches</p>
          <p style={{ margin: 0, color: "#526b5b" }}>{format(result.widthCm)} × {format(result.heightCm)} cm · {format(result.megapixels)} megapixels</p>
          <div style={{ marginTop: 20, borderTop: "1px solid #d6e7da", paddingTop: 16 }}>
            <h3 style={{ margin: "0 0 12px", fontSize: 16 }}>Pixels needed for your print size</h3>
            <p style={{ margin: "0 0 12px", color: "#526b5b", fontSize: 13 }}>Enter the print dimensions below to estimate the pixel dimensions needed at the selected DPI.</p>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(150px,1fr))", gap: 14 }}>
              {field("Print width", printWidth, setPrintWidth, "inches")}
              {field("Print height", printHeight, setPrintHeight, "inches")}
            </div>
            <p style={{ margin: "14px 0 4px", fontWeight: 750 }}>Recommended minimum: {format(result.requiredW)} × {format(result.requiredH)} pixels</p>
            <p style={{ margin: 0, fontSize: 13, color: "#526b5b" }}>Your current image would provide approximately {format(result.actualDpiW)} × {format(result.actualDpiH)} effective pixels per inch at that print size.</p>
          </div>
        </div>
      ) : (
        <p role="status" style={{ marginTop: 18, padding: 14, borderRadius: 9, background: "#fff8e8", color: "#73551a" }}>Enter positive numbers up to 100,000 in every field to calculate print dimensions and required pixels.</p>
      )}
      <p style={{ margin: "14px 0 0", color: "#64766b", fontSize: 12, lineHeight: 1.6 }}>This is a mathematical estimate based on pixel dimensions and the selected DPI. It does not inspect image sharpness, focus, compression, colour, printer capability or paper quality.</p>
    </section>
  );
}

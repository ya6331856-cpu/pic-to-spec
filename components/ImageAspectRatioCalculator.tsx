"use client";

import { useMemo, useState } from "react";

const presets = [
  { label: "16:9 – Widescreen video", w: 16, h: 9 },
  { label: "4:3 – Classic display", w: 4, h: 3 },
  { label: "1:1 – Square", w: 1, h: 1 },
  { label: "3:2 – Photography", w: 3, h: 2 },
  { label: "9:16 – Vertical video", w: 9, h: 16 },
  { label: "2:3 – Portrait photo", w: 2, h: 3 },
  { label: "A4 – Paper proportion", w: 210, h: 297 },
];

function gcd(a: number, b: number): number {
  return b === 0 ? a : gcd(b, a % b);
}
function valid(value: string): number | null {
  const n = Number(value);
  return Number.isSafeInteger(n) && n > 0 && n <= 1000000 ? n : null;
}
function fmt(n: number): string {
  return new Intl.NumberFormat("en-US", { maximumFractionDigits: 2 }).format(n);
}

export default function ImageAspectRatioCalculator() {
  const [width, setWidth] = useState("1920");
  const [height, setHeight] = useState("1080");
  const [targetWidth, setTargetWidth] = useState("1280");
  const [preset, setPreset] = useState("custom");

  const result = useMemo(() => {
    const w = valid(width);
    const h = valid(height);
    const tw = valid(targetWidth);
    if (!w || !h || !tw) return null;
    const divisor = gcd(w, h);
    const ratioW = w / divisor;
    const ratioH = h / divisor;
    return {
      ratio: ratioW + ":" + ratioH,
      decimal: w / h,
      targetHeight: Math.round((tw * h) / w),
      targetWidthForHeight: Math.round((valid(height) || h) * (w / h)),
      megapixels: (w * h) / 1000000,
      landscape: w > h,
      square: w === h,
    };
  }, [width, height, targetWidth]);

  function applyPreset(value: string) {
    setPreset(value);
    if (value === "custom") return;
    const selected = presets[Number(value)];
    setWidth(String(selected.w * 100));
    setHeight(String(selected.h * 100));
  }

  const inputStyle: React.CSSProperties = {
    width: "100%", minWidth: 0, padding: "12px 13px", border: "1px solid #cfded4",
    borderRadius: 9, fontSize: 16, color: "#17251e", background: "#fff"
  };
  const field = (label: string, value: string, set: (v: string) => void) => (
    <label style={{ display: "block", color: "#24352c", fontSize: 14, fontWeight: 650 }}>
      {label}
      <input style={{ ...inputStyle, display: "block", marginTop: 7 }} type="number" min="1" max="1000000" step="1" inputMode="numeric" value={value} onChange={e => set(e.target.value)} />
    </label>
  );

  return (
    <section id="aspect-ratio-calculator" aria-label="Image aspect ratio calculator" style={{ maxWidth: 820, margin: "28px auto", padding: 22, border: "1px solid #dce8df", borderRadius: 16, background: "#fff", boxShadow: "0 12px 34px #163a200b" }}>
      <p style={{ margin: "0 0 18px", color: "#397252", fontSize: 12, fontWeight: 800, letterSpacing: 1.5 }}>FREE IMAGE ASPECT RATIO CALCULATOR</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(190px,1fr))", gap: 16 }}>
        {field("Image width", width, setWidth)}
        {field("Image height", height, setHeight)}
      </div>
      <label style={{ display: "block", marginTop: 18, color: "#24352c", fontSize: 14, fontWeight: 650 }}>
        Common aspect ratio presets
        <select value={preset} onChange={e => applyPreset(e.target.value)} style={{ ...inputStyle, display: "block", marginTop: 7 }}>
          <option value="custom">Custom dimensions (current values)</option>
          {presets.map((p, i) => <option key={p.label} value={String(i)}>{p.label}</option>)}
        </select>
      </label>
      {result ? (
        <div aria-live="polite" style={{ marginTop: 22, padding: 18, borderRadius: 12, background: "#f1f8f3", color: "#1e3929" }}>
          <h2 style={{ margin: "0 0 5px", fontSize: 17 }}>Simplified aspect ratio</h2>
          <p style={{ margin: "0 0 16px", fontSize: 34, fontWeight: 850 }}>{result.ratio}</p>
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(130px,1fr))", gap: 12 }}>
            <div><span style={{ color: "#617568", fontSize: 12 }}>Decimal ratio</span><p style={{ margin: "4px 0", fontWeight: 750 }}>{fmt(result.decimal)}</p></div>
            <div><span style={{ color: "#617568", fontSize: 12 }}>Image size</span><p style={{ margin: "4px 0", fontWeight: 750 }}>{fmt(result.megapixels)} MP</p></div>
            <div><span style={{ color: "#617568", fontSize: 12 }}>Orientation</span><p style={{ margin: "4px 0", fontWeight: 750 }}>{result.square ? "Square" : result.landscape ? "Landscape" : "Portrait"}</p></div>
          </div>
          <div style={{ marginTop: 18, borderTop: "1px solid #d6e7da", paddingTop: 16 }}>
            <h3 style={{ margin: "0 0 10px", fontSize: 16 }}>Resize while keeping this ratio</h3>
            {field("New width in pixels", targetWidth, setTargetWidth)}
            <p style={{ margin: "12px 0 0", fontSize: 20, fontWeight: 800 }}>New height: {fmt(result.targetHeight)} px</p>
            <p style={{ margin: "5px 0 0", color: "#526b5b", fontSize: 13 }}>Estimated dimensions: {fmt(Number(targetWidth))} × {fmt(result.targetHeight)} px. The height is rounded to the nearest whole pixel.</p>
          </div>
        </div>
      ) : (
        <p role="status" style={{ marginTop: 18, padding: 14, borderRadius: 9, background: "#fff8e8", color: "#73551a" }}>Enter positive whole-number dimensions from 1 to 1,000,000 pixels.</p>
      )}
      <p style={{ margin: "14px 0 0", color: "#64766b", fontSize: 12, lineHeight: 1.6 }}>This calculator works from numeric dimensions only. It does not upload, crop, stretch or resize an image file.</p>
    </section>
  );
}

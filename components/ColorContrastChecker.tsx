"use client";

import { useMemo, useState } from "react";
import type { CSSProperties } from "react";

function parseHex(input: string): [number, number, number] | null {
  let value = input.trim().replace(/^#/, "");
  if (/^[0-9a-fA-F]{3}$/.test(value)) value = value.split("").map((part) => part + part).join("");
  if (!/^[0-9a-fA-F]{6}$/.test(value)) return null;
  return [parseInt(value.slice(0, 2), 16), parseInt(value.slice(2, 4), 16), parseInt(value.slice(4, 6), 16)];
}

function luminance(rgb: [number, number, number]) {
  const channels = rgb.map((channel) => {
    const value = channel / 255;
    return value <= 0.04045 ? value / 12.92 : Math.pow((value + 0.055) / 1.055, 2.4);
  });
  return 0.2126 * channels[0] + 0.7152 * channels[1] + 0.0722 * channels[2];
}

function ratioText(value: number) {
  return value.toFixed(2) + ":1";
}

export default function ColorContrastChecker() {
  const [foreground, setForeground] = useState("#1F2937");
  const [background, setBackground] = useState("#FFFFFF");
  const [largeText, setLargeText] = useState(false);

  const result = useMemo(() => {
    const fg = parseHex(foreground);
    const bg = parseHex(background);
    if (!fg || !bg) return null;
    const first = luminance(fg);
    const second = luminance(bg);
    const contrast = (Math.max(first, second) + 0.05) / (Math.min(first, second) + 0.05);
    return {
      ratio: contrast,
      aa: contrast >= (largeText ? 3 : 4.5),
      aaa: contrast >= (largeText ? 4.5 : 7),
      foreground: "#" + fg.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase(),
      background: "#" + bg.map((v) => v.toString(16).padStart(2, "0")).join("").toUpperCase()
    };
  }, [foreground, background, largeText]);

  function swap() {
    setForeground(background);
    setBackground(foreground);
  }

  const fieldStyle: CSSProperties = { width: "100%", boxSizing: "border-box", border: "1px solid #cbdccf", borderRadius: 8, padding: "11px 12px", fontSize: 16, color: "#203329", background: "#fff" };
  const buttonStyle: React.CSSProperties = { border: "1px solid #cbdccf", borderRadius: 8, padding: "9px 12px", background: "#fff", color: "#244b34", fontWeight: 700, cursor: "pointer" };

  return (
    <section id="color-contrast-checker" aria-label="Color contrast checker" style={{ maxWidth: 860, margin: "28px auto", padding: 22, border: "1px solid #dce8df", borderRadius: 16, background: "#fff", boxShadow: "0 12px 34px #163a200b", color: "#203329" }}>
      <p style={{ margin: "0 0 16px", color: "#397252", fontSize: 12, fontWeight: 800, letterSpacing: 1.5 }}>FREE WCAG COLOR CONTRAST CHECKER</p>
      <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(220px,1fr))", gap: 14 }}>
        <label style={{ display: "block", fontWeight: 700, fontSize: 14 }}>
          Text / foreground color
          <div style={{ display: "flex", gap: 8, marginTop: 7 }}>
            <input aria-label="Text foreground color" type="color" value={parseHex(foreground) ? "#" + parseHex(foreground)!.map(v => v.toString(16).padStart(2,"0")).join("") : "#1f2937"} onChange={e => setForeground(e.target.value)} style={{ width: 48, height: 44, padding: 3, border: "1px solid #cbdccf", borderRadius: 8, background: "#fff" }} />
            <input aria-label="Foreground HEX code" value={foreground} onChange={e => setForeground(e.target.value)} placeholder="#1F2937" style={fieldStyle} />
          </div>
        </label>
        <label style={{ display: "block", fontWeight: 700, fontSize: 14 }}>
          Background color
          <div style={{ display: "flex", gap: 8, marginTop: 7 }}>
            <input aria-label="Background color" type="color" value={parseHex(background) ? "#" + parseHex(background)!.map(v => v.toString(16).padStart(2,"0")).join("") : "#ffffff"} onChange={e => setBackground(e.target.value)} style={{ width: 48, height: 44, padding: 3, border: "1px solid #cbdccf", borderRadius: 8, background: "#fff" }} />
            <input aria-label="Background HEX code" value={background} onChange={e => setBackground(e.target.value)} placeholder="#FFFFFF" style={fieldStyle} />
          </div>
        </label>
      </div>
      <div style={{ display: "flex", gap: 9, flexWrap: "wrap", marginTop: 14 }}>
        <button type="button" onClick={swap} style={buttonStyle}>Swap colors</button>
        <button type="button" onClick={() => { setForeground("#FFFFFF"); setBackground("#000000"); }} style={buttonStyle}>White on black</button>
        <button type="button" onClick={() => { setForeground("#1F2937"); setBackground("#FFFFFF"); }} style={buttonStyle}>Dark on white</button>
        <button type="button" onClick={() => { setForeground("#FFFFFF"); setBackground("#2563EB"); }} style={buttonStyle}>White on blue</button>
      </div>
      <label style={{ display: "flex", alignItems: "center", gap: 9, marginTop: 17, fontSize: 14, color: "#344b3b" }}>
        <input type="checkbox" checked={largeText} onChange={e => setLargeText(e.target.checked)} />
        Check as large text (18 pt regular or 14 pt bold and above)
      </label>
      <div aria-live="polite" style={{ marginTop: 20, border: "1px solid #dce8df", borderRadius: 12, overflow: "hidden" }}>
        <div style={{ padding: 18, background: result ? result.background : "#fff", color: result ? result.foreground : "#1f2937", minHeight: 105, display: "flex", flexDirection: "column", justifyContent: "center" }}>
          <strong style={{ fontSize: largeText ? 30 : 18 }}>The quick brown fox jumps</strong>
          <span style={{ marginTop: 5, fontSize: 14 }}>Preview text using your selected foreground and background colors.</span>
        </div>
        <div style={{ padding: 16, background: "#f7fbf8" }}>
          {result ? <>
            <p style={{ margin: 0, color: "#63766a", fontSize: 12, fontWeight: 800, letterSpacing: 1 }}>CONTRAST RATIO</p>
            <strong style={{ display: "block", fontSize: 34, marginTop: 3, color: "#203329" }}>{ratioText(result.ratio)}</strong>
            <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(145px,1fr))", gap: 9, marginTop: 13 }}>
              <div style={{ padding: 11, borderRadius: 8, background: result.aa ? "#e8f5ec" : "#fff0ee", color: result.aa ? "#21623b" : "#a12d2d" }}>
                <b>WCAG AA</b><div style={{ fontSize: 13, marginTop: 3 }}>{result.aa ? "Pass" : "Fail"} · {largeText ? "3:1" : "4.5:1"} required</div>
              </div>
              <div style={{ padding: 11, borderRadius: 8, background: result.aaa ? "#e8f5ec" : "#fff0ee", color: result.aaa ? "#21623b" : "#a12d2d" }}>
                <b>WCAG AAA</b><div style={{ fontSize: 13, marginTop: 3 }}>{result.aaa ? "Pass" : "Fail"} · {largeText ? "4.5:1" : "7:1"} required</div>
              </div>
            </div>
            <p style={{ margin: "12px 0 0", color: "#63766a", fontSize: 12 }}>Foreground {result.foreground} · Background {result.background}. This checks text contrast only, not every WCAG requirement.</p>
          </> : <p role="alert" style={{ margin: 0, color: "#a12d2d" }}>Enter valid HEX colors, such as #123 or #112233, to calculate the contrast ratio.</p>}
        </div>
      </div>
      <p style={{ margin: "13px 0 0", fontSize: 12, color: "#63766a" }}>Calculations follow the WCAG relative luminance and contrast ratio method. The preview is illustrative; test your final design in its real layout.</p>
    </section>
  );
}

"use client";

import { useMemo, useState } from "react";
import ToolSearch from "@/components/ToolSearch";

function validatePinterestLink(value: string) {
  try {
    const url = new URL(value.trim());
    const host = url.hostname.toLowerCase().replace(/^www\./, "");
    if (host !== "pinterest.com" && host !== "pin.it") return false;
    if (host === "pinterest.com") return /^\/pin\/\d+\/?$/.test(url.pathname);
    return url.pathname.length > 1;
  } catch {
    return false;
  }
}

export default function PinterestDownloader() {
  const [pinUrl, setPinUrl] = useState("");
  const valid = useMemo(() => validatePinterestLink(pinUrl), [pinUrl]);
  const [copied, setCopied] = useState(false);

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(pinUrl.trim());
      setCopied(true);
    } catch {
      setCopied(false);
    }
  }

  return (
    <main style={{ maxWidth: 820, margin: "38px auto", padding: 20, color: "#17251e" }}>
      <div className="tool-page-top">
        <a href="/" style={{ color: "#14634b", fontWeight: 700, textDecoration: "none" }}>← PicToSpec home</a>
        <ToolSearch />
      </div>
      <p style={{ fontSize: 11, letterSpacing: 2, color: "#14634b", fontWeight: 800, marginTop: 35 }}>PINTEREST PIN DOWNLOAD HELPER</p>
      <h1 style={{ fontSize: "clamp(32px,6vw,46px)", letterSpacing: -1.5, margin: "10px 0" }}>Pinterest Image &amp; Video Downloader</h1>
      <p style={{ color: "#75847c", lineHeight: 1.7 }}>
        Paste a Pinterest Pin link to open the original Pin and check its available download options.
        Download availability is controlled by Pinterest and the Pin owner; this helper does not bypass
        private content, login restrictions or creator download settings.
      </p>
      <section style={{ marginTop: 24, padding: 22, border: "1px solid #dce7df", borderRadius: 14, background: "#fbfdfb" }}>
        <label htmlFor="pinterest-pin-url" style={{ display: "block", fontWeight: 750, marginBottom: 8 }}>Pinterest Pin URL</label>
        <input
          id="pinterest-pin-url"
          type="url"
          value={pinUrl}
          onChange={event => { setPinUrl(event.target.value); setCopied(false); }}
          placeholder="https://www.pinterest.com/pin/123456789/"
          style={{ width: "100%", boxSizing: "border-box", padding: 14, border: "1px solid #cbdccf", borderRadius: 9, fontSize: 15, color: "#203329", background: "#fff" }}
        />
        <p aria-live="polite" style={{ minHeight: 22, fontSize: 13, color: pinUrl && !valid ? "#a12d2d" : "#63766a" }}>
          {pinUrl ? valid ? "Pinterest Pin link looks valid." : "Enter a Pinterest Pin URL or pin.it short link." : "Paste a link to a public Pin you are allowed to download."}
        </p>
        <div style={{ display: "flex", gap: 10, flexWrap: "wrap" }}>
          <a
            href={valid ? pinUrl.trim() : undefined}
            target="_blank"
            rel="noopener noreferrer"
            aria-disabled={!valid}
            onClick={event => { if (!valid) event.preventDefault(); }}
            style={{ display: "inline-flex", alignItems: "center", justifyContent: "center", padding: "12px 17px", borderRadius: 9, background: valid ? "#176b4b" : "#aab8ae", color: "#fff", textDecoration: "none", fontWeight: 750, pointerEvents: valid ? "auto" : "none" }}
          >Open Pin on Pinterest ↗</a>
          <button type="button" onClick={copyLink} disabled={!valid} style={{ padding: "12px 17px", borderRadius: 9, border: "1px solid #cbdccf", background: "#fff", color: "#244b34", fontWeight: 700, cursor: valid ? "pointer" : "not-allowed" }}>
            {copied ? "Link copied" : "Copy Pin link"}
          </button>
        </div>
      </section>

      <section style={{ marginTop: 24, display: "grid", gridTemplateColumns: "repeat(auto-fit,minmax(230px,1fr))", gap: 14 }}>
        <article style={{ padding: 18, border: "1px solid #e0e9e2", borderRadius: 12 }}>
          <h2 style={{ margin: "0 0 8px", fontSize: 19 }}>Download an image Pin</h2>
          <ol style={{ paddingLeft: 20, color: "#52665a", lineHeight: 1.7, fontSize: 14 }}>
            <li>Open the Pin in Pinterest.</li>
            <li>Tap or click the options menu.</li>
            <li>Choose <b>Download image</b> if Pinterest shows it.</li>
            <li>Check your Downloads folder or Photos/Gallery.</li>
          </ol>
        </article>
        <article style={{ padding: 18, border: "1px solid #e0e9e2", borderRadius: 12 }}>
          <h2 style={{ margin: "0 0 8px", fontSize: 19 }}>Download a video Pin</h2>
          <ol style={{ paddingLeft: 20, color: "#52665a", lineHeight: 1.7, fontSize: 14 }}>
            <li>Open the video Pin in the Pinterest app.</li>
            <li>Tap the Pin options menu.</li>
            <li>Use <b>Download</b> only if Pinterest makes it available.</li>
            <li>If no download option appears, ask the creator for permission or a download copy.</li>
          </ol>
        </article>
      </section>
      <p style={{ marginTop: 18, padding: 14, borderRadius: 10, background: "#fff8e8", color: "#76521c", fontSize: 13, lineHeight: 1.65 }}>
        <b>Important:</b> Pinterest does not provide a universal download option for every Pin.
        Some video Pins may be downloadable only when the creator enables downloads for eligible
        full-screen videos. Respect copyright and use downloaded media only when you have permission
        or a valid right to use it.
      </p>
    </main>
  );
}

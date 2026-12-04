import type { Metadata } from "next";
import DeveloperTool from "@/components/DeveloperTool";
import UrlEncoderDecoderGuide from "@/components/UrlEncoderDecoderGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

export const metadata: Metadata = {
  title: "URL Encoder & Decoder — Encode URL Components Online",
  description:
    "Encode URL components or complete URLs and decode percent-encoded text online. Understand encodeURI vs encodeURIComponent with this free browser-based tool.",
  alternates: { canonical: "/url-encoder-decoder" },
  openGraph: {
    title: "URL Encoder & Decoder | PicToSpec",
    description:
      "Encode one URL component or a complete URI, decode percent-encoded text and learn which mode to use.",
    type: "website",
    url: "https://pictospec.com/url-encoder-decoder",
  },
  twitter: {
    card: "summary",
    title: "URL Encoder & Decoder | PicToSpec",
    description:
      "Encode URL components or complete URLs and decode percent-encoded text in your browser.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/url-encoder-decoder"
        name="URL Encoder and Decoder"
        description="Encode a complete URI or an individual URL component and decode percent-encoded text using standard browser URI functions."
        applicationCategory="DeveloperApplication"
        features={[
          "Encode a complete URI using encodeURI",
          "Encode one URL component using encodeURIComponent",
          "Decode a complete URI using decodeURI",
          "Decode one URI component using decodeURIComponent",
          "Support Unicode text through UTF-8 percent-encoding",
          "Process text locally in the browser",
        ]}
      />
      <DeveloperTool kind="url-encoder-decoder" />
      <UrlEncoderDecoderGuide />
    </>
  );
}

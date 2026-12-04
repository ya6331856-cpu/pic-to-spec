import type { Metadata } from "next";
import TextTool from "@/components/TextTool";
import Base64EncoderDecoderGuide from "@/components/Base64EncoderDecoderGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

export const metadata: Metadata = {
  title: "Base64 Encoder & Decoder — Free Online UTF-8 Text Converter",
  description:
    "Encode UTF-8 text to standard Base64 or decode Base64 back to readable text in your browser. Free text-only converter; no file upload required.",
  alternates: { canonical: "/base64-encoder-decoder" },
  openGraph: {
    title: "Base64 Encoder & Decoder | PicToSpec",
    description:
      "Convert UTF-8 text to standard Base64 or decode Base64 back into text locally in your browser.",
    type: "website",
    url: "https://pictospec.com/base64-encoder-decoder",
  },
  twitter: {
    card: "summary",
    title: "Base64 Encoder & Decoder | PicToSpec",
    description:
      "Encode UTF-8 text as standard Base64 or decode Base64 values back into text.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/base64-encoder-decoder"
        name="Base64 Encoder and Decoder"
        description="Encode UTF-8 text to standard Base64 and decode standard Base64 values back into UTF-8 text in the browser."
        applicationCategory="UtilitiesApplication"
        features={[
          "Encode plain text as standard Base64",
          "Decode standard Base64 values as UTF-8 text",
          "Support Unicode text through UTF-8 encoding",
          "Copy converted text from the result area",
          "Process text locally in the browser",
        ]}
      />
      <TextTool kind="base64-encoder-decoder" />
      <Base64EncoderDecoderGuide />
    </>
  );
}

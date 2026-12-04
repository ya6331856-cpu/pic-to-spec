import type { Metadata } from "next";
import QRTool from "@/components/QRTool";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "QR Code Generator — Create & Download PNG QR Codes | PicToSpec";
const description = "Create a QR code from a website URL or text. Choose PNG size and error correction, preview and download locally in your browser.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/qr-code-generator" },
  openGraph: { type: "website", url: "https://pictospec.com/qr-code-generator", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/qr-code-generator"
        name="QR Code Generator"
        description="Generate and download a QR code PNG from a URL or text in the browser, with adjustable output size and error correction."
        applicationCategory="UtilitiesApplication"
        features={[
          "Generate QR codes from URLs or text",
          "Choose 128, 256, 512 or 1024 pixel output",
          "Select Low, Medium, Quartile or High error correction",
          "Preview and download a PNG QR code",
          "Generate locally in the browser",
        ]}
      />
      <QRTool />
      <ToolKnowledgeGuide tool="qr-code-generator" />
    </>
  );
}

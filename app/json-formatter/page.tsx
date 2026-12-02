import type { Metadata } from "next";
import TextTool from "@/components/TextTool";
import JsonFormatterGuide from "@/components/JsonFormatterGuide";

const pageTitle = "JSON Formatter Online – Beautify & Minify JSON | PicToSpec";
const pageDescription =
  "Format, beautify, minify and check JSON syntax online. Choose 2- or 4-space indentation or compact output with this free browser-based JSON formatter.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/json-formatter" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/json-formatter",
    siteName: "PicToSpec",
    title: pageTitle,
    description: pageDescription,
  },
  twitter: {
    card: "summary_large_image",
    title: pageTitle,
    description: pageDescription,
  },
};

export default function Page() {
  return (
    <>
      <TextTool kind="json-formatter" />
      <JsonFormatterGuide />
    </>
  );
}

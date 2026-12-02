import type { Metadata } from "next";
import FormatterTool from "@/components/FormatterTool";
import ToolStructuredData from "@/components/ToolStructuredData";
import JsonToXmlGuide from "@/components/JsonToXmlGuide";

export const metadata: Metadata = {
  title: "JSON to XML Converter Online – Free Browser Tool",
  description:
    "Convert JSON objects and arrays to XML online. Choose a root element, map nested data and escape special characters. Free browser-based converter.",
  alternates: { canonical: "/json-to-xml-converter" },
  openGraph: {
    title: "JSON to XML Converter Online | PicToSpec",
    description:
      "Turn valid JSON into readable XML in your browser. Choose the root tag and see how objects, arrays, values and special characters are converted.",
    type: "website",
    url: "https://pictospec.com/json-to-xml-converter",
  },
  twitter: {
    card: "summary",
    title: "JSON to XML Converter | PicToSpec",
    description:
      "Convert JSON objects and arrays to XML, choose a root element and copy or download the result.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/json-to-xml-converter"
        name="JSON to XML Converter"
        description="A browser-based converter that parses JSON and generates XML. Object properties become child elements, nested objects become nested elements, array entries become item elements, and common XML-sensitive characters are escaped."
        applicationCategory="DeveloperApplication"
        features={[
          "Convert valid JSON values into an XML document",
          "Choose a custom XML root element",
          "Convert nested JSON objects into nested XML elements",
          "Represent array entries as repeated item elements",
          "Escape ampersand, angle bracket, quote and apostrophe characters",
          "Copy XML output or download formatted.xml",
          "Process the input locally in the browser",
        ]}
      />
      <FormatterTool kind="json-xml" />
      <JsonToXmlGuide />
    </>
  );
}

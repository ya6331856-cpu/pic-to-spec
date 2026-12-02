import type { Metadata } from "next";
import ValidationConversionTool from "@/components/ValidationConversionTool";
import ToolStructuredData from "@/components/ToolStructuredData";
import XmlToJsonGuide from "@/components/XmlToJsonGuide";

export const metadata: Metadata = {
  title: "XML to JSON Converter Online – Convert XML Free",
  description:
    "Convert XML to formatted JSON online. Map attributes, nested elements and repeated tags to JSON objects and arrays. Free browser-based converter.",
  alternates: { canonical: "/xml-to-json-converter" },
  openGraph: {
    title: "XML to JSON Converter Online | PicToSpec",
    description:
      "Convert well-formed XML into readable JSON with attributes, nested elements and repeated sibling tags mapped in your browser.",
    type: "website",
    url: "https://pictospec.com/xml-to-json-converter",
  },
  twitter: {
    card: "summary",
    title: "XML to JSON Converter | PicToSpec",
    description:
      "Turn XML into formatted JSON. Understand how attributes, nested tags and repeated elements are represented.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/xml-to-json-converter"
        name="XML to JSON Converter"
        description="A browser-based converter that parses well-formed XML and exports formatted JSON, mapping attributes under @attributes, repeated sibling elements to arrays and mixed direct text to #text."
        applicationCategory="DeveloperApplication"
        features={[
          "Convert well-formed XML text into formatted JSON",
          "Preserve nested element relationships as nested objects",
          "Map XML attributes into an @attributes object",
          "Group repeated sibling elements into JSON arrays",
          "Represent mixed direct text with a #text property",
          "Copy JSON output or download converted.json",
          "Process the input locally in the browser",
        ]}
      />
      <ValidationConversionTool mode="xml" />
      <XmlToJsonGuide />
    </>
  );
}

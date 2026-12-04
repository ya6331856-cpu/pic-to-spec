import type { Metadata } from "next";
import DeveloperTool from "@/components/DeveloperTool";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "CSV to JSON & JSON to CSV Converter Online | PicToSpec";
const description = "Convert CSV rows to JSON objects or JSON arrays to CSV. Handle quoted fields, choose delimiters and protect spreadsheet exports in your browser.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/csv-json-converter" },
  openGraph: { type: "website", url: "https://pictospec.com/csv-json-converter", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/csv-json-converter"
        name="CSV to JSON and JSON to CSV Converter"
        description="Convert header-based CSV rows into JSON objects or arrays of JSON objects into CSV locally in the browser."
        applicationCategory="DeveloperApplication"
        features={[
          "Convert CSV header rows and records into JSON objects",
          "Convert arrays of JSON objects into CSV columns",
          "Parse quoted commas, escaped quotes and line breaks",
          "Choose a CSV delimiter",
          "Optionally flatten nested JSON objects",
          "Optionally prefix formula-like spreadsheet values",
          "Copy or download converted data locally",
        ]}
      />
      <DeveloperTool kind="csv-json-converter" />
      <ToolKnowledgeGuide tool="csv-json-converter" />
    </>
  );
}

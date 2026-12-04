import type { Metadata } from "next";
import CsvToExcelTool from "@/components/CsvToExcelTool";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "CSV to Excel Converter — Create XLSX Online | PicToSpec";
const description = "Convert pasted CSV data into a real Excel XLSX workbook. Choose comma, semicolon or tab delimiters and preserve leading zeros with browser-based processing.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/csv-to-excel-converter" },
  openGraph: { type: "website", url: "https://pictospec.com/csv-to-excel-converter", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/csv-to-excel-converter"
        name="CSV to Excel XLSX Converter"
        description="Convert pasted CSV text into a real single-sheet XLSX workbook in the browser, storing values as text to preserve identifiers and leading zeros."
        applicationCategory="UtilitiesApplication"
        features={[
          "Convert pasted CSV text into a real XLSX workbook",
          "Choose comma, semicolon or tab delimiters",
          "Validate unique non-empty header names",
          "Preserve leading zeros and long identifiers as text",
          "Create one worksheet named CSV Export",
          "Generate the workbook locally in the browser",
        ]}
      />
      <CsvToExcelTool />
      <ToolKnowledgeGuide tool="csv-to-excel-converter" />
    </>
  );
}

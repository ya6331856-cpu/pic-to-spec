import type { Metadata } from "next";
import UtilityTool from "@/components/UtilityTool";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "CSV Cleaner Online — Trim Cells & Remove Duplicate Rows | PicToSpec";
const description = "Clean CSV data by trimming cell whitespace, removing blank rows and exact duplicate records, with optional spreadsheet-safe output in your browser.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/csv-cleaner" },
  openGraph: { type: "website", url: "https://pictospec.com/csv-cleaner", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/csv-cleaner"
        name="CSV Cleaner"
        description="Clean comma-delimited CSV locally by trimming whitespace, removing completely blank data rows and exact duplicate records."
        applicationCategory="UtilitiesApplication"
        features={[
          "Trim leading and trailing cell whitespace",
          "Remove completely blank data rows",
          "Remove exact duplicate data rows while keeping the first occurrence",
          "Optionally prefix formula-like cells for spreadsheet safety",
          "Upload CSV files up to 10 MB or paste CSV text",
          "Copy or download the cleaned CSV locally",
        ]}
      />
      <UtilityTool kind="csv-cleaner" />
      <ToolKnowledgeGuide tool="csv-cleaner" />
    </>
  );
}

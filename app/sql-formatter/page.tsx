import type { Metadata } from "next";
import ScheduleDeveloperTools from "@/components/ScheduleDeveloperTools";
import SqlFormatterGuide from "@/components/SqlFormatterGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const pageTitle = "SQL Formatter Online – Beautify SQL Queries | PicToSpec";
const pageDescription =
  "Format SQL queries with readable clause breaks, uppercase keywords and consistent spacing. Copy or download formatted SQL in your browser.";

export const metadata: Metadata = {
  title: pageTitle,
  description: pageDescription,
  alternates: { canonical: "/sql-formatter" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/sql-formatter",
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
      <ToolStructuredData
        path="/sql-formatter"
        name="SQL Formatter Online"
        description="Format SQL text in the browser with readable clause breaks, uppercase common keywords, operator spacing, and copy or SQL file download. This lightweight tool does not parse, validate or execute SQL."
        applicationCategory="DeveloperApplication"
        features={[
          "Format SQL text with common clause line breaks",
          "Uppercase recognised SQL keywords",
          "Place comma-separated items on separate lines",
          "Add readable spacing around common operators",
          "Copy formatted SQL to the clipboard",
          "Download formatted text as a .sql file",
          "Process SQL text locally in the browser",
          "No database connection, query execution or syntax validation",
        ]}
      />
      <ScheduleDeveloperTools mode="sql" />
      <SqlFormatterGuide />
    </>
  );
}

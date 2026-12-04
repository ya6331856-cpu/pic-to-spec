import type { Metadata } from "next";
import ScheduleDeveloperTools from "@/components/ScheduleDeveloperTools";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "Cron Expression Generator — Build & Explain Schedules | PicToSpec";
const description = "Build and validate standard five-field cron expressions with presets, numeric field controls and plain-language explanations in your browser.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/cron-expression-generator" },
  openGraph: { type: "website", url: "https://pictospec.com/cron-expression-generator", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/cron-expression-generator"
        name="Five-Field Cron Expression Generator"
        description="Build and validate standard five-field cron expressions using numeric values, lists, ranges and steps, with a plain-language explanation."
        applicationCategory="DeveloperApplication"
        features={[
          "Generate standard five-field cron expressions",
          "Use common schedule presets",
          "Edit minute, hour, day, month and weekday fields",
          "Validate numeric values, lists, ranges and step syntax",
          "Explain common schedule patterns",
          "Copy or download expressions locally",
        ]}
      />
      <ScheduleDeveloperTools mode="cron" />
      <ToolKnowledgeGuide tool="cron-expression-generator" />
    </>
  );
}

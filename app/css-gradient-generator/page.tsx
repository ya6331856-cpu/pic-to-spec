import type { Metadata } from "next";
import CssGradientGenerator from "@/components/CssGradientGenerator";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "CSS Gradient Generator — Create Linear & Radial Gradients | PicToSpec";
const description = "Create CSS linear and circular radial gradients with adjustable angles and colour stops. Preview the design and copy CSS locally.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/css-gradient-generator" },
  openGraph: { type: "website", url: "https://pictospec.com/css-gradient-generator", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/css-gradient-generator"
        name="CSS Gradient Generator"
        description="Generate CSS linear-gradient and circular radial-gradient backgrounds with two to six editable hexadecimal colour stops and a live preview."
        applicationCategory="DeveloperApplication"
        features={[
          "Create linear CSS gradients with adjustable angle",
          "Create circular radial CSS gradients",
          "Edit two to six colour stops and positions",
          "Preview the generated gradient",
          "Copy a CSS background declaration",
        ]}
      />
      <CssGradientGenerator />
      <ToolKnowledgeGuide tool="css-gradient-generator" />
    </>
  );
}

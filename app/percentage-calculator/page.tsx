import type { Metadata } from "next";
import QuickTool from "@/components/QuickTool";

const title = "Percentage Calculator – Find Percentages Online";
const description = "Calculate what percent one number is of another, find a percentage of a value, and check percentage results with this free online calculator.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "percentage calculator",
    "percent calculator",
    "calculate percentage online",
    "what percentage is one number of another",
    "find what percent of a number",
    "calculate percentage of a value",
    "part divided by whole percentage calculator",
    "percentage calculator for marks and scores",
    "calculate percentage from total value",
    "online percent finder",
    "how to work out a percentage",
    "percentage calculation formula"
  ],
  alternates: { canonical: "/percentage-calculator" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/percentage-calculator",
    title,
    description,
    siteName: "PicToSpec"
  },
  twitter: {
    card: "summary",
    title,
    description
  }
};

export default function Page() {
  return <QuickTool kind="percentage" />;
}

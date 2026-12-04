import type { Metadata } from "next";
import QuickTool from "@/components/QuickTool";

const title = "Discount Calculator – Sale Price, Discount Amount & Savings";
const description = "Find the price after discount in seconds. Enter the original price and discount percentage to calculate your savings and final sale price online.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "discount calculator",
    "percentage discount calculator",
    "sale price calculator",
    "calculate discount amount",
    "price after discount calculator",
    "online shopping discount calculator",
    "how much will I save on a discount",
    "original price and discount percentage calculator",
    "calculate final price after 10 percent discount",
    "calculate sale price after 20 percent off",
    "discount savings calculator",
    "marked price discount calculator"
  ],
  alternates: { canonical: "/discount-calculator" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/discount-calculator",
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
  return <QuickTool kind="discount" />;
}

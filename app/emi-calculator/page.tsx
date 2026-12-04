import type { Metadata } from "next";
import QuickTool from "@/components/QuickTool";

const title = "EMI Calculator – Monthly Loan EMI, Interest & Total Cost";
const description = "Calculate monthly loan EMI online from the loan amount, annual interest rate and tenure. See estimated interest and total repayment before comparing loan offers.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "EMI calculator",
    "loan EMI calculator",
    "monthly EMI calculator",
    "calculate home loan EMI",
    "personal loan EMI calculator",
    "car loan EMI calculator",
    "loan monthly payment calculator",
    "EMI calculator with interest and total payment",
    "calculate EMI by loan amount interest rate and tenure",
    "online loan repayment calculator",
    "monthly instalment calculator",
    "loan interest calculator"
  ],
  alternates: { canonical: "/emi-calculator" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/emi-calculator",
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
  return <QuickTool kind="emi" />;
}

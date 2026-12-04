import type { Metadata } from "next";
import HomePageClient from "@/components/HomePageClient";

const title = "Free Online Image, PDF, Text & Calculator Tools | PicToSpec";
const description = "Use free browser-based tools to compress and convert images, manage PDFs, calculate GST and EMI, format text and data, and more. No account required.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/",
    title,
    description,
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
  },
};

export default function Home() {
  return <HomePageClient />;
}

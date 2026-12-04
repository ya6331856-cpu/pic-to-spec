import type { Metadata } from "next";
import PasswordTool from "@/components/PasswordTool";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "Strong Password Generator — Create Random Passwords | PicToSpec";
const description = "Generate a random 8–64 character password with uppercase, lowercase, numbers and symbols using your browser's cryptographic random generator.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/password-generator" },
  openGraph: { type: "website", url: "https://pictospec.com/password-generator", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/password-generator"
        name="Strong Random Password Generator"
        description="Generate a unique random password of 8 to 64 characters with selected character groups using the browser Web Crypto API."
        applicationCategory="UtilitiesApplication"
        features={[
          "Generate passwords from 8 to 64 characters",
          "Select uppercase letters, lowercase letters, numbers and symbols",
          "Include at least one character from every selected group",
          "Use cryptographic random values with unbiased character selection",
          "Generate locally in the browser without a password-processing server",
        ]}
      />
      <PasswordTool />
      <ToolKnowledgeGuide tool="password-generator" />
    </>
  );
}

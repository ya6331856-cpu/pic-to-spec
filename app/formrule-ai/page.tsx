import type { Metadata } from "next";
import FormRuleTool from "@/components/FormRuleTool";

export const metadata: Metadata = {
  title: "FormRule AI – Free Exam Photo & Signature Checker",
  description: "Read photo and signature rules from an exam notice, PDF or screenshot. Review suggested requirements and prepare a ZIP pack in your browser, free with no sign-up.",
  alternates: { canonical: "https://pictospec.com/formrule-ai" }
};

export default function Page() { return <FormRuleTool />; }

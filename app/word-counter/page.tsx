import type { Metadata } from "next";
import TextTool from "@/components/TextTool";
import ToolKnowledgeGuide from "@/components/ToolKnowledgeGuide";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "Word Counter Online — Count Words, Characters & Lines | PicToSpec";
const description = "Count words, characters, sentences, paragraphs and lines as you type. Free browser-based word counter for essays, articles, posts and drafts.";

export const metadata: Metadata = {
  title,
  description,
  alternates: { canonical: "/word-counter" },
  openGraph: { type: "website", url: "https://pictospec.com/word-counter", title, description },
  twitter: { card: "summary", title, description },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/word-counter"
        name="Word and Character Counter"
        description="Count words, characters, sentences, paragraphs and lines in text locally in the browser."
        applicationCategory="UtilitiesApplication"
        features={[
          "Count words as whitespace-separated groups",
          "Count visible characters with browser grapheme support where available",
          "Estimate sentences, paragraphs and lines",
          "Update counts while typing or pasting text",
          "Process text locally in the browser",
        ]}
      />
      <TextTool kind="word-counter" />
      <ToolKnowledgeGuide tool="word-counter" />
    </>
  );
}

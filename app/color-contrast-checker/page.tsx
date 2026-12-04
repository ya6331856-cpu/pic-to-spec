import type { Metadata } from "next";
import ColorContrastChecker from "@/components/ColorContrastChecker";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "WCAG Color Contrast Checker – Test HEX Text & Background";
const description = "Check text and background color contrast with this free WCAG checker. Enter HEX colors, preview your design and test WCAG AA and AAA contrast ratios for normal or large text.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "WCAG color contrast checker",
    "color contrast checker online",
    "HEX color contrast checker",
    "text and background contrast checker",
    "WCAG AA contrast checker",
    "WCAG AAA contrast checker",
    "check color contrast ratio",
    "accessibility contrast checker for website",
    "foreground background color contrast",
    "contrast ratio calculator for text",
    "check if text color is accessible",
    "large text contrast checker",
    "web design color accessibility test",
    "CSS color contrast checker",
    "free online WCAG contrast tool",
    "HEX code accessibility checker",
    "website button color contrast test",
    "RGB color contrast calculator"
  ],
  alternates: { canonical: "/color-contrast-checker" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/color-contrast-checker",
    title,
    description,
    siteName: "PicToSpec"
  },
  twitter: { card: "summary", title, description }
};

const faqs = [
  ["What does a color contrast checker do?", "It calculates the contrast ratio between a foreground color, such as text, and its background. It compares the ratio with WCAG AA and AAA text contrast thresholds."],
  ["What is a WCAG contrast ratio?", "It is a numeric measure comparing the relative luminance of two colors. The ratio ranges from 1:1 for identical luminance to 21:1 for black against white."],
  ["What contrast ratio is required for WCAG AA normal text?", "WCAG AA requires at least 4.5:1 for normal text. Large text requires at least 3:1."],
  ["What contrast ratio is required for WCAG AAA?", "WCAG AAA requires at least 7:1 for normal text and 4.5:1 for large text."],
  ["What counts as large text in WCAG?", "Large-scale text is generally at least 18 point regular or 14 point bold. In CSS terms, this is approximately 24 CSS pixels regular or 18.66 CSS pixels bold."],
  ["Can I enter short HEX codes?", "Yes. The checker accepts three-digit and six-digit HEX notation, with or without the leading #, such as #123 or #112233."],
  ["Can I use the color picker controls?", "Yes. Use the native color input to choose a foreground or background color, or type its HEX code directly."],
  ["What is relative luminance?", "Relative luminance represents the perceived brightness of a color calculated from its linearized sRGB red, green and blue components using WCAG coefficients."],
  ["Does passing AA mean my whole website is accessible?", "No. This tool evaluates a pair of text and background colors only. Accessibility also involves keyboard access, semantics, focus indicators, labels, motion, structure and many other requirements."],
  ["Does this checker evaluate icons and UI components?", "The displayed thresholds are for text. WCAG has separate non-text contrast requirements for meaningful graphical objects and user-interface components; this simple checker does not certify those cases."],
  ["Why can a color pair pass for large text but fail for normal text?", "Large text has lower minimum contrast thresholds under WCAG. A ratio between 3:1 and 4.49:1 can pass AA for large text but fail AA for normal text."],
  ["How can I improve a failing contrast ratio?", "Darken the foreground, lighten the background, or choose a more distinct color pair. Recheck the ratio and verify the colors in the actual design, including hover and focus states."]
];

export default function ColorContrastCheckerPage() {
  return (
    <>
      <ColorContrastChecker />
      <main className="seo-page">
        <ToolStructuredData
          path="/color-contrast-checker"
          name="WCAG Color Contrast Checker"
          description="Calculate WCAG text contrast ratios for HEX foreground and background colors, preview the pair and check AA and AAA thresholds for normal or large text."
          applicationCategory="UtilitiesApplication"
          features={[
            "Calculate WCAG relative luminance contrast ratio",
            "Check AA and AAA text thresholds",
            "Test normal and large text",
            "Choose colors with HEX inputs or color pickers",
            "Preview foreground and background color combinations"
          ]}
        />
        <p className="kicker">WCAG TEXT ACCESSIBILITY TOOL</p>
        <h2>Check the Contrast Between Text and Background Colors</h2>
        <p className="lead">
          Use this free WCAG color contrast checker to test whether a text color is sufficiently
          distinct from its background. Enter foreground and background HEX values, preview the
          combination, and calculate its contrast ratio. The checker reports WCAG AA and AAA
          results for normal or large text so you can make more informed design decisions.
        </p>
        <a className="seo-cta" href="#color-contrast-checker">Check color contrast</a>

        <h2>How to use the WCAG contrast checker</h2>
        <ol>
          <li>Enter a foreground HEX code for your text color, or choose one with the color picker.</li>
          <li>Enter the background HEX code or select a background color.</li>
          <li>Review the live preview and calculated contrast ratio.</li>
          <li>Select the large-text option if the text meets the WCAG large-scale text definition.</li>
          <li>Check whether the color pair passes AA and AAA for the selected text size.</li>
          <li>Adjust either color and compare the result again.</li>
        </ol>

        <h2>Understanding WCAG contrast ratios</h2>
        <p>
          The Web Content Accessibility Guidelines (WCAG) define contrast requirements to help
          text remain distinguishable from its background. Contrast is expressed as a ratio, such
          as 4.5:1 or 7:1. A higher ratio means a greater difference in relative luminance between
          the two colors. The maximum possible ratio for standard sRGB colors is 21:1.
        </p>
        <p>
          A color combination can look attractive and still be difficult for some people to read.
          Checking contrast during design helps identify combinations that may be hard to perceive,
          particularly for users with low vision or color-vision differences.
        </p>

        <h2>WCAG AA and AAA text contrast requirements</h2>
        <ul>
          <li><b>AA normal text:</b> Minimum contrast ratio of 4.5:1.</li>
          <li><b>AA large text:</b> Minimum contrast ratio of 3:1.</li>
          <li><b>AAA normal text:</b> Minimum contrast ratio of 7:1.</li>
          <li><b>AAA large text:</b> Minimum contrast ratio of 4.5:1.</li>
        </ul>
        <p>
          Large-scale text generally means at least 18 point regular or 14 point bold. These
          thresholds apply to text contrast. Some user-interface components and meaningful
          graphical objects have separate non-text contrast requirements.
        </p>

        <h2>How the contrast ratio is calculated</h2>
        <p>
          The WCAG method first converts each sRGB channel to linear light and calculates relative
          luminance. The luminance of the lighter color is then compared with the darker color
          using the formula:
        </p>
        <p><b>Contrast ratio = (L1 + 0.05) / (L2 + 0.05)</b></p>
        <p>
          L1 is the relative luminance of the lighter color and L2 is the relative luminance of
          the darker color. The result is always expressed with the larger luminance first.
          This tool applies that calculation to the HEX foreground and background colors you enter.
        </p>

        <h2>Where to check color contrast in a website</h2>
        <ul>
          <li><b>Body text:</b> Check paragraph, article and navigation text against its surface.</li>
          <li><b>Buttons:</b> Check button labels against button fills, including important states.</li>
          <li><b>Forms:</b> Check input text, labels, helper text and error messages.</li>
          <li><b>Cards:</b> Check captions and secondary text against card backgrounds.</li>
          <li><b>Links:</b> Check link text and ensure links are not identified by color alone.</li>
          <li><b>Dark mode:</b> Recheck every foreground/background pair after switching themes.</li>
        </ul>

        <h2>Practical ways to improve a failing color pair</h2>
        <ol>
          <li>Choose a darker text color when the background is light.</li>
          <li>Choose a lighter text color when the background is dark.</li>
          <li>Increase the difference in luminance instead of relying only on a hue change.</li>
          <li>Do not use opacity that reduces the effective contrast of text.</li>
          <li>Test the final rendered design, including overlays, gradients and hover states.</li>
        </ol>

        <h2>What this color contrast checker does not test</h2>
        <p>
          A passing text contrast ratio does not make an entire page WCAG conformant. This tool
          does not audit keyboard navigation, semantic HTML, accessible names, focus visibility,
          screen-reader behavior, motion, layout reflow or every non-text contrast requirement.
          It checks a selected pair of solid HEX colors using the WCAG text contrast calculation.
        </p>

        <h2>Frequently asked questions</h2>
        {faqs.map(([question, answer]) => (
          <section className="faq" key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </section>
        ))}

        <h2>Related PicToSpec tools</h2>
        <ul>
          <li><a href="/image-color-picker">Pick HEX, RGB and HSL colors from an image</a></li>
          <li><a href="/image-color-palette-generator">Extract a palette from an image</a></li>
          <li><a href="/image-transparency-checker">Check PNG and WebP transparency</a></li>
          <li><a href="/image-converter">Convert common image formats</a></li>
          <li><a href="/image-compressor">Compress images for the web</a></li>
        </ul>
        <p className="note">
          Use this result as one accessibility check in your design process. Always evaluate the
          final rendered page and the full set of WCAG requirements relevant to your project.
        </p>
      </main>
    </>
  );
}

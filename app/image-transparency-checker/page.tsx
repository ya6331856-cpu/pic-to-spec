import type { Metadata } from "next";
import ImageTransparencyChecker from "@/components/ImageTransparencyChecker";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "Image Transparency Checker – Check PNG & WebP Alpha";
const description = "Check whether a PNG or WebP image has transparent or semi-transparent pixels. View alpha-channel percentages, preview the image on a checkerboard and copy a transparency report.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "image transparency checker",
    "check if PNG has transparent background",
    "PNG transparent background checker",
    "WebP transparency checker",
    "check image alpha channel online",
    "detect transparent pixels in image",
    "check semi transparent pixels",
    "is my PNG transparent",
    "image alpha channel viewer",
    "transparent image checker online",
    "check PNG opacity percentage",
    "find transparent background in logo",
    "check transparency before uploading image",
    "PNG alpha channel analyzer",
    "WebP alpha channel checker",
    "image opacity checker",
    "free online image transparency test"
  ],
  alternates: { canonical: "/image-transparency-checker" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/image-transparency-checker",
    title,
    description,
    siteName: "PicToSpec"
  },
  twitter: { card: "summary", title, description }
};

const faqs = [
  ["How can I check if a PNG has a transparent background?", "Choose the PNG file in this checker. It reads the decoded alpha channel and reports fully transparent, partially transparent and opaque pixel percentages."],
  ["Does this tool support WebP transparency?", "Yes. It accepts PNG and WebP files and checks the alpha values exposed by your browser's image decoder."],
  ["Why are JPG files not supported?", "JPEG does not store an alpha channel for transparent pixels. Use PNG or WebP if you need to check image transparency."],
  ["What is an alpha channel?", "An alpha channel stores opacity information. In common 8-bit image data, alpha values range from 0 (fully transparent) to 255 (fully opaque), with values between them representing partial transparency."],
  ["What is the difference between transparent and semi-transparent pixels?", "Fully transparent pixels have alpha 0. Semi-transparent pixels have alpha from 1 to 254. Opaque pixels have alpha 255."],
  ["Does a transparent background always mean every corner is transparent?", "No. An image may contain transparent areas only around an object, or it may contain partial transparency around anti-aliased edges. Check the preview and the reported pixel distribution."],
  ["Why does my logo look like it has a white background?", "Some image viewers display transparency as white. This checker previews the image over a checkerboard so transparent areas are easier to recognize."],
  ["Does the checker upload my image?", "No. The selected image is decoded and analyzed in your browser. It is not sent to a PicToSpec image-processing server."],
  ["Are the pixel percentages exact?", "They are estimates from a browser canvas preview. Large images are reduced to a maximum 2000-pixel longest side to limit memory use, so the counts describe sampled preview pixels."],
  ["Can I make a white background transparent with this tool?", "No. This tool only detects existing alpha transparency; it does not remove backgrounds or change image pixels."],
  ["Why does an image have semi-transparent edges?", "Anti-aliasing and soft shadows commonly use partial opacity to blend an object smoothly with different backgrounds. This is normal for many logos, icons and cut-out images."],
  ["What should I use after checking transparency?", "If you need to remove a background, try the PicToSpec Background Remover. If you need to inspect image dimensions or color information, use the related image utilities."]
];

export default function ImageTransparencyCheckerPage() {
  return (
    <>
      <ImageTransparencyChecker />
      <main className="seo-page">
        <ToolStructuredData
          path="/image-transparency-checker"
          name="Image Transparency Checker"
          description="Check PNG and WebP alpha-channel pixels, estimate transparent, semi-transparent and opaque pixel percentages, and preview the image over a checkerboard locally in the browser."
          applicationCategory="UtilitiesApplication"
          features={[
            "Inspect PNG and WebP alpha-channel data",
            "Estimate fully transparent, semi-transparent and opaque pixel shares",
            "Preview image over a checkerboard background",
            "Copy a transparency report",
            "Process the selected image locally in the browser"
          ]}
        />
        <p className="kicker">PNG & WEBP ALPHA CHANNEL CHECKER</p>
        <h2>Check Whether an Image Has a Transparent Background</h2>
        <p className="lead">
          This free image transparency checker helps you find out whether a PNG or WebP file
          contains transparent pixels. Select an image to inspect its alpha channel, estimate
          fully transparent, partially transparent and opaque pixel shares, and preview the
          result over a checkerboard background. The analysis runs locally in your browser.
        </p>
        <a className="seo-cta" href="#image-transparency-checker">Check image transparency</a>

        <h2>How to use the image transparency checker</h2>
        <ol>
          <li>Select a PNG or WebP image up to 25 MB.</li>
          <li>Wait while your browser decodes the image and reads its alpha-channel values.</li>
          <li>Review the transparency status and the percentages for transparent, semi-transparent and opaque pixels.</li>
          <li>Look at the checkerboard preview to identify transparent regions visually.</li>
          <li>Choose Copy transparency report if you want to save or share the analysis summary.</li>
        </ol>

        <h2>What is image transparency?</h2>
        <p>
          Transparency describes how much of an image pixel allows the background behind it to
          show through. A transparent pixel is invisible, an opaque pixel covers the background,
          and a semi-transparent pixel blends with whatever is behind it. This makes transparency
          useful for logos, icons, product cut-outs, overlays, stickers and graphics that need to
          work on different colored backgrounds.
        </p>

        <h2>Understanding the alpha channel</h2>
        <p>
          Many PNG and WebP images can store an alpha channel in addition to their color data.
          In common 8-bit channel data, alpha ranges from 0 to 255:
        </p>
        <ul>
          <li><b>Alpha 0:</b> Fully transparent; the pixel does not visibly cover the background.</li>
          <li><b>Alpha 1–254:</b> Partially transparent; the pixel blends with the background.</li>
          <li><b>Alpha 255:</b> Fully opaque; the pixel is displayed at full opacity.</li>
        </ul>
        <p>
          A file can support transparency and still contain no transparent pixels. For example,
          a PNG exported with an alpha-capable format may have every pixel fully opaque. This
          checker reports the actual decoded pixel opacity rather than relying only on the file
          extension.
        </p>

        <h2>Why a checkerboard preview is useful</h2>
        <p>
          Image viewers do not all display transparency in the same way. Some show transparent
          areas as white, black or a solid application background. A checkerboard is a familiar
          visual convention that makes transparent regions easier to distinguish from solid
          white or colored pixels. It can also help reveal soft, semi-transparent edges around
          a cut-out object.
        </p>

        <h2>Common uses for checking transparent images</h2>
        <ul>
          <li><b>Logo files:</b> Confirm that a logo can sit on different website or presentation backgrounds.</li>
          <li><b>Product images:</b> Check whether a cut-out product image has a transparent canvas or an unwanted solid backdrop.</li>
          <li><b>Icons and UI assets:</b> Inspect transparent padding and anti-aliased edges before adding an icon to an interface.</li>
          <li><b>Social graphics:</b> Check stickers, overlays and decorative PNG assets before combining them with other designs.</li>
          <li><b>Web development:</b> Verify whether an asset contains transparent pixels before choosing a background color in CSS.</li>
        </ul>

        <h2>PNG, WebP and JPEG transparency support</h2>
        <p>
          PNG supports alpha transparency and is widely used for logos, icons and interface
          graphics. WebP also supports transparency and can often provide smaller files for
          web delivery. Standard JPEG images do not contain an alpha channel, so they cannot
          store transparent pixels. This checker therefore accepts PNG and WebP only.
        </p>

        <h2>Transparency checker accuracy and limitations</h2>
        <ul>
          <li>The browser decodes the image and reads its alpha values through a canvas.</li>
          <li>Images are scaled so the longest side is no more than 2000 pixels to reduce memory use.</li>
          <li>Percentages describe the analyzed preview pixels and are estimates for the original full-resolution image.</li>
          <li>Animated WebP behavior depends on the browser decoder; the displayed analysis may represent a decoded frame rather than every animation frame.</li>
          <li>The tool detects existing transparency but does not remove a background, edit opacity or rewrite the source file.</li>
          <li>Color profiles and display settings can affect how the preview looks, but do not change the alpha values being counted.</li>
        </ul>

        <h2>What to do if your image has no transparency</h2>
        <p>
          If the checker reports that every sampled pixel is opaque, the image currently has no
          transparent pixels in the decoded preview. If you need a transparent cut-out, use a
          background-removal workflow and export the result as PNG or WebP. Simply renaming a
          JPG file to PNG does not create transparency.
        </p>

        <h2>Frequently asked questions</h2>
        {faqs.map(([question, answer]) => (
          <section className="faq" key={question}>
            <h3>{question}</h3>
            <p>{answer}</p>
          </section>
        ))}

        <h2>Related PicToSpec image tools</h2>
        <ul>
          <li><a href="/background-remover">Remove an image background</a></li>
          <li><a href="/image-color-picker">Pick HEX and RGB colors from an image</a></li>
          <li><a href="/image-color-palette-generator">Extract a color palette from an image</a></li>
          <li><a href="/image-converter">Convert PNG, WebP and JPG images</a></li>
          <li><a href="/image-compressor">Compress images for smaller file sizes</a></li>
          <li><a href="/exif-data-viewer-remover">View or remove image metadata</a></li>
        </ul>
        <p className="note">
          This checker reports alpha transparency only. It does not identify white backgrounds
          as removable, nor does it alter or export the original image.
        </p>
      </main>
    </>
  );
}

import type { Metadata } from "next";
import ImageDpiCalculator from "@/components/ImageDpiCalculator";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "Image DPI Calculator – Calculate Print Size from Pixels";
const description = "Calculate image print size in inches and centimetres from pixel dimensions and DPI. Find the pixels needed for a target print size with this free image resolution calculator.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "image DPI calculator",
    "DPI calculator",
    "photo DPI calculator",
    "image resolution calculator",
    "calculate print size from pixels",
    "pixels to inches calculator",
    "pixels to cm print size calculator",
    "300 DPI image size calculator",
    "how many pixels for 4x6 print",
    "how many pixels for 8x10 print",
    "calculate image print dimensions",
    "pixels needed for print size",
    "effective DPI calculator",
    "photo print resolution calculator",
    "image pixel dimensions to print size",
    "print size calculator for photos"
  ],
  alternates: { canonical: "/image-dpi-calculator" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/image-dpi-calculator",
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

const faqs = [
  {
    q: "What does an image DPI calculator do?",
    a: "It converts pixel dimensions and a selected dots-per-inch value into an estimated physical print size. It can also calculate how many pixels are needed for a chosen print size at that DPI."
  },
  {
    q: "How do I calculate print size from pixels?",
    a: "Divide the image width in pixels by the chosen DPI to get width in inches. Divide the image height in pixels by the same DPI to get height in inches. Multiply inches by 2.54 to convert to centimetres."
  },
  {
    q: "What is the difference between DPI and PPI?",
    a: "PPI means pixels per inch and describes image pixel density across a physical display or print dimension. DPI technically means printer dots per inch. People often use DPI informally when discussing image print resolution, but the two measurements are not identical."
  },
  {
    q: "Is 300 DPI always required for printing?",
    a: "No. 300 PPI is a common high-resolution print target, especially for viewing at close range, but suitable resolution depends on print size, viewing distance, printer, paper and the job requirements. Large posters can often use lower pixel density."
  },
  {
    q: "How many pixels do I need for an 8 × 10 inch photo at 300 DPI?",
    a: "At 300 pixels per inch, an 8 × 10 inch print needs 2400 × 3000 pixels. The calculator uses the print width and height you enter to work out the required dimensions."
  },
  {
    q: "Does changing DPI add more image detail?",
    a: "No. Changing a DPI value or metadata setting does not create new pixels or recover missing detail. The calculator only estimates the physical size represented by the existing pixel dimensions at the selected density."
  },
  {
    q: "Why does my image have different effective DPI when printed larger?",
    a: "The same number of pixels spread over a larger physical area means fewer pixels per inch. For example, doubling the print width while keeping pixel width unchanged halves the effective horizontal PPI."
  },
  {
    q: "Does this tool upload or inspect my photo?",
    a: "No image is selected or uploaded. The calculator only uses the numeric width, height, DPI and print-size values you enter. It does not inspect the photo file."
  },
  {
    q: "What is the difference between image dimensions and DPI?",
    a: "Pixel dimensions are the actual width and height of the digital image. DPI or PPI is a density used to relate those pixels to a physical print measurement. A 3000 × 2400 pixel image remains 3000 × 2400 pixels regardless of the DPI value entered here."
  },
  {
    q: "Can a low-resolution photo be made print-ready by setting it to 300 DPI?",
    a: "Not by changing the DPI number alone. A small image may still look soft or pixelated when enlarged. You need enough source pixels for the intended print size, and image quality also depends on focus, compression and other factors."
  },
  {
    q: "Should I use DPI or PPI for a digital image?",
    a: "For digital images, pixel dimensions are usually the most important specification. PPI relates pixels to physical size, while printer DPI describes the printer's ink or toner dots. Follow the exact terminology used by the print provider."
  },
  {
    q: "Does this calculator guarantee print quality?",
    a: "No. It provides a mathematical resolution estimate only. It cannot evaluate blur, noise, compression artefacts, colour accuracy, paper, printer settings or the viewing distance."
  }
];

export default function ImageDpiCalculatorPage() {
  return (
    <>
      <ImageDpiCalculator />
      <main className="seo-page">
        <ToolStructuredData
          path="/image-dpi-calculator"
          name="Image DPI and Print Size Calculator"
          description="Calculate print dimensions from image pixel width, pixel height and selected DPI, or estimate the pixels needed for a target print size."
          applicationCategory="UtilitiesApplication"
          features={[
            "Calculate print width and height in inches",
            "Convert estimated print dimensions to centimetres",
            "Estimate pixel dimensions needed for a target print size",
            "Calculate effective pixels per inch for an entered print size",
            "Run calculations locally from numeric inputs without uploading an image"
          ]}
        />
        <p className="kicker">FREE IMAGE RESOLUTION TOOL</p>
        <h2>Image DPI Calculator: Convert Pixels to Print Size</h2>
        <p className="lead">
          Use this free image DPI calculator to estimate how large a digital photo can be printed
          at a selected resolution. Enter the image width and height in pixels, choose a DPI or
          PPI target, and see the corresponding print dimensions in inches and centimetres. You
          can also enter a desired print size to estimate the pixel dimensions needed.
        </p>
        <a className="seo-cta" href="#dpi-calculator">Use the image DPI calculator</a>

        <h2>How to use the image DPI calculator</h2>
        <ol>
          <li>Enter the image's pixel width and pixel height. These values are available in most image properties or editing applications.</li>
          <li>Enter the resolution you want to evaluate, such as 300 DPI.</li>
          <li>Read the estimated print width and height in inches and centimetres.</li>
          <li>Enter a target print width and height to calculate the pixel dimensions needed at the selected resolution.</li>
          <li>Compare the current image's effective PPI with the target before sending the file to a print provider.</li>
        </ol>

        <h2>The formula: pixels, DPI and print size</h2>
        <p>
          Print size is calculated by dividing a pixel dimension by the selected pixels-per-inch
          value. The same calculation is applied independently to width and height.
        </p>
        <ul>
          <li><b>Print width in inches</b> = image width in pixels ÷ selected PPI.</li>
          <li><b>Print height in inches</b> = image height in pixels ÷ selected PPI.</li>
          <li><b>Centimetres</b> = inches × 2.54.</li>
          <li><b>Required pixels</b> = target print size in inches × selected PPI, rounded up to a whole pixel.</li>
          <li><b>Effective PPI</b> = image pixels ÷ actual print dimension in inches.</li>
        </ul>
        <p>
          For example, a 3000 × 2400 pixel image at 300 PPI corresponds to a print size of 10 × 8
          inches. The pixel dimensions do not change; the selected density determines the physical
          size represented by those pixels.
        </p>

        <h2>DPI vs PPI: what is the difference?</h2>
        <p>
          PPI means pixels per inch and describes the density of image pixels across a physical
          inch. DPI means dots per inch and technically describes the dots a printer places on
          paper. Printing devices can use multiple printer dots to reproduce one image pixel, so
          printer DPI and image PPI are not interchangeable measurements.
        </p>
        <p>
          Many photo websites and print forms use the word DPI when they actually mean image PPI.
          Check the provider's instructions. This calculator uses the entered value as pixels per
          inch for the print-size maths, even though the field is labelled DPI for familiar search
          terminology.
        </p>

        <h2>What resolution should you use for printing?</h2>
        <p>
          A target around 300 PPI is a common starting point for small photographs and prints
          viewed at close range. It is not a universal rule. Posters, banners and large displays
          are often viewed from farther away and may work well at lower pixel densities. The print
          shop's specification, viewing distance, paper and printer all matter.
        </p>
        <ul>
          <li><b>Close-viewed photo prints:</b> 300 PPI is a widely used target when enough source pixels are available.</li>
          <li><b>Everyday prints:</b> Lower densities may still look acceptable depending on print size and viewing distance.</li>
          <li><b>Large posters and banners:</b> Ask the print provider for its required pixel dimensions or minimum PPI.</li>
          <li><b>Web images:</b> Pixel width and height usually matter more than a DPI metadata value.</li>
        </ul>

        <h2>Example: pixels needed for common print sizes at 300 PPI</h2>
        <p>These are mathematical examples at 300 pixels per inch, not mandatory requirements for every printer or print service.</p>
        <table>
          <thead><tr><th>Print size</th><th>Required pixel dimensions</th></tr></thead>
          <tbody>
            <tr><td>4 × 6 inches</td><td>1200 × 1800 pixels</td></tr>
            <tr><td>5 × 7 inches</td><td>1500 × 2100 pixels</td></tr>
            <tr><td>8 × 10 inches</td><td>2400 × 3000 pixels</td></tr>
            <tr><td>10 × 12 inches</td><td>3000 × 3600 pixels</td></tr>
            <tr><td>12 × 18 inches</td><td>3600 × 5400 pixels</td></tr>
          </tbody>
        </table>

        <h2>Does changing DPI increase image quality?</h2>
        <p>
          Changing a DPI setting alone does not add pixels, sharpen a blurred photograph or
          recreate details removed by compression. It changes the relationship between existing
          pixels and a physical print size. To print larger at the same PPI, the source image needs
          more pixels in the first place.
        </p>
        <p>
          A high pixel count is not a guarantee of a sharp print. Focus, motion blur, sensor noise,
          compression, colour management, paper and printer settings also affect the final result.
          Always inspect a proof or sample print when quality is important.
        </p>

        <h2>Image DPI calculator vs image resizer</h2>
        <p>
          This calculator estimates the relationship between pixel dimensions, resolution and
          physical print size. It does not edit an image or change its dimensions. Use the
          <a href="/image-resizer"> PicToSpec image resizer</a> when you need to create a new file
          with a different pixel width or height. Use the
          <a href="/image-compressor"> image compressor</a> when you need to reduce file size in KB
          or MB.
        </p>

        <h2>Common DPI and print-size mistakes</h2>
        <ul>
          <li>Assuming that changing a metadata value to 300 DPI creates extra image detail.</li>
          <li>Confusing printer DPI with image PPI.</li>
          <li>Ignoring the print provider's exact dimensions, bleed and colour requirements.</li>
          <li>Upscaling a small source image and expecting it to become naturally sharp.</li>
          <li>Checking only pixel count while overlooking blur, compression and viewing distance.</li>
        </ul>

        <h2>Frequently asked questions</h2>
        {faqs.map((faq) => (
          <section className="faq" key={faq.q}>
            <h3>{faq.q}</h3>
            <p>{faq.a}</p>
          </section>
        ))}

        <h2>Related PicToSpec tools</h2>
        <ul>
          <li><a href="/image-resizer">Resize an image to custom pixel dimensions</a></li>
          <li><a href="/image-compressor">Compress an image to a target file size</a></li>
          <li><a href="/image-converter">Convert JPG, PNG and WebP images</a></li>
          <li><a href="/passport-photo-maker">Create a passport-style photo sheet</a></li>
        </ul>
        <p className="note">
          This calculator provides a resolution estimate, not a print-quality certification.
          Follow your print provider's file specifications and review the final image before
          ordering a large or important print.
        </p>
      </main>
    </>
  );
}

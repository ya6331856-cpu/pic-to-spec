import type { Metadata } from "next";
import ImageAspectRatioCalculator from "@/components/ImageAspectRatioCalculator";
import ToolStructuredData from "@/components/ToolStructuredData";

const title = "Image Aspect Ratio Calculator – Find & Calculate Ratios";
const description = "Calculate an image aspect ratio from pixel width and height, explore 16:9, 4:3, 1:1 and portrait presets, and find new dimensions without stretching.";

export const metadata: Metadata = {
  title,
  description,
  keywords: [
    "image aspect ratio calculator",
    "aspect ratio calculator",
    "photo aspect ratio calculator",
    "calculate aspect ratio from pixels",
    "image width height ratio calculator",
    "16:9 aspect ratio calculator",
    "4:3 aspect ratio calculator",
    "1:1 square image ratio",
    "9:16 vertical video ratio",
    "resize image without changing aspect ratio",
    "calculate image dimensions for aspect ratio",
    "aspect ratio from width and height",
    "photo dimensions ratio calculator",
    "video aspect ratio calculator",
    "pixel aspect ratio calculator",
    "maintain aspect ratio image dimensions"
  ],
  alternates: { canonical: "/image-aspect-ratio-calculator" },
  openGraph: {
    type: "website",
    url: "https://pictospec.com/image-aspect-ratio-calculator",
    title,
    description,
    siteName: "PicToSpec"
  },
  twitter: { card: "summary", title, description }
};

const faqs = [
  { q: "What is an image aspect ratio?", a: "An aspect ratio describes the proportional relationship between an image's width and height. It is commonly written as two numbers separated by a colon, such as 16:9 or 4:3." },
  { q: "How do I calculate an aspect ratio from pixels?", a: "Enter the image width and height in pixels. Divide both values by their greatest common divisor to get the simplest whole-number ratio. For example, 1920 × 1080 simplifies to 16:9." },
  { q: "What is the most common image aspect ratio?", a: "There is no single ratio for every use. 16:9 is common for widescreen video, 4:3 for some traditional displays and photos, 1:1 for square graphics, and 3:2 for many camera photos." },
  { q: "What aspect ratio is 1920 × 1080?", a: "1920 × 1080 has a 16:9 aspect ratio. Both dimensions can be divided by 120 to simplify the ratio." },
  { q: "What is a 9:16 aspect ratio used for?", a: "9:16 is a vertical or portrait format often used for phone-first video, Stories and short-form video. Check each platform's current upload recommendations before exporting." },
  { q: "How can I resize an image without changing its aspect ratio?", a: "Keep the original width-to-height proportion. Enter a new width and multiply it by the original height divided by the original width to calculate the matching height. This calculator performs that estimate." },
  { q: "Does changing aspect ratio crop an image?", a: "Changing the ratio alone does not crop or edit a file. To fit a different ratio, an editor may crop, add empty space, or stretch the image. Cropping removes edges; stretching can distort objects." },
  { q: "What is the difference between aspect ratio and resolution?", a: "Aspect ratio describes shape or proportion. Resolution describes the number of pixels, such as 1920 × 1080. Different resolutions can share the same 16:9 ratio." },
  { q: "Can two images have the same aspect ratio but different sizes?", a: "Yes. Images sized 1920 × 1080 and 1280 × 720 both have a 16:9 ratio, but they contain different numbers of pixels." },
  { q: "Does this calculator upload my photo?", a: "No. You enter numeric width and height values only. The calculator does not ask for an image file or send a photo to a server." },
  { q: "Why can the calculated height be one pixel different?", a: "Pixel dimensions must be whole numbers. When the proportional result is a fraction, the calculator rounds the height to the nearest whole pixel, which can create a very small ratio difference." },
  { q: "Which ratio should I use for printing?", a: "Use the dimensions requested by your photo lab or print provider. Common photo proportions include 3:2 and 4:3, but paper sizes such as A4 have different proportions. Avoid assuming every print service uses the same crop." }
];

export default function ImageAspectRatioCalculatorPage() {
  return (
    <>
      <ImageAspectRatioCalculator />
      <main className="seo-page">
        <ToolStructuredData
          path="/image-aspect-ratio-calculator"
          name="Image Aspect Ratio Calculator"
          description="Calculate simplified image ratios from pixel dimensions and estimate matching dimensions when resizing."
          applicationCategory="UtilitiesApplication"
          features={[
            "Calculate simplified ratios from width and height",
            "Explore common 16:9, 4:3, 1:1 and portrait presets",
            "Estimate matching height for a new image width",
            "Show decimal ratio, orientation and megapixels",
            "Calculate locally from numeric inputs without uploading images"
          ]}
        />
        <p className="kicker">FREE IMAGE DIMENSION TOOL</p>
        <h2>Image Aspect Ratio Calculator: Find the Right Image Proportion</h2>
        <p className="lead">
          Use this free image aspect ratio calculator to find the relationship between an image's
          width and height. Enter pixel dimensions to get a simplified ratio, or choose a common
          preset such as 16:9, 4:3, 1:1 or 9:16. You can also calculate a matching height for a new
          width so an image keeps its original proportions instead of appearing stretched.
        </p>
        <a className="seo-cta" href="#aspect-ratio-calculator">Calculate an image aspect ratio</a>

        <h2>How to use the aspect ratio calculator</h2>
        <ol>
          <li>Enter the image width and height in pixels.</li>
          <li>Read the simplified width-to-height ratio, such as 16:9 or 3:2.</li>
          <li>Choose a common preset if you want to compare a standard video, display or photo proportion.</li>
          <li>Enter a new width to calculate the matching height while keeping the same ratio.</li>
          <li>Use the result as a guide when preparing an image in an editor or the PicToSpec image resizer.</li>
        </ol>

        <h2>How the aspect ratio formula works</h2>
        <p>
          An aspect ratio is the image width divided by its height, expressed as a pair of values.
          To simplify a ratio, divide both dimensions by their greatest common divisor (GCD).
        </p>
        <ul>
          <li><b>Simplified width</b> = image width ÷ GCD(width, height).</li>
          <li><b>Simplified height</b> = image height ÷ GCD(width, height).</li>
          <li><b>Matching new height</b> = new width × original height ÷ original width.</li>
          <li><b>Decimal ratio</b> = width ÷ height.</li>
        </ul>
        <p>
          For example, 1920 × 1080 pixels simplifies to 16:9 because both values divide evenly by
          120. A 1280-pixel-wide version at the same ratio needs a height of 720 pixels.
        </p>

        <h2>Common image and video aspect ratios</h2>
        <table>
          <thead><tr><th>Ratio</th><th>Typical use</th><th>Example dimensions</th></tr></thead>
          <tbody>
            <tr><td>1:1</td><td>Square images and profile graphics</td><td>1080 × 1080</td></tr>
            <tr><td>4:3</td><td>Traditional displays and some photo formats</td><td>1600 × 1200</td></tr>
            <tr><td>3:2</td><td>Many camera photographs</td><td>1800 × 1200</td></tr>
            <tr><td>16:9</td><td>Widescreen video and displays</td><td>1920 × 1080</td></tr>
            <tr><td>9:16</td><td>Vertical phone video</td><td>1080 × 1920</td></tr>
            <tr><td>2:3</td><td>Portrait photos and artwork</td><td>1200 × 1800</td></tr>
            <tr><td>210:297</td><td>A-series paper proportion (A4)</td><td>2100 × 2970</td></tr>
          </tbody>
        </table>
        <p>
          These are common examples, not universal platform requirements. Social networks, video
          services, print shops and online forms can change their recommended dimensions. Check
          the destination's latest specifications before exporting.
        </p>

        <h2>Aspect ratio vs image resolution</h2>
        <p>
          Aspect ratio tells you the shape of an image; resolution tells you how many pixels it
          contains. A 1920 × 1080 image and a 1280 × 720 image both use 16:9, but the first has
          more pixels. A ratio does not tell you whether a photo is sharp, high quality or suitable
          for a particular print size.
        </p>

        <h2>How to resize without stretching or distortion</h2>
        <p>
          To preserve an image's shape, scale width and height by the same factor. If you change
          only one dimension, calculate the other from the original proportion. Stretching an image
          to unrelated dimensions can make faces, circles and other objects look unnaturally wide
          or tall. Cropping can fit a new shape but removes part of the original image.
        </p>
        <p>
          Use the <a href="/image-resizer">PicToSpec Image Resizer</a> to create a resized image
          file, or use the <a href="/image-cropper">Image Cropper</a> when you need to remove edges
          and fit a particular frame. The calculator itself only works with dimensions and does not
          modify an image.
        </p>

        <h2>Choosing the right ratio for websites, video and print</h2>
        <ul>
          <li><b>Website banners:</b> Follow the actual banner container dimensions and check the mobile crop.</li>
          <li><b>Widescreen video:</b> 16:9 is a common landscape format; platform-specific requirements can differ.</li>
          <li><b>Vertical content:</b> 9:16 is widely used for phone-first video, but safe areas and export settings still matter.</li>
          <li><b>Square graphics:</b> 1:1 is useful where a square thumbnail or post is requested.</li>
          <li><b>Photo printing:</b> Match the print lab's paper or crop ratio to avoid unexpected trimming.</li>
          <li><b>Online forms:</b> Follow the portal's required pixel dimensions and file-size limit, not just the ratio.</li>
        </ul>

        <h2>Aspect ratio calculator vs image resizer</h2>
        <p>
          This tool calculates proportions and matching dimensions. It does not create a new image
          file. When you need to resize the actual photo, open the
          <a href="/image-resizer"> image resizer</a>. To reduce its KB or MB size, use the
          <a href="/image-compressor"> image compressor</a>. To calculate physical print dimensions
          from pixels and DPI, try the <a href="/image-dpi-calculator">Image DPI Calculator</a>.
        </p>

        <h2>Common aspect ratio mistakes</h2>
        <ul>
          <li>Confusing aspect ratio with pixel resolution or file size.</li>
          <li>Stretching an image to fit a different ratio instead of cropping or adding space.</li>
          <li>Assuming a social platform always accepts the same dimensions.</li>
          <li>Ignoring the mobile crop when designing a wide website banner.</li>
          <li>Assuming a matching ratio guarantees sharpness or print quality.</li>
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
          <li><a href="/image-resizer">Resize an image to exact pixel dimensions</a></li>
          <li><a href="/image-cropper">Crop an image to a selected area</a></li>
          <li><a href="/image-dpi-calculator">Calculate image DPI and print size</a></li>
          <li><a href="/image-compressor">Reduce image file size in KB or MB</a></li>
        </ul>
        <p className="note">
          The result is a mathematical proportion estimate. Always check the destination's
          recommended pixel dimensions, crop rules and file format before uploading or printing.
        </p>
      </main>
    </>
  );
}

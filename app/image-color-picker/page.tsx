import type { Metadata } from "next";
import ImageUtilityTool from "@/components/ImageUtilityTool";
import ToolStructuredData from "@/components/ToolStructuredData";
import ImageToolGuide from "@/components/ImageToolGuide";

export const metadata: Metadata = {
  title: "Image Color Picker – Get HEX, RGB & HSL from a Photo",
  description:
    "Upload a JPG, PNG or WebP image and click a pixel to read its HEX, RGB and HSL color codes. Copy color values with this free browser-based image color picker.",
  alternates: { canonical: "/image-color-picker" },
  openGraph: {
    title: "Image Color Picker – HEX, RGB & HSL | PicToSpec",
    description:
      "Sample a pixel from a JPG, PNG or WebP image and copy its HEX, RGB or HSL color value.",
    type: "website",
    url: "https://pictospec.com/image-color-picker",
  },
  twitter: {
    card: "summary",
    title: "Image Color Picker | PicToSpec",
    description:
      "Pick a pixel from an image and get its HEX, RGB and HSL color codes.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/image-color-picker"
        name="Image Color Picker"
        description="Sample pixels from JPG, PNG and WebP images in the browser and read their HEX, RGB and HSL color values."
        applicationCategory="UtilitiesApplication"
        features={[
          "Upload JPG, PNG and WebP images",
          "Sample a pixel by clicking or tapping the image",
          "Read HEX color values",
          "Read RGB color values",
          "Read HSL color values",
          "Copy HEX and RGB values",
          "Process the image locally in the browser",
          "Support image files up to 25 MB",
        ]}
      />
      <ImageUtilityTool kind="color" />
      <main className="seo-page">
        <p className="kicker">IMAGE COLOR PICKER</p>
        <h2>Pick a color from an image</h2>
        <p className="lead">
          Upload a photo, screenshot, logo or design image, load it into the picker, then click or tap
          the pixel whose color you want to inspect. PicToSpec displays the sampled color as HEX, RGB and HSL.
        </p>
        <h2>How to use the image color picker</h2>
        <ol>
          <li>Choose a JPG, PNG or WebP image smaller than 25 MB.</li>
          <li>Press “Load image for color picking” to display the image on the sampling canvas.</li>
          <li>Click or tap the exact pixel you want to sample.</li>
          <li>Read the HEX, RGB and HSL values shown beside the color preview.</li>
          <li>Use Copy HEX or Copy RGB to copy a value for your design or code.</li>
        </ol>
        <h2>HEX, RGB and HSL color formats</h2>
        <ul>
          <li><strong>HEX:</strong> a six-digit hexadecimal color code such as #2F8A65, commonly used in CSS and design tools.</li>
          <li><strong>RGB:</strong> red, green and blue channel values from 0 to 255, for example rgb(47, 138, 101).</li>
          <li><strong>HSL:</strong> hue, saturation and lightness, useful when adjusting a color's tone or intensity.</li>
        </ul>
        <h2>Color sampling tips</h2>
        <ul>
          <li>Zoom in on the source image before choosing a pixel if you need a precise point.</li>
          <li>Photos contain lighting, shadows and compression, so nearby pixels may have different values.</li>
          <li>Transparent pixels are sampled from the image's stored RGB channels; this picker does not report alpha transparency.</li>
          <li>For a brand palette, sample several pixels and compare the results instead of relying on one point.</li>
        </ul>
        <h2>How pixel sampling works</h2>
        <p>The picker reads the red, green and blue channel values from the canvas pixel at the point you click or tap. It then displays the same sampled colour in three common formats: HEX, RGB and HSL. This is a single-point sample, not an average of a surrounding area or an automatic extraction of the whole image palette.</p>
        <p>For performance, the image is prepared on a canvas with its longest side limited to 1800 pixels. If the original image is larger, it is scaled down before sampling. This makes the picker easier to use on large photos, but the selected canvas point may not correspond to a one-to-one original source pixel. Use a smaller crop or source image when you need to inspect a tiny detail.</p>
        <h2>HEX, RGB and HSL: when to use each</h2>
        <ul>
          <li><strong>HEX:</strong> A compact web colour notation such as #2F8A65. It is convenient for CSS, design systems and brand colour notes.</li>
          <li><strong>RGB:</strong> Three integer channel values from 0 to 255. Use it when a design or graphics tool asks for red, green and blue values.</li>
          <li><strong>HSL:</strong> Hue, saturation and lightness. It can be easier to reason about when you want to adjust a colour's vividness or brightness while keeping its general hue.</li>
        </ul>
        <p>The HEX and RGB values are derived from the same sampled red, green and blue channels. HSL values are calculated from those channels and rounded for display, so small rounding differences are normal when converting the displayed values back and forth.</p>
        <h2>How to build a small colour palette from a photo</h2>
        <ol>
          <li>Load the image for picking and identify the main colour areas.</li>
          <li>Sample a few representative points, such as a background, a dominant object and an accent detail.</li>
          <li>Copy the HEX values into your design notes or CSS file.</li>
          <li>Compare nearby samples if the image contains shadows, gradients or compression artefacts.</li>
          <li>Check text and background contrast separately before using the colours in an interface.</li>
        </ol>
        <h2>Accuracy, transparency and colour limitations</h2>
        <p>A photograph rarely contains one perfectly uniform colour. Lighting, reflections, shadows, camera processing and image compression can make nearby pixels produce different values. The picker reports the colour represented by the canvas pixel; it does not identify an official brand colour or guarantee a match to a physical print.</p>
        <p>The current picker reports HEX, RGB and HSL only. It does not expose an alpha value, sample a colour profile such as CMYK, calculate contrast ratios, or average a selected region. Transparent pixels are sampled from the canvas pixel data as RGB values, so this tool does not tell you how transparent the source pixel is.</p>
        <h2>Common sampling problems</h2>
        <ul>
          <li><strong>The sample looks different from the source:</strong> Check that you clicked the intended point. Large images are scaled to fit the sampling canvas, and display colour can vary between screens.</li>
          <li><strong>Nearby points show different values:</strong> This is normal in photographs, gradients, anti-aliased edges and compressed images.</li>
          <li><strong>You need a precise colour from a tiny detail:</strong> Crop the source image around that detail first, then load the smaller crop into the picker.</li>
          <li><strong>You need transparency information:</strong> Use an image editor that exposes the alpha channel; this picker only displays RGB-based colour formats.</li>
        </ul>
        <h2>Frequently asked questions</h2>
        <div className="faq">
          <h3>Which image formats are supported?</h3>
          <p>The picker accepts JPG, PNG and WebP images up to 25 MB.</p>
        </div>
        <div className="faq">
          <h3>Can I use this color picker on a phone?</h3>
          <p>Yes. Upload an image and tap the pixel you want to sample. Accuracy depends on the screen and the selected point.</p>
        </div>
        <div className="faq">
          <h3>Does it show HEX, RGB and HSL?</h3>
          <p>Yes. It displays all three formats and provides copy buttons for HEX and RGB values.</p>
        </div>
        <div className="faq">
          <h3>Are my images uploaded to a server?</h3>
          <p>No. The image is loaded and sampled in your browser.</p>
        </div>
        <div className="faq">
          <h3>Does the picker sample the whole image or one point?</h3>
          <p>It samples one canvas pixel at the point you click or tap. It does not calculate an average colour or automatically generate a palette.</p>
        </div>
        <div className="faq">
          <h3>Does it read the original full-resolution pixel?</h3>
          <p>The sampling canvas limits the longest image side to 1800 pixels for performance. Larger images are scaled down before sampling, so the canvas point is not always a one-to-one source pixel.</p>
        </div>
        <div className="faq">
          <h3>Can I read transparency or alpha values?</h3>
          <p>No. The picker shows HEX, RGB and HSL colour values, but it does not display the pixel's alpha transparency.</p>
        </div>
        <h2>Related image tools</h2>
        <p><a href="/image-converter">Image converter</a> · <a href="/image-cropper">Image cropper</a> · <a href="/image-compressor">Image compressor</a> · <a href="/base64-image-converter">Base64 image converter</a></p>
      </main>
      <ImageToolGuide tool="image-color-picker" />
    </>
  );
}

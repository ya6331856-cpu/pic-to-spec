import type { Metadata } from "next";
import ImageToolGuide from "@/components/ImageToolGuide";
import ImageWorkspace from "@/components/ImageWorkspace";
export const metadata: Metadata = {
  title: "JPG to WebP Converter Online – Convert JPEG to WebP Free",
  description:
    "Convert JPG or JPEG images to WebP online in your browser. Keep the original dimensions, compare file size and check WebP compatibility before use.",
  alternates: { canonical: "/jpg-to-webp" },
  openGraph: {
    title: "JPG to WebP Converter Online | PicToSpec",
    description:
      "Convert JPEG photos to WebP in your browser without sending the selected image to a PicToSpec processing server.",
    type: "website",
    url: "https://pictospec.com/jpg-to-webp",
  },
  twitter: {
    card: "summary",
    title: "JPG to WebP Converter | PicToSpec",
    description:
      "Convert JPG to WebP online, keep the source dimensions and check the resulting file size.",
  },
};
export default function ConvertGuide() {
 const schema={"@context":"https://schema.org","@type":"WebPage","name":"JPG to WebP Converter Online"};
 return <><ImageWorkspace initialTool="convert" initialFormat="image/webp" compact pageTitle="Convert JPG to WebP online" pageDescription="Convert a JPG image to WebP in your browser. Choose an image and download the converted file without uploading it." /><main className="seo-page"><script type="application/ld+json" dangerouslySetInnerHTML={{__html:JSON.stringify(schema)}}/><p className="kicker">JPG AND JPEG FORMAT CONVERSION</p><h2>Convert JPG to WebP online in your browser</h2><p className="lead">Use this free JPG to WebP converter to create a WebP copy of a JPEG image. PicToSpec converts the selected image locally in your browser, without sending it to a PicToSpec image-processing server.</p><a className="seo-cta" href="#tools">Open image format converter →</a><h2>How to convert a JPG or JPEG image to WebP</h2><ol><li>Choose your JPG or JPEG image in the PicToSpec workspace.</li><li>Select <b>Convert format</b>.</li><li>Choose WebP as the output format.</li><li>Prepare the image, download the converted file and check that it opens correctly.</li></ol><h2>Does JPG to WebP conversion reduce image size?</h2><p>It can, but a smaller file is not guaranteed. The result depends on the source JPEG, image dimensions, visual detail and browser encoding. Compare both file size and visible quality before replacing an image on your website.</p><h2>WebP vs JPG: which format should you use?</h2><p>WebP is useful for many modern websites and browsers. JPG remains widely accepted by older upload portals, desktop applications and workflows that specifically require JPEG. Check the destination's accepted formats before converting. Converting a JPG cannot restore detail already lost during the original JPEG compression.</p><h2>Will the image dimensions change?</h2><p>This format-conversion workflow keeps the source pixel dimensions. To change width or height, use the <a href="/image-resizer">online image resizer</a>. To target a maximum file size, use the <a href="/compress-image-to-50kb">compress image to KB tool</a>.</p><ImageToolGuide tool="jpg-to-webp" /></main><footer><a className="brand" href="/"><span className="mark">P</span>PicToSpec</a><span>Files stay on your device.</span><a href="/privacy">Privacy</a></footer></>;
}

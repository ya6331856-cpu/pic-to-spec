"use client";

import type { ReactNode } from "react";

type GuideSection = { title: string; body?: ReactNode; bullets?: string[]; steps?: string[] };
const guides: Record<string, { title: string; intro: string; sections: GuideSection[]; faqs: [string,string][]; related: [string,string][] }> = {
  "background-remover": {
    title: "AI Background Remover: workflow, output and limitations",
    intro: "Remove the background from a JPG, PNG or WebP photo and create a transparent PNG. The AI model runs in your browser, so the first visit may need to download model files before processing can begin.",
    sections: [
      { title: "How to remove a photo background", steps: ["Choose one JPG, PNG or WebP image smaller than 25 MB.", "Wait for the background-removal engine to load. On first use, the browser downloads an AI model; later visits may reuse its cached files.", "Start background removal and keep the tab open while the model processes the image.", "Review the cutout, especially around hair, fingers, transparent objects and fine edges.", "Choose transparent, white, light grey or black as the output background, then download the PNG."] },
      { title: "What makes a good source image?", bullets: ["Use a clear subject with visible edges and enough contrast from the background.", "Avoid motion blur, heavy shadows or backgrounds that closely match the subject.", "For product photos, keep the complete object inside the frame and avoid cropping off important edges.", "High-resolution images can take longer and use more memory; device capability affects processing time."] },
      { title: "Transparent PNG versus a solid background", body: "A transparent PNG is useful for product listings, presentations, thumbnails and designs where you want to place the subject over another colour or image. Choose white, light grey or black when the destination requires a solid background or when you want to preview the cutout against a simple colour." },
      { title: "Accuracy, privacy and limitations", body: "AI background removal is an estimate, not a manual clipping path. Fine hair, glass, thin wires, shadows and objects with similar colours to the background can be difficult. Processing happens in the browser, but the model itself must be downloaded on first use (about 94–452 MB according to the tool notice). Performance depends on device memory, browser support and available processing power. Always inspect the downloaded PNG before publishing it." }
    ],
    faqs: [
      ["Does the tool upload my photo?", "The selected image is processed in your browser and is not sent to a PicToSpec image-processing server. The browser does download the AI model files needed to run the tool."],
      ["Why is the first use slower?", "The browser may need to download a large AI model before processing. It may be cached for later visits, depending on browser storage and cache settings."],
      ["Which formats can I upload?", "JPG, PNG and WebP images up to 25 MB are accepted. The result is exported as PNG."],
      ["Can I keep a transparent background?", "Yes. Choose the transparent output option to create a PNG with transparency."],
      ["Why are hair or object edges imperfect?", "AI segmentation can struggle with fine strands, transparent objects, shadows, motion blur and low contrast. A cleaner source photo can improve the result."],
      ["Does it work on every phone?", "It depends on browser support, available memory and device performance. Large images or limited-memory devices may process slowly or fail."]
    ],
    related: [["Image Compressor","/image-compressor"],["Image Cropper","/image-cropper"],["Image Converter","/image-converter"]]
  },
  "exif-data-viewer-remover": {
    title: "EXIF Data Viewer and Remover: photo metadata explained",
    intro: "Digital photos can contain metadata such as camera model, capture date and exposure settings. PicToSpec can inspect common EXIF fields in a JPEG and re-encode JPG, PNG or WebP images to remove metadata supported by the browser's image canvas.",
    sections: [
      { title: "How to inspect photo metadata", steps: ["Choose a JPG, PNG or WebP image up to 20 MB.", "Use the viewer to inspect common EXIF fields when the selected file is a JPEG.", "Remember that the viewer reads the first selected file; it does not provide a full forensic metadata report.", "If no readable EXIF block is found, the image may have no EXIF data or may use metadata this viewer does not parse."] },
      { title: "How to remove supported metadata", steps: ["Select the image you want to clean.", "Choose the metadata removal action to re-encode a fresh copy through the browser canvas.", "Download the new image and open its properties or inspect it with a trusted metadata reader.", "Keep the original until you have verified the output and confirmed that it still meets your needs."] },
      { title: "What photo metadata can reveal", bullets: ["Camera make and model can identify the device used to capture a photo.", "Capture date and time can reveal when an image was taken.", "Exposure details can include shutter speed, aperture and ISO.", "Some camera and phone workflows may store GPS coordinates, but this tool does not claim to display every GPS or metadata field."] },
      { title: "Important limitations", body: "The viewer reads common JPEG EXIF fields, not every metadata standard or every tag. Metadata removal works by drawing and exporting a new image through the browser canvas; it removes metadata supported by that process, but it is not a forensic guarantee that every possible metadata block has been erased. Re-encoding can also change image bytes and quality. JPEG transparency is not supported, and this tool uses a white canvas background when re-exporting JPEG. Verify sensitive files with an independent metadata reader before sharing." }
    ],
    faqs: [
      ["Does the viewer show all EXIF fields?", "No. It reads common EXIF fields from JPEG files. It is not a complete metadata or forensic inspection tool."],
      ["Can I view EXIF data in PNG or WebP?", "The current viewer reads JPEG EXIF tags. Metadata removal can re-encode JPG, PNG and WebP images."],
      ["Does removing metadata guarantee complete privacy?", "No. Browser canvas re-encoding removes metadata supported by that process, but it is not a forensic guarantee for every possible metadata block. Verify sensitive files independently."],
      ["Will image quality change after metadata removal?", "Re-encoding can change image bytes and may affect quality. Keep the original and inspect the downloaded copy."],
      ["Does the tool upload images?", "Image inspection and re-encoding run locally in your browser; the selected image is not sent to a PicToSpec image-processing server."],
      ["What are the processing limits?", "The upload limit is 20 MB and the processing safety limit is 40 megapixels."]
    ],
    related: [["Image Blur & Pixelate","/image-blur-pixelate-tool"],["Image Converter","/image-converter"],["Image Compressor","/image-compressor"]]
  },
  "jpg-to-webp": {
    title: "JPG to WebP Converter: compatibility, quality and file size",
    intro: "WebP is a modern raster image format that supports lossy and lossless compression. Converting a JPG to WebP can be useful for websites, but the result is not guaranteed to be smaller and the conversion cannot restore detail already lost in the JPG.",
    sections: [
      { title: "How to convert JPG to WebP", steps: ["Choose the JPG image in the converter workspace.", "Select WebP as the output format.", "Prepare the converted image and wait for the browser to finish.", "Download the WebP file and check that it opens correctly.", "Upload it only where the destination website, app or content system accepts WebP."] },
      { title: "When WebP is a good choice", bullets: ["Website images where modern browser support is expected.", "Photographs where a compact file can help page performance.", "Graphics that need transparency, when exported through a workflow that preserves it.", "Projects where the content system and image pipeline already support WebP."] },
      { title: "When to keep JPG", body: "Keep JPG when an older upload portal, desktop application, printer workflow or client specifically requires JPEG. JPG remains widely supported and can be more convenient for sharing with older systems." },
      { title: "File size and visual quality", body: "A format change does not guarantee a smaller file. The result depends on the original JPEG, image dimensions, visual detail and browser encoding. JPG is already lossy, so converting it to WebP cannot recover original detail. Compare both file size and visible quality at the size where the image will be used." },
      { title: "Related image tasks", bullets: ["Use the image compressor when you need to target a maximum file size in KB.", "Use the image resizer when you need exact pixel dimensions.", "Use the image cropper when you need to remove unwanted parts of a photo."] }
    ],
    faqs: [
      ["Will JPG to WebP always reduce file size?", "No. Some images become smaller, while others may stay similar or become larger. Compare the actual output."],
      ["Does WebP reduce image quality?", "It can, depending on the encoding path. Inspect the result, especially around text, edges and fine details."],
      ["Can I convert WebP back to JPG?", "Yes, use the main Image Converter and choose JPG output. JPG does not support transparency."],
      ["Will the image dimensions change?", "Format conversion keeps the source pixel dimensions in this workflow. Use the image resizer to change width or height."],
      ["Are my images uploaded?", "The conversion runs in your browser; the selected image is not sent to a PicToSpec image-processing server."],
      ["Can every website accept WebP?", "No. Many modern systems support it, but some older portals and applications require JPG or PNG. Check the destination's file requirements."]
    ],
    related: [["Image Converter","/image-converter"],["Image Compressor","/image-compressor"],["Image Resizer","/image-resizer"]]
  },

  "image-color-picker": {
    title: "Image Color Picker: HEX, RGB and HSL values explained",
    intro: "Sample a point in a JPG, PNG or WebP image and read its colour as HEX, RGB and HSL. This guide explains what each value means, how to sample more reliably and what the browser-based picker does not measure.",
    sections: [
      { title: "How to pick a colour from an image", steps: ["Choose a JPG, PNG or WebP image up to 25 MB.", "Wait for the image preview to load in the browser.", "Tap or click the exact point whose colour you want to inspect.", "Read the HEX, RGB and HSL values shown by the picker.", "Use the copy controls for the available colour values and paste them into your design or code."] },
      { title: "HEX, RGB and HSL: what is the difference?", bullets: ["HEX uses a six-digit hexadecimal code such as #3366CC. The pairs represent red, green and blue channel values.", "RGB describes the red, green and blue channels as decimal values from 0 to 255, for example rgb(51, 102, 204).", "HSL describes hue, saturation and lightness. Hue is an angle from 0 to 360 degrees; saturation and lightness are percentages.", "These are different ways to represent the same sampled colour. They do not describe the colour's meaning or accessibility contrast by themselves."] },
      { title: "Why the sampled colour may differ from what you expect", bullets: ["JPEG compression can change pixel values and create small colour variations around edges.", "Anti-aliasing blends foreground and background colours along text and curved edges.", "A photo contains natural gradients, shadows and reflections, so nearby pixels can have different values.", "The picker scales images so the longest side is at most 1800 pixels for performance. On larger source images, a sampled canvas point may not map one-to-one to an original full-resolution pixel.", "The tool does not report alpha transparency, generate an average colour or build a full colour palette."] },
      { title: "Tips for more reliable sampling", steps: ["Zoom in on the image before choosing a point when the target is small.", "Avoid sampling directly on text edges, outlines or boundaries where anti-aliasing blends colours.", "For a flat logo or interface element, sample from the centre of a solid area.", "Take several nearby samples in a photograph if the colour changes gradually.", "Use the copied value in the target design and check it on the actual display or background where it will appear."] },
      { title: "Colour picking is not an accessibility audit", body: "A HEX or RGB value alone does not tell you whether text is readable. Contrast depends on both foreground and background colours, text size and applicable accessibility criteria. Use a dedicated contrast checker when you need a WCAG contrast ratio; this tool only samples one pixel at a time." }
    ],
    faqs: [
      ["Which image formats can I use?", "The picker accepts JPG, PNG and WebP images up to 25 MB."],
      ["Does it show HEX, RGB and HSL?", "Yes. It displays HEX, RGB and HSL values for the sampled point. Copy controls are available for HEX and RGB."],
      ["Does it sample the original full-resolution pixel?", "Not always. The sampling canvas limits the longest image side to 1800 pixels for performance, so large images are scaled before sampling."],
      ["Can I pick a colour from a transparent pixel?", "The picker does not display the pixel's alpha transparency. It reports colour values without a separate alpha channel readout."],
      ["Can it create a palette from the whole image?", "No. It samples one point that you click or tap. It does not calculate dominant colours, averages or automatic palettes."],
      ["Why do two nearby points have different values?", "Photos contain gradients and lighting changes, while compressed images and anti-aliased edges can contain blended pixels. Small differences are normal."],
      ["Does it upload my image?", "The image is loaded and sampled in your browser; it is not sent to a PicToSpec image-processing server."],
      ["Can I use the HEX code in CSS?", "Yes. A six-digit HEX value can be used as a CSS colour, for example color: #3366CC;."]
    ],
    related: [["Base64 Image Converter","/base64-image-converter"],["Image Converter","/image-converter"],["Image Blur & Pixelate","/image-blur-pixelate-tool"]]
  },
  "base64-image-converter": {
    title: "Base64 Image Converter: encode and decode image data URLs",
    intro: "Convert a supported image file into a Base64 data URL, or decode a Base64 image data URL back into a downloadable image. Base64 is a text encoding for binary data, not a compression or encryption method.",
    sections: [
      { title: "How to convert an image to Base64", steps: ["Choose a PNG, JPG, WebP, GIF or BMP image.", "Let the browser read the selected file and encode its binary data as Base64 text.", "Copy or use the generated data URL where a text-based image reference is accepted.", "Keep the original file as well: the Base64 string is usually larger than the binary image."] },
      { title: "How to convert Base64 back to an image", steps: ["Copy the complete image data URL from a trusted source.", "Paste it into the decoder input, including the data URL prefix when provided.", "Run the decode action and check that the image preview or output is valid.", "Download the decoded image and verify its format and appearance before using it."] },
      { title: "What is an image data URL?", body: "A typical data URL looks like data:image/png;base64, followed by the encoded image data. The prefix identifies the media type and encoding, while the Base64 section contains the encoded bytes. A data URL can be embedded in places that accept inline image data, such as some HTML or CSS contexts." },
      { title: "Base64 size: why the text gets larger", bullets: ["Base64 represents every three input bytes using four text characters, so the encoded payload is typically about one third larger before any surrounding data URL text.", "It does not reduce the image's pixel dimensions or file size.", "Large Base64 strings can increase HTML, CSS, JSON payloads, memory use and page parsing work.", "For normal website images, a separate optimized image file is usually easier to cache and maintain."] },
      { title: "Security and privacy considerations", body: "Base64 is not encryption: anyone who obtains the string can decode the image. Avoid putting private photos or confidential image data into public pages, public repositories or untrusted services. A data URL is content, not a safe place to store secrets. The PicToSpec conversion runs locally in your browser; do not paste data URLs from sources you do not trust." },
      { title: "When should you use Base64 images?", bullets: ["Small icons or tiny assets that need to be embedded directly in a document or stylesheet.", "Self-contained HTML demos or email templates where inline images are supported.", "Testing APIs or debugging image payloads in development.", "Avoid using huge Base64 strings for photographs or large graphics when a normal image file is more efficient."] }
    ],
    faqs: [
      ["Does Base64 make an image smaller?", "No. Base64 is an encoding method, not compression. The text output is usually about 33% larger than the original binary data."],
      ["Is Base64 the same as encryption?", "No. Base64 does not protect or hide information. Anyone can decode it."],
      ["Which formats are supported?", "PNG, JPG/JPEG, WebP, GIF and BMP are supported for upload and decoding."],
      ["What does the data:image/png;base64 prefix mean?", "It identifies the content as a PNG image encoded with Base64. Other image types use a different MIME type in the prefix."],
      ["Can I use Base64 in HTML or CSS?", "Yes, in contexts that accept data URLs. For large images, a separate file is usually better for caching, maintenance and page performance."],
      ["Why is my decoded image not opening?", "The data URL may be incomplete, have an incorrect MIME prefix, contain invalid Base64 characters or represent a format the browser cannot decode."],
      ["Are my images uploaded?", "No. The browser reads and encodes the selected file locally; the selected image is not sent to a PicToSpec image-processing server."],
      ["Can I decode any random Base64 string?", "This tool is intended for supported image data URLs. Plain Base64 text without an image data URL may not contain an image or identify its format."]
    ],
    related: [["Image Color Picker","/image-color-picker"],["Image Converter","/image-converter"],["Image Compressor","/image-compressor"]]
  },

};

export default function ImageToolGuide({ tool }: { tool: keyof typeof guides }) {
  const guide = guides[tool];
  return <main className="seo-page">
    <p className="kicker">PICTOSPEC IMAGE TOOL GUIDE</p>
    <h2>{guide.title}</h2>
    <p className="lead">{guide.intro}</p>
    {guide.sections.map((section) => <section key={section.title}>
      <h2>{section.title}</h2>
      {section.body && <p>{section.body}</p>}
      {section.steps && <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol>}
      {section.bullets && <ul>{section.bullets.map((item) => <li key={item}>{item}</li>)}</ul>}
    </section>)}
    <h2>Frequently asked questions</h2>
    {guide.faqs.map(([question, answer]) => <section className="faq" key={question}><h3>{question}</h3><p>{answer}</p></section>)}
    <h2>Related PicToSpec tools</h2>
    <ul>{guide.related.map(([label, href]) => <li key={href}><a href={href}>{label}</a></li>)}</ul>
    <p className="note">Tool behaviour and limits can vary with browser and device capability. Keep your original image and verify the downloaded file before relying on it.</p>
  </main>;
}

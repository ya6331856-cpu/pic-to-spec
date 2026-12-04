import type { Metadata } from "next";
import ImageBatchTools from "@/components/ImageBatchTools";
import ToolStructuredData from "@/components/ToolStructuredData";

export const metadata: Metadata = {
  title: "Bulk Image Renamer Online – Batch Rename & Watermark",
  description:
    "Rename up to 30 JPG, PNG and WebP images with a filename prefix and sequential numbers. Add an optional text watermark, then download the processed copies in a ZIP.",
  alternates: { canonical: "/bulk-image-renamer-watermark" },
  openGraph: {
    title: "Bulk Image Renamer & Text Watermark Tool | PicToSpec",
    description:
      "Rename multiple JPG, PNG and WebP images with sequential numbering, optionally add adjustable text watermarks and export the processed copies as a ZIP.",
    type: "website",
    url: "https://pictospec.com/bulk-image-renamer-watermark",
  },
  twitter: {
    card: "summary",
    title: "Rename Multiple Images & Add Text Watermarks | PicToSpec",
    description:
      "Batch rename JPG, PNG and WebP files with numbered filenames and optional text watermarks. Download one ZIP archive.",
  },
};

export default function Page() {
  return (
    <>
      <ToolStructuredData
        path="/bulk-image-renamer-watermark"
        name="Bulk Image Renamer and Watermark Tool"
        description="Rename up to 30 JPG, PNG and WebP images in one ZIP archive and optionally add a text watermark to each image locally in the browser."
        applicationCategory="UtilitiesApplication"
        features={[
          "Batch process up to 30 images",
          "Accept JPG, PNG and WebP files",
          "Set a filename prefix and starting number",
          "Choose the number of digits in filenames",
          "Add optional text watermarks",
          "Adjust watermark opacity and position",
          "Download processed images in a ZIP archive",
          "Process files locally in the browser",
          "Support images up to 20 MB each",
        ]}
      />
      <ImageBatchTools mode="batch" />
      <main className="seo-page">
        <p className="kicker">BULK IMAGE RENAMER & WATERMARK</p>
        <h2>Rename multiple images online and add an optional text watermark</h2>
        <p className="lead">
          Use this bulk image renamer to give up to 30 JPG, PNG or WebP photos consistent filenames
          in one batch. Choose a filename prefix, starting number and digit format, then optionally
          add a text watermark to each image. Download the renamed and processed copies together
          in one ZIP file. Files are processed in your browser.
        </p>
        <h2>How to rename images in bulk</h2>
        <ol>
          <li>Select up to 30 JPG, PNG or WebP images. Each file must be smaller than 20 MB.</li>
          <li>Enter a filename prefix such as product-photo or campaign.</li>
          <li>Choose the starting number and how many digits each number should use.</li>
          <li>Leave the watermark field empty if you only want to rename files.</li>
          <li>Choose “Rename images & download ZIP” and extract the downloaded archive.</li>
        </ol>
        <h2>Rename image files with sequential numbers</h2>
        <p>
          A bulk image renamer is useful when camera filenames or product-photo names are difficult
          to organize. Choose a consistent prefix and a starting counter, then set how many digits
          the counter should use. For example, a prefix of <strong>product-photo</strong>, a
          starting number of 1 and three digits produces product-photo-001, product-photo-002 and
          product-photo-003. The order follows the files selected by the browser.
        </p>

        <h2>How the filename pattern works</h2>
        <p>
          The tool adds a sequential number to your chosen prefix. For example, a prefix of
          <strong> product-photo</strong>, a starting number of 1 and three digits creates names
          such as product-photo-001, product-photo-002 and product-photo-003. The original file
          extensions are retained according to the actual exported image format.
        </p>
        <h2>Add an optional text watermark</h2>
        <p>
          Enter a short brand name, copyright notice or other text to apply it to each processed
          image. Adjust opacity and choose a corner or center position. The watermark is rendered
          into the downloaded image pixels, so it is not an editable layer and cannot be removed
          as a separate object afterward.
        </p>
        <h2>Supported images and processing limits</h2>
        <ul>
          <li>Formats: JPG/JPEG, PNG and WebP.</li>
          <li>Batch size: up to 30 images per selection.</li>
          <li>File size: less than 20 MB per image.</li>
          <li>Image dimensions: up to 40 megapixels per image.</li>
          <li>Output: a ZIP archive containing the renamed, processed copies.</li>
        </ul>
        <h2>Prepare descriptive image filenames for a website</h2>
        <p>
          A clear filename such as <strong>blue-running-shoes-001.jpg</strong> is easier for people
          to recognize than a camera name such as <strong>DSC_0042.jpg</strong>. Use short,
          descriptive words that accurately identify the image, separate words with hyphens and
          avoid repeating keywords unnaturally. This tool changes filenames only; it does not write
          image alt text, captions, page titles or metadata, and a filename alone cannot guarantee
          higher search rankings.
        </p>

        <h2>Privacy and image quality</h2>
        <p>
          Images are processed locally in your browser; the tool does not upload them to PicToSpec.
          The original files are not modified. Canvas re-encoding can change file size or image
          encoding, and JPEG/WebP output may be recompressed. Keep a copy of your originals and
          inspect the ZIP before using the images elsewhere.
        </p>
        <h2>Frequently asked questions</h2>
        <div className="faq">
          <h3>Can I rename many images at once?</h3>
          <p>Yes. Select up to 30 supported images and download all renamed copies in one ZIP archive.</p>
        </div>
        <div className="faq">
          <h3>Do I have to add a watermark?</h3>
          <p>No. Leave the watermark text empty to rename and package the images without adding a watermark.</p>
        </div>
        <div className="faq">
          <h3>Can I choose where the watermark appears?</h3>
          <p>Yes. Choose a corner or the center, and adjust its opacity before processing.</p>
        </div>
        <div className="faq">
          <h3>Are the original images changed?</h3>
          <p>No. The tool creates processed copies in a ZIP file. Your selected original files remain unchanged.</p>
        </div>
        <div className="faq">
          <h3>In what order are images numbered?</h3>
          <p>The numbers follow the order in which the browser provides the selected files. Select the images in the order you want when your file picker supports ordering.</p>
        </div>
        <div className="faq">
          <h3>Can I use a transparent watermark image?</h3>
          <p>This tool adds text, not a separate logo image. It does not provide an image-logo watermark or an editable watermark layer.</p>
        </div>
        <div className="faq">
          <h3>Can I remove the watermark after downloading?</h3>
          <p>The watermark is baked into the exported pixels, not stored as a removable layer. Keep an unwatermarked original if you may need it later.</p>
        </div>
        <div className="faq">
          <h3>Does the ZIP contain the original images?</h3>
          <p>The ZIP contains the newly renamed and processed copies. Your selected source files are not modified or replaced.</p>
        </div>
        <div className="faq">
          <h3>How do I rename multiple photos with numbers?</h3>
          <p>Select up to 30 images, enter a filename prefix, choose the first number and set the number of digits. The tool creates sequential names and puts the processed copies into one ZIP archive.</p>
        </div>
        <div className="faq">
          <h3>Can I add a text watermark to several images at once?</h3>
          <p>Yes. Enter optional watermark text, choose its opacity and select a corner or center position. The same text watermark is drawn onto each image in the selected batch.</p>
        </div>
        <div className="faq">
          <h3>Can I add my logo as an image watermark or use find-and-replace?</h3>
          <p>No. This tool currently supports text watermarks and prefix-based sequential filenames. It does not upload a separate logo watermark and does not provide suffix or find-and-replace rules.</p>
        </div>
        <div className="faq">
          <h3>Does bulk renaming automatically add SEO alt text?</h3>
          <p>No. It creates new filenames only. Add useful alt text separately in your website or content management system, and make sure the filename accurately describes the image.</p>
        </div>
        <h2>Understand the filename settings</h2>
        <p>The prefix becomes the beginning of every output filename. The tool normalizes the prefix into a simple filename-safe form, then adds a hyphen and a sequential number. The starting number controls the first item; the digit setting adds leading zeroes so names sort neatly in file managers. For example, a prefix of <strong>catalog</strong>, a start number of 8 and three digits produces catalog-008, catalog-009 and catalog-010. The images are numbered in the order they are selected by the browser.</p>
        <p>Use a short prefix that identifies the project, product range or date. Avoid putting private customer information in filenames because filenames may be visible when you share or upload the ZIP.</p>
        <h2>Watermark placement and appearance</h2>
        <p>The watermark is drawn directly onto each exported image. You can choose a corner or the center and adjust opacity. A lighter watermark may preserve more of the image underneath, while a strong watermark is easier to see but can cover important details. Preview the first image and choose a position that does not hide faces, product labels, prices or other essential content.</p>
        <p>A watermark is not a security lock or proof of ownership. Because it becomes part of the pixels, it cannot be switched off as a separate layer in the exported file. A determined editor may still crop or alter it, so do not rely on a visible watermark as your only protection for valuable images.</p>
        <h2>What happens to image quality and transparency?</h2>
        <p>The tool redraws each selected image on a browser canvas and exports a new copy in its supported image format before placing it in the ZIP. Re-encoding can change file size or image appearance slightly, especially for JPEG and WebP. Keep the originals and inspect the exported copies before replacing files in a product catalog or publishing workflow. If transparency is important, check the exported PNG or WebP in the application where it will be used.</p>
        <h2>Common issues and practical fixes</h2>
        <ul>
          <li><strong>A file is rejected:</strong> Confirm that it is a valid JPG, PNG or WebP and is below 20MB.</li>
          <li><strong>The batch does not start:</strong> Select no more than 30 images and check that every image is within the 40-megapixel processing limit.</li>
          <li><strong>The watermark covers important content:</strong> Move it to another corner or reduce its opacity, then process the batch again.</li>
          <li><strong>The output looks different:</strong> Canvas re-encoding can affect compression and transparency. Compare the downloaded copy with the original before publishing.</li>
          <li><strong>The ZIP is not opening:</strong> Wait until processing finishes, then extract the downloaded ZIP with your device's file manager or archive utility.</li>
        </ul>
        <h2>Privacy and safe batch workflow</h2>
        <p>Image decoding, watermark drawing and ZIP creation happen in your browser; the selected images are not sent to a PicToSpec image-processing server. Processing a large batch can use significant device memory, particularly when the images have large pixel dimensions. For a smoother workflow on a phone, try a smaller group first, close unused tabs and keep the original files until you have checked the ZIP.</p>
        <h2>Related image tools</h2>
        <p><a href="/image-compressor">Image compressor</a> · <a href="/image-resizer">Image resizer</a> · <a href="/image-converter">Image converter</a> · <a href="/image-blur-pixelate-tool">Image blur and pixelate tool</a></p>
      </main>
    </>
  );
}

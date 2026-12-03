export type ExamRequirement = {
  item: string;
  requirement: string;
  notes?: string;
};

export type ExamPhotoGuide = {
  slug: string;
  shortName: string;
  title: string;
  cycle: string;
  noticeScope: string;
  updated: string;
  intro: string;
  importantNote: string;
  photo: ExamRequirement[];
  signature: ExamRequirement[];
  additional?: ExamRequirement[];
  workflow: string[];
  mistakes: string[];
  faqs: { question: string; answer: string }[];
  sources: { label: string; href: string }[];
};

export const examPhotoGuides: ExamPhotoGuide[] = [
  {
    slug: "gate-photo-signature-size",
    shortName: "GATE 2027",
    title: "GATE 2027 Photo and Signature Size Requirements",
    cycle: "GATE 2027",
    noticeScope: "Official GATE 2027 instructions published by the organising institute, IIT Madras.",
    updated: "December 4, 2026",
    intro: "Prepare the photograph and signature for the GATE 2027 application using the current IIT Madras instructions. This guide separates image dimensions, file-size limits, aspect ratio and visual rules so you can check each requirement before uploading.",
    importantNote: "These values are for GATE 2027. Do not reuse them for another GATE year or another examination without checking that cycle's official instructions.",
    photo: [
      { item: "File format", requirement: "JPEG / JPG", notes: "Use a recent colour photograph." },
      { item: "Pixel dimensions", requirement: "200 × 260 px minimum; 530 × 690 px maximum", notes: "Keep within both width and height limits." },
      { item: "File size", requirement: "5 KB to 600 KB", notes: "The file must not exceed the upper limit or fall below the stated minimum." },
      { item: "Aspect ratio", requirement: "Width ÷ height: 0.66 to 0.89", notes: "Use a portrait-oriented photo." },
      { item: "Photo appearance", requirement: "Plain white background; face covers about 60–70% of the frame", notes: "Face the camera directly and keep the face clearly visible." }
    ],
    signature: [
      { item: "File format", requirement: "JPEG / JPG", notes: "Use a clear image of your own handwritten signature." },
      { item: "Pixel dimensions", requirement: "250 × 80 px minimum; 580 × 180 px maximum", notes: "Keep the image in the horizontal orientation required by the notice." },
      { item: "File size", requirement: "3 KB to 300 KB", notes: "Check the final downloaded file, not just the original scan." },
      { item: "Aspect ratio", requirement: "Height-to-width ratio: 1:R, with R between 2.75 and 3.75", notes: "The signature should fill around 70–80% of the image area." },
      { item: "Ink and writing", requirement: "Black or dark blue ink", notes: "Digital signatures, all-capital writing, initials, another person's signature, red/other ink and unreadable marks are not acceptable under the instructions." }
    ],
    workflow: [
      "Read the GATE 2027 photograph and signature instructions from the official IIT Madras page before editing anything.",
      "Prepare a recent colour portrait photo with a plain white background. Check the face position and the stated portrait dimensions.",
      "Prepare your own handwritten signature in black or dark blue ink. Keep it horizontal and make sure it fills the required portion of the image.",
      "Use PicToSpec to resize the image to dimensions that fall within the official range. Use the image compressor only when the file is above the permitted size.",
      "Download both files, reopen them and verify the dimensions, file size, orientation and clarity.",
      "Upload them to the GATE portal and follow any live-photo or camera-capture instruction shown in the current application flow."
    ],
    mistakes: [
      "Using a square or landscape photograph when the required photo is portrait-oriented.",
      "Cropping the face too tightly or using a background that is not plain white.",
      "Stretching a signature to fit exact dimensions when that makes the writing look distorted.",
      "Using a typed, digital, all-capital or another person's signature.",
      "Checking only pixel dimensions and forgetting the file-size or aspect-ratio requirement."
    ],
    faqs: [
      { question: "Is 600 KB the maximum GATE 2027 photograph size?", answer: "Yes. The GATE 2027 photograph instructions state a file-size range of 5 KB to 600 KB. The other photo requirements, including the pixel and aspect-ratio range, must also be met." },
      { question: "What is the GATE 2027 signature size?", answer: "The official instructions specify 250 × 80 pixels at the lower end and 580 × 180 pixels at the upper end, with a 3 KB to 300 KB file-size range. Follow the stated aspect ratio and handwriting rules as well." },
      { question: "Can I use the same photo and signature rules for GATE 2028?", answer: "Do not assume so. Recheck the official instructions for the relevant GATE year because requirements can change." },
      { question: "Will resizing guarantee that the GATE portal accepts my file?", answer: "No. Resizing can help meet pixel limits, but it cannot verify identity, photo quality, background, signature authenticity or every portal-side rule. Check the original notice and the portal preview." }
    ],
    sources: [
      { label: "GATE 2027: Photograph and Signature Instructions (IIT Madras)", href: "https://gate2027.iitm.ac.in/photograph_and_signature" },
      { label: "GATE 2027: Application Guidelines (IIT Madras)", href: "https://gate2027.iitm.ac.in/guideline/" }
    ]
  },
  {
    slug: "ibps-photo-signature-size",
    shortName: "IBPS RRB XV",
    title: "IBPS RRB XV 2026 Photo, Signature and Document Sizes",
    cycle: "IBPS CRP-RRB XV 2026–27",
    noticeScope: "IBPS CRP-RRB XV online application and its linked scanning guidelines for the 2026 recruitment cycle.",
    updated: "December 4, 2026",
    intro: "The IBPS RRB XV application workflow asks candidates to prepare several separate image files. This reference covers the photograph, signature, left-thumb impression and handwritten declaration specified in the linked scanning guidelines.",
    importantNote: "These details are for the IBPS CRP-RRB XV 2026–27 application cycle. Other IBPS exams, such as PO, Clerk or a later RRB cycle, may use different instructions. Always open the relevant application notice and scanning-guidelines link.",
    photo: [
      { item: "File format", requirement: "JPG / JPEG", notes: "Recent passport-style colour photograph; light background, preferably white." },
      { item: "Preferred dimensions", requirement: "200 × 230 pixels", notes: "The guideline gives this as the preferred size." },
      { item: "File size", requirement: "20 KB to 50 KB", notes: "Also follow the live-photo capture step in the application." },
      { item: "Photo capture", requirement: "Live photograph is also required", notes: "A prepared image file does not replace any live camera capture requested by the portal." }
    ],
    signature: [
      { item: "File format", requirement: "JPG / JPEG", notes: "Sign on white paper using black ink." },
      { item: "Preferred dimensions", requirement: "140 × 60 pixels", notes: "The guideline describes this as preferred." },
      { item: "File size", requirement: "10 KB to 20 KB", notes: "Signature must be clear and legible." },
      { item: "Writing", requirement: "Handwritten signature, not all capital letters", notes: "Use the same signature consistently wherever the recruitment process asks for it." }
    ],
    additional: [
      { item: "Left-thumb impression", requirement: "JPG / JPEG; 240 × 240 pixels at 200 DPI preferred; 20 KB to 50 KB", notes: "Follow the current application instructions for how the impression must be taken." },
      { item: "Handwritten declaration", requirement: "JPG / JPEG; 800 × 400 pixels at 200 DPI preferred; 50 KB to 100 KB", notes: "Must be written by the candidate in English and not in all capital letters." }
    ],
    workflow: [
      "Open the IBPS CRP-RRB XV application portal and read the current scanning guidelines linked from that application.",
      "Prepare the recent passport-style colour photograph and complete any separate live-photo capture requested by the portal.",
      "Sign on white paper with black ink. Scan or photograph the signature clearly, then check the preferred dimensions and KB range.",
      "Prepare the left-thumb impression and handwritten declaration separately if the application asks for them. Do not combine them into one image.",
      "Use PicToSpec to resize or reduce the file size where appropriate. Preserve readability and avoid stretching handwriting.",
      "Open each downloaded file and confirm its file name, format, pixel dimensions and KB size before uploading it into the matching field."
    ],
    mistakes: [
      "Uploading the signature in the photograph field or mixing thumb impression and declaration files.",
      "Treating a preferred pixel size as a reason to ignore the stated file-size limit.",
      "Using a typed or all-capital handwritten declaration.",
      "Using an unclear signature or changing the signature between application and later recruitment documents.",
      "Assuming the same specifications apply to every IBPS recruitment examination."
    ],
    faqs: [
      { question: "What is the IBPS RRB XV photograph file-size range?", answer: "The linked CRP-RRB XV scanning guideline specifies 20 KB to 50 KB and gives 200 × 230 pixels as the preferred photo size. A live photo capture is also part of the application process." },
      { question: "What is the IBPS RRB XV signature size?", answer: "The guideline gives 140 × 60 pixels as the preferred dimensions and 10 KB to 20 KB as the file-size range. The signature should be clear and written in black ink on white paper." },
      { question: "Does IBPS also ask for a thumb impression and declaration?", answer: "The CRP-RRB XV scanning guideline includes a left-thumb impression and a handwritten declaration, with separate preferred dimensions and file-size ranges. Check the fields displayed in your application." },
      { question: "Can I apply these sizes to IBPS PO or Clerk?", answer: "Do not assume that. This page is specifically for CRP-RRB XV 2026–27. Use the scanning instructions attached to the exact IBPS recruitment and year you are applying for." }
    ],
    sources: [
      { label: "IBPS CRP-RRB XV 2026 application portal (open the scanning guidelines there)", href: "https://ibpsreg.ibps.in/rrbxvaug26/" }
    ]
  },
  {
    slug: "upsc-photo-signature-size",
    shortName: "UPSC ESE 2027",
    title: "UPSC ESE 2027 Photo and Signature Upload Requirements",
    cycle: "UPSC Engineering Services Examination 2027",
    noticeScope: "UPSC Examination Notice No. 02/2027-ENGG, published September 16, 2026.",
    updated: "December 4, 2026",
    intro: "The UPSC Engineering Services Examination 2027 notice sets a file-size range for the photograph and signature and describes a Common Application Form workflow that also includes live photo capture. This page summarises that specific notice.",
    importantNote: "This is the ESE 2027 notice, not a universal size guide for every UPSC examination. Other UPSC exams and future cycles can have different requirements. Read the exact examination notice before preparing your files.",
    photo: [
      { item: "File format", requirement: "JPG / JPEG", notes: "Follow the file-upload instructions in the ESE 2027 application notice." },
      { item: "File size", requirement: "At least 20 KB and no more than 300 KB", notes: "The notice also describes a live photo capture in the Common Application Form." },
      { item: "Live photo", requirement: "Live photo capture is part of the Common Application Form workflow", notes: "Do not assume that uploading a prepared photo replaces the live capture step." }
    ],
    signature: [
      { item: "File format", requirement: "JPG / JPEG", notes: "Prepare a clear, legible signature image." },
      { item: "File size", requirement: "At least 20 KB and no more than 300 KB", notes: "The notice asks candidates to sign three times, one below another, on white paper using black ink." },
      { item: "Writing", requirement: "Three signatures vertically on white paper, in black ink", notes: "Keep the marks clear and legible, as described in the ESE 2027 notice." }
    ],
    workflow: [
      "Download and read UPSC Examination Notice No. 02/2027-ENGG, especially the application instructions for the Common Application Form.",
      "Prepare the photograph in JPG/JPEG format within the 20 KB to 300 KB range, and be ready to complete the live photo capture step.",
      "Write your signature three times one below another on white paper using black ink, following the notice.",
      "Scan or photograph the signature clearly and keep the JPG/JPEG file between 20 KB and 300 KB.",
      "Use PicToSpec to adjust file dimensions or size only as needed. Do not alter the signature in a way that changes its appearance.",
      "Check both saved files and complete all additional steps shown by the official UPSC portal."
    ],
    mistakes: [
      "Applying the ESE 2027 size limits to a different UPSC examination without checking its notice.",
      "Forgetting the live-photo capture step in the Common Application Form.",
      "Submitting a signature that is not written three times vertically as instructed.",
      "Using ink or paper that makes the scanned signature difficult to read.",
      "Assuming a file inside the KB range automatically satisfies every identity and application requirement."
    ],
    faqs: [
      { question: "What is the UPSC ESE 2027 photo file-size limit?", answer: "The ESE 2027 notice states that the JPG photograph must be at least 20 KB and no more than 300 KB. The Common Application Form also includes live photo capture." },
      { question: "What is the UPSC ESE 2027 signature file-size limit?", answer: "The notice states 20 KB to 300 KB for the JPG signature image and instructs candidates to write the signature three times, one below another, on white paper using black ink." },
      { question: "Are these sizes valid for all UPSC forms?", answer: "No. This guide is based on the Engineering Services Examination 2027 notice. Check the exact notice for Civil Services, CAPF, CDS, NDA or any other UPSC examination." },
      { question: "Will PicToSpec make my UPSC application valid?", answer: "No. PicToSpec can help resize or compress an image, but only UPSC's portal and official instructions determine whether your application files are acceptable." }
    ],
    sources: [
      { label: "UPSC ESE 2027 Examination Notice (Notice No. 02/2027-ENGG)", href: "https://www.upsc.gov.in/uploads/2026/09/Notif-ESEP-2027-Engl-160926.pdf" },
      { label: "UPSC Examination page", href: "https://www.upsc.gov.in/about-us/divisions/examination/" }
    ]
  },
  {
    slug: "ssc-photo-signature-size",
    shortName: "SSC Steno LDEC 2026",
    title: "SSC Stenographer LDEC 2026 Photo and Signature Rules",
    cycle: "SSC Stenographer Grade ‘C’ Limited Departmental Competitive Examination 2026",
    noticeScope: "SSC official notice for the Stenographer Grade ‘C’ Limited Departmental Competitive Examination 2026. The notice lists online applications from November 17 to December 8, 2026, and includes the linked candidate upload instructions.",
    updated: "December 4, 2026",
    intro: "The cited SSC 2026 notice describes a live photograph capture and a separate scanned signature upload. It gives a specific file-size and physical-size requirement for the signature. This page keeps that notice-specific example separate from other SSC examinations.",
    importantNote: "SSC conducts different examinations and issues separate notices. The live-photo and signature instructions summarised here are tied to the Stenographer Grade ‘C’ Limited Departmental Competitive Examination 2026 notice and its candidate upload instructions. Always check the notice for your own SSC examination.",
    photo: [
      { item: "Photo submission method", requirement: "Capture a live photograph using the application camera flow", notes: "Use good lighting and a plain background; keep the camera at eye level and look straight at it." },
      { item: "Appearance", requirement: "Face fully visible inside the on-screen outline", notes: "The notice says not to wear a cap, mask, glasses/spectacles or earphones and not to photograph an existing printed photo." },
      { item: "Uploaded photo file size", requirement: "Follow the live camera flow shown by the specific SSC portal", notes: "The cited notice's instructions describe live capture; do not invent a separate prepared-photo size from the signature requirements." }
    ],
    signature: [
      { item: "File format", requirement: "JPG / JPEG", notes: "Upload a clear, horizontal signature image." },
      { item: "File size", requirement: "10 KB to 20 KB", notes: "Check the exported file size before upload." },
      { item: "Physical dimensions", requirement: "Approximately 6.0 cm wide × 2.0 cm high at 300 DPI", notes: "Keep the signature horizontal, clear and legible; blurred or miniature signatures can be rejected." }
    ],
    workflow: [
      "Open the official notice for the exact SSC examination and verify that the live-photo and signature instructions match your application.",
      "Use the SSC portal's live camera capture, with good lighting, a plain background and your face fully inside the outline.",
      "Prepare a clear horizontal signature image in JPG/JPEG format, following the notice's 6.0 cm × 2.0 cm at 300 DPI guidance.",
      "Keep the signature file between 10 KB and 20 KB. Use PicToSpec to adjust the file size or dimensions if needed, without making the writing blurry.",
      "Preview the signature at normal size and confirm it is readable before uploading.",
      "Follow any additional checks or declarations displayed in the SSC application portal."
    ],
    mistakes: [
      "Uploading a picture of a printed photograph instead of completing the live capture flow.",
      "Wearing glasses, a cap, mask or earphones during the cited live-photo capture process.",
      "Uploading a vertical, blurred or tiny signature image.",
      "Confusing the signature's 10–20 KB file-size limit with a photograph file-size limit.",
      "Assuming one SSC examination's notice applies to every SSC recruitment."
    ],
    faqs: [
      { question: "What is the SSC 2026 signature file-size limit in the cited notice?", answer: "The cited Stenographer Grade ‘C’ Limited Departmental Competitive Examination 2026 notice specifies a JPG/JPEG signature file between 10 KB and 20 KB." },
      { question: "What signature dimensions does the cited SSC notice specify?", answer: "It gives approximately 6.0 cm wide by 2.0 cm high at 300 DPI, with a clear horizontal signature." },
      { question: "Does the cited SSC notice require a live photograph?", answer: "Yes. It describes a live camera capture with good lighting, a plain background, an eye-level camera and a fully visible face. Follow the exact on-screen instructions." },
      { question: "Are these rules the same for every SSC exam?", answer: "No. This reference is tied to one SSC notice dated November 26, 2026. Check the notice for your exact SSC exam and recruitment cycle." }
    ],
    sources: [
      { label: "SSC Stenographer Grade ‘C’ LDEC 2026 official notice and candidate upload instructions", href: "https://ssc.gov.in/api/attachment/uploads/masterData/NoticeBoards/notice_dept_26112026.pdf" },
      { label: "Staff Selection Commission official website", href: "https://ssc.gov.in/" }
    ]
  }
];

export function getExamPhotoGuide(slug: string) {
  return examPhotoGuides.find((guide) => guide.slug === slug);
}

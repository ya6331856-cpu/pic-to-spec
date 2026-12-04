type Faq = { question: string; answer: string };

const faqs: Faq[] = [
  {
    question: "What does a Base64 encoder and decoder do?",
    answer: "It converts text into a Base64 string and converts a compatible Base64 string back into text. PicToSpec uses UTF-8 for the text-to-byte conversion, so it supports ordinary English, Hindi and other Unicode text.",
  },
  {
    question: "Is Base64 encryption or password protection?",
    answer: "No. Base64 is a reversible encoding, not encryption, hashing or access control. Anyone who has the encoded value can decode it. Never use Base64 to protect passwords, API keys, tokens or private messages.",
  },
  {
    question: "Can I encode Hindi, Arabic, accented letters or emoji?",
    answer: "Yes. The encoder first converts the text to UTF-8 bytes and then encodes those bytes as Base64. This supports Unicode text, including Hindi and emoji. The decoder expects the decoded bytes to be valid UTF-8.",
  },
  {
    question: "Does the tool encode an image, PDF or any other file?",
    answer: "No. This page accepts text in a text box. It does not upload files or convert arbitrary binary data. Use the separate Base64 Image Converter for supported image files.",
  },
  {
    question: "Can I paste an image data URL here?",
    answer: "This page expects a Base64 text value, not a complete data URL such as data:image/png;base64,... A data URL includes a media-type prefix and usually represents file bytes, which this text decoder is not designed to turn into an image.",
  },
  {
    question: "Does it support Base64URL?",
    answer: "The current decoder uses the browser's standard Base64 decoder. Base64URL is a related variant that substitutes a hyphen and underscore for the standard plus and slash characters. A Base64URL value may need to be converted to standard Base64 before it works here.",
  },
  {
    question: "Why does a Base64 value sometimes end with one or two equals signs?",
    answer: "The equals sign is padding used by the standard Base64 representation to complete the final four-character group. It is part of the representation and does not mean the value is encrypted.",
  },
  {
    question: "Why does the decoder report an error?",
    answer: "The input may contain characters outside the standard Base64 alphabet, be truncated, use a different Base64 variant, include a data-URL prefix, or decode to bytes that are not valid UTF-8 text. Check that you copied the complete text value and selected Decode from Base64.",
  },
  {
    question: "Why does decoded text look different from the original?",
    answer: "Check that the value was created from UTF-8 text and copied completely. This tool decodes bytes as UTF-8. Data created with a different text encoding or representing arbitrary binary data is not guaranteed to become readable text.",
  },
  {
    question: "Does encoding preserve spaces and line breaks?",
    answer: "Yes. In encode mode, the original text is converted as entered, including spaces and line breaks. Those characters are part of the text and are included in the Base64 output.",
  },
  {
    question: "Is there a maximum text length?",
    answer: "The current page does not set a published character or byte limit. Very large inputs can still use significant memory and make a phone or browser slow. For large files or binary data, use a file-oriented workflow instead.",
  },
  {
    question: "Is my text uploaded to PicToSpec?",
    answer: "The conversion uses browser APIs in the page and does not need to send the text to a PicToSpec conversion server. Still, avoid entering secrets on a shared device and remember that browser extensions or device software may have their own access.",
  },
];

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://pictospec.com/base64-encoder-decoder#webpage",
  url: "https://pictospec.com/base64-encoder-decoder",
  name: "Base64 Encoder and Decoder: UTF-8 Text Conversion",
  description:
    "A practical guide to encoding UTF-8 text as standard Base64 and decoding Base64 text, including Unicode support, padding, common errors, security and limitations.",
  inLanguage: "en",
  isPartOf: { "@id": "https://pictospec.com/#website" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://pictospec.com/" },
      {
        "@type": "ListItem",
        position: 2,
        name: "Base64 Encoder and Decoder",
        item: "https://pictospec.com/base64-encoder-decoder",
      },
    ],
  },
};

export default function Base64EncoderDecoderGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <section className="seo-page">
        <nav aria-label="Breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">›</span>{" "}
          <span aria-current="page">Base64 Encoder and Decoder</span>
        </nav>

        <p className="kicker">BASE64 TEXT CONVERSION GUIDE</p>
        <h2>Base64 Encoder and Decoder: Convert Text to Base64 and Back</h2>
        <p className="lead">
          Use the tool above to encode plain text as a standard Base64 string or decode a compatible
          Base64 value back into readable UTF-8 text. This guide explains what Base64 represents,
          how the PicToSpec converter handles Unicode, how to use both modes, and why Base64 should
          never be treated as encryption. The page is a text converter: it does not convert image,
          PDF or other files.
        </p>

        <section>
          <h2>1. What is Base64 encoding?</h2>
          <p>
            Base64 is a way to represent bytes using a limited set of printable characters. It
            groups the input bytes into sets of six bits and maps each six-bit value to one character
            from a 64-character alphabet. The standard alphabet contains A to Z, a to z, the digits
            0 to 9, plus and slash. An equals sign can appear at the end as padding when the final
            group does not contain enough input bytes.
          </p>
          <p>
            The purpose is representation, not protection. Some systems are designed to carry text
            more reliably than arbitrary binary bytes. Base64 lets bytes be represented using
            ordinary text characters so they can be placed in formats or fields that expect text.
            The receiving system must still know that the text represents Base64 and decode it
            before using the original bytes.
          </p>
          <p>
            Base64 is not a compression format. It does not make the original content smaller.
            Because each group of three input bytes is represented by four Base64 characters, the
            encoded representation is usually about one-third larger for sizeable inputs, with
            padding affecting the final group.
          </p>
          <p className="note">
            Example: the plain text <strong>Hello</strong> becomes <code>SGVsbG8=</code> in standard
            Base64. Decoding <code>SGVsbG8=</code> returns <strong>Hello</strong>.
          </p>
        </section>

        <section>
          <h2>2. What the PicToSpec Base64 tool does</h2>
          <p>
            This page has two modes in one text workspace. Encode converts the text you enter into
            standard Base64. Decode reads a standard Base64 value and converts the decoded bytes
            into UTF-8 text. After conversion, the result appears in a read-only result area and
            the Copy result button copies that output to the clipboard when browser permissions
            allow it.
          </p>
          <ul>
            <li><strong>Text input:</strong> paste or type text in the editor.</li>
            <li><strong>Encode:</strong> convert the entered text into standard Base64.</li>
            <li><strong>Decode:</strong> convert a compatible Base64 value back into UTF-8 text.</li>
            <li><strong>Result:</strong> review the converted text in the result area.</li>
            <li><strong>Copy:</strong> copy the result for use in another editor or application.</li>
          </ul>
          <p>
            The tool is intentionally focused on text. It does not provide a file picker, image
            preview, binary download, data-URL parser or separate Base64URL switch. Choose a
            file-specific converter when the source is a file rather than text.
          </p>
        </section>

        <section>
          <h2>3. How to encode text to Base64</h2>
          <ol>
            <li>Open the mode selector and choose <strong>Encode to Base64</strong>.</li>
            <li>Paste or type the original text in the input box. Spaces and line breaks are included as part of the text.</li>
            <li>Select <strong>Convert</strong>.</li>
            <li>Read the Base64 result shown below the controls.</li>
            <li>Select <strong>Copy result</strong> to copy the generated value.</li>
            <li>Paste it only into a field or system that specifically expects standard Base64 text.</li>
          </ol>
          <p>
            For a quick check, enter <code>Hello</code> and convert it. The standard Base64 result
            is <code>SGVsbG8=</code>. If you add a space or a line break to the original input, that
            whitespace is also encoded; it is not automatically removed in encode mode.
          </p>
          <p>
            Keep the original text separately when the conversion is part of a development or data
            workflow. Base64 is reversible, but keeping source and output side by side makes it
            easier to confirm that the correct value was copied.
          </p>
        </section>

        <section>
          <h2>4. How to decode Base64 back into text</h2>
          <ol>
            <li>Choose <strong>Decode from Base64</strong> in the mode selector.</li>
            <li>Paste the Base64 value into the input box. Copy the entire value, including any trailing padding characters.</li>
            <li>Select <strong>Convert</strong>.</li>
            <li>Review the decoded text in the result area.</li>
            <li>Use <strong>Copy result</strong> to copy the plain-text output.</li>
          </ol>
          <p>
            For a test, paste <code>SGVsbG8=</code> and select Decode from Base64. The result is
            <code> Hello</code> without the leading space; the space inside the example sentence is
            only punctuation spacing in this guide.
          </p>
          <p>
            The decoder expects standard Base64 that represents UTF-8 text. It first decodes the
            Base64 characters into bytes, then asks the browser to read those bytes as UTF-8. If
            the decoded bytes are not valid UTF-8, the browser decoder reports an error rather than
            promising a readable result.
          </p>
        </section>

        <section>
          <h2>5. How this converter handles UTF-8 and Unicode</h2>
          <p>
            A JavaScript text string is not the same thing as a sequence of file bytes. Before
            encoding, PicToSpec uses the browser's TextEncoder to turn the input string into UTF-8
            bytes. It then maps those bytes to a binary string and uses the browser's Base64
            encoder. This byte-based approach is what allows the tool to handle characters beyond
            the basic English alphabet.
          </p>
          <p>
            You can therefore encode text containing Hindi, Arabic, accented characters, symbols
            and emoji. A visible character can take more than one UTF-8 byte, so the length of the
            Base64 result is based on the encoded byte count, not simply the number of characters
            you see on the screen.
          </p>
          <p>
            During decoding, the browser's Base64 decoder produces bytes and the TextDecoder reads
            them as UTF-8. The current implementation uses strict UTF-8 decoding: invalid UTF-8
            byte sequences cause an error. It does not guess a legacy character encoding or try
            multiple text encodings automatically.
          </p>
        </section>

        <section>
          <h2>6. The Base64 size formula and padding</h2>
          <p>
            Standard Base64 represents each group of up to three input bytes as four output
            characters. A useful size estimate is <code>4 × ceil(n / 3)</code>, where n is the
            number of input bytes. The final group may use one or two equals signs as padding.
          </p>
          <ul>
            <li>Three input bytes fit into one four-character Base64 group without padding.</li>
            <li>Two remaining input bytes need one padding character in the standard padded form.</li>
            <li>One remaining input byte needs two padding characters in the standard padded form.</li>
          </ul>
          <p>
            Padding does not encrypt, hide or checksum the data. It indicates how the final Base64
            group should be interpreted. Do not remove padding just because it looks unnecessary:
            some receiving systems accept unpadded values and others expect the standard padded
            representation.
          </p>
          <p>
            The estimate is based on bytes. For English text, many ordinary characters use one
            UTF-8 byte. Many other Unicode characters use multiple bytes, so their encoded output
            can be longer than a character-count estimate suggests.
          </p>
        </section>

        <section>
          <h2>7. Standard Base64 versus Base64URL</h2>
          <p>
            Standard Base64 uses plus and slash as two characters in its alphabet. Base64URL is a
            related variant commonly used where URL-safe characters are preferred. It replaces
            those two characters with a hyphen and underscore. Some Base64URL formats also omit
            trailing padding.
          </p>
          <p>
            The PicToSpec text decoder calls the browser's standard Base64 decoder. It does not
            expose a separate Base64URL mode or automatically promise to normalize every URL-safe
            variant. If a value contains hyphens or underscores where standard Base64 expects plus
            or slash, use the format required by the receiving system or convert the value to
            standard Base64 before decoding.
          </p>
          <p>
            Do not confuse Base64URL with URL encoding. URL encoding represents characters in a
            URL-safe form, often using percent escapes. Base64URL is a variation of Base64. They
            solve different representation problems.
          </p>
        </section>

        <section>
          <h2>8. Common uses for Base64 text</h2>
          <ul>
            <li><strong>API and application fields:</strong> some interfaces accept a Base64 value for a text or byte field.</li>
            <li><strong>Debugging:</strong> developers can inspect a Base64 string and confirm whether it decodes to the expected text.</li>
            <li><strong>Data representation:</strong> a system may need to carry bytes through a text-oriented format.</li>
            <li><strong>Compatibility:</strong> legacy protocols or integrations may specify Base64 as part of their data contract.</li>
          </ul>
          <p>
            Always check the receiving system's documentation. A field labelled “Base64” may
            expect raw Base64, a complete data URL, Base64URL, or Base64-encoded binary data. Those
            values are not interchangeable. This page specifically handles text that becomes
            UTF-8 bytes and standard Base64 text.
          </p>
        </section>

        <section>
          <h2>9. Base64 is not encryption, hashing or compression</h2>
          <p>
            Encoding changes the representation of data; it does not make the data confidential.
            The output can be reversed by anyone who knows it is Base64. A Base64 string may look
            unfamiliar, but that appearance is not a security boundary.
          </p>
          <ul>
            <li><strong>Not encryption:</strong> there is no secret key and no access control.</li>
            <li><strong>Not hashing:</strong> Base64 is reversible and does not produce a one-way digest.</li>
            <li><strong>Not compression:</strong> Base64 normally increases the amount of text needed to represent the bytes.</li>
          </ul>
          <p>
            Never paste passwords, session cookies, private keys, API tokens or confidential
            customer information into a public page or share their Base64 output as though it were
            protected. Use a proper authenticated encryption design when confidentiality is
            required, and follow the security rules of the system that stores or transports the
            data.
          </p>
        </section>

        <section>
          <h2>10. Common errors and how to fix them</h2>
          <h3>Invalid Base64 characters</h3>
          <p>
            Standard Base64 uses letters, digits, plus, slash and optional padding. Check for
            smart punctuation, copied separators, unexpected symbols or a Base64URL value that
            uses hyphen and underscore.
          </p>
          <h3>The value is incomplete or has been truncated</h3>
          <p>
            Copy the full string from its source. A missing middle or ending section changes the
            bytes that can be decoded. Compare the copied value with the original source before
            trying again.
          </p>
          <h3>A data URL was pasted instead of a Base64 value</h3>
          <p>
            A data URL contains a prefix such as <code>data:text/plain;base64,</code> before the
            encoded content. The text decoder expects the Base64 value itself, not the complete
            data-URL header. Remove the prefix only when you know that the remaining content is
            standard Base64 text.
          </p>
          <h3>The Base64 decodes but the text decoder reports an error</h3>
          <p>
            The decoded bytes may represent a binary file or text encoded using something other
            than UTF-8. This tool uses strict UTF-8 decoding. It is not a binary viewer and does
            not automatically detect another character encoding.
          </p>
          <h3>The copied result is not accepted by another application</h3>
          <p>
            Check whether the destination expects standard Base64, Base64URL, a data URL, a
            particular prefix, line wrapping or a file's raw bytes. Follow the receiving system's
            specification instead of changing the value at random.
          </p>
        </section>

        <section>
          <h2>11. Privacy and browser-side processing</h2>
          <p>
            The encoder and decoder use browser features such as TextEncoder, TextDecoder,
            btoa and atob. The conversion itself happens in the browser and does not require a
            PicToSpec text-processing server or an account. The page does not need to upload the
            input to convert it.
          </p>
          <p>
            Browser-side processing is useful for keeping the conversion local, but it does not
            make a shared device safe. A browser extension, screen recorder, clipboard manager or
            someone with access to the device may still see information. Avoid entering secrets
            and clear the editor before leaving a shared device.
          </p>
        </section>

        <section>
          <h2>12. What this tool can and cannot do</h2>
          <h3>It can</h3>
          <ul>
            <li>Encode plain text as standard Base64.</li>
            <li>Convert the input string to UTF-8 bytes before encoding.</li>
            <li>Support Unicode text such as Hindi, accented characters and emoji.</li>
            <li>Decode standard Base64 bytes as UTF-8 text.</li>
            <li>Show conversion errors and copy the displayed result when clipboard access works.</li>
            <li>Run the conversion in the browser without a sign-in.</li>
          </ul>
          <h3>It does not currently</h3>
          <ul>
            <li>Encode or decode image, PDF, audio, video or other uploaded files.</li>
            <li>Interpret arbitrary binary bytes as a downloadable file.</li>
            <li>Decode every legacy text encoding or detect an unknown character set.</li>
            <li>Provide a separate Base64URL conversion mode.</li>
            <li>Parse a complete data URL into its media type and payload.</li>
            <li>Encrypt, hash, compress, validate or authenticate sensitive information.</li>
            <li>Set a published maximum input length or offer a file download action.</li>
          </ul>
          <p className="note">
            For image data, use the <a href="/base64-image-converter">Base64 Image Converter</a>.
            That is a different tool with file handling and image-specific behaviour.
          </p>
        </section>

        <section>
          <h2>13. Related PicToSpec tools</h2>
          <ul>
            <li><a href="/base64-image-converter">Base64 Image Converter</a> — encode supported image files as data URLs or decode supported image data URLs.</li>
            <li><a href="/url-encoder-decoder">URL Encoder and Decoder</a> — encode or decode text for URL components.</li>
            <li><a href="/json-formatter">JSON Formatter</a> — format and validate JSON syntax.</li>
            <li><a href="/text-compare">Text Compare</a> — inspect differences between two text inputs.</li>
          </ul>
          <p>
            Choose the tool based on the format required by the next application. Base64, URL
            encoding and JSON formatting are different operations and do not replace one another.
          </p>
        </section>

        <section>
          <h2>Frequently asked questions</h2>
          {faqs.map((faq) => (
            <details key={faq.question} className="faq">
              <summary>{faq.question}</summary>
              <p>{faq.answer}</p>
            </details>
          ))}
        </section>

        <p className="note">
          Accuracy note: this guide describes the current PicToSpec text implementation. It
          encodes strings as UTF-8 and decodes Base64 bytes as UTF-8. Check the exact format
          required by the receiving API, protocol or application before using the output.
        </p>
      </section>
    </>
  );
}

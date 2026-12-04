type Faq = { question: string; answer: string };

const faqs: Faq[] = [
  {
    question: "What is URL encoding?",
    answer: "URL encoding, more precisely percent-encoding, represents characters using percent signs followed by hexadecimal byte values. It helps represent spaces, non-ASCII text and reserved characters in URI parts. It is not encryption.",
  },
  {
    question: "When should I choose URL component mode?",
    answer: "Choose component mode for one value, such as a search term, query parameter value or path segment. It uses encodeURIComponent and encodes reserved delimiters such as ampersand, equals and slash so they remain part of that value.",
  },
  {
    question: "When should I choose Full URL mode?",
    answer: "Choose Full URL mode when encoding a complete URI and you need its structural delimiters—such as : / ? # & and =—to remain meaningful. It uses encodeURI. Do not use it for an individual query value that may contain reserved delimiters.",
  },
  {
    question: "What is the difference between encodeURI and encodeURIComponent?",
    answer: "encodeURI preserves characters used to structure a complete URI, including reserved delimiters. encodeURIComponent encodes those delimiters because it is intended for one component or value. Selecting the wrong mode can change how a server interprets the URL.",
  },
  {
    question: "Why does a space become %20 instead of a plus sign?",
    answer: "The browser functions used here apply URI percent-encoding and represent a space as %20. Some form-encoded query formats use + for a space, but that is a different convention.",
  },
  {
    question: "Why does decoding plus sign not create a space?",
    answer: "decodeURIComponent treats a literal plus sign as a plus sign. In application/x-www-form-urlencoded data, plus is often interpreted as a space by form parsers. This tool does not automatically apply that form-specific replacement.",
  },
  {
    question: "Why does Full URL decoding leave some percent codes in place?",
    answer: "decodeURI deliberately preserves percent-encoded characters that are reserved for URI structure, such as an encoded slash, question mark or ampersand. Use component mode when you need to decode a single value and restore those characters.",
  },
  {
    question: "Why did my URL become double-encoded?",
    answer: "Encoding a value that already contains percent escapes can encode the percent sign again. For example, %20 may become %2520. Decode once when appropriate, or avoid encoding the same value repeatedly.",
  },
  {
    question: "Why does the decoder show a URI malformed error?",
    answer: "The input may contain an incomplete escape such as a percent sign without two hexadecimal digits, invalid hexadecimal characters, or percent-encoded bytes that do not form valid UTF-8. Copy the complete value and check the encoded source.",
  },
  {
    question: "Does this tool check whether a website exists or is safe?",
    answer: "No. It only transforms text using browser URI functions. It does not open the URL, send a network request, check DNS, validate certificates, follow redirects or scan for malicious content.",
  },
  {
    question: "Can I encode Hindi, emoji and other Unicode text?",
    answer: "Yes. The browser URI functions percent-encode Unicode text using UTF-8 bytes. The encoded output may contain several percent escapes for one visible character.",
  },
  {
    question: "Does URL encoding hide passwords or private information?",
    answer: "No. Percent-encoding is reversible and does not provide confidentiality. Do not put passwords, access tokens or private information into a URL just because the characters look encoded. Use HTTPS and appropriate authentication and secret-handling practices.",
  },
  {
    question: "Is there a maximum input length?",
    answer: "The current page does not publish a fixed character limit. Very long text can still use memory and slow down a mobile browser. The practical limit depends on the device and browser.",
  },
];

export default function UrlEncoderDecoderGuide() {
  return (
    <section className="seo-page tool-content" aria-label="URL encoder and decoder guide">
      <nav aria-label="Breadcrumb">
        <a href="/">Home</a> <span aria-hidden="true">›</span>{" "}
        <span aria-current="page">URL Encoder and Decoder</span>
      </nav>

      <p className="kicker">URL ENCODING AND DECODING GUIDE</p>
      <h2>URL Encoder and Decoder: Encode URL Components and Decode Percent-Encoding</h2>
      <p className="lead">
        Use the tool above to encode or decode text with the browser's URI functions. Choose
        URL component mode for a single value, such as a search term, or Full URL mode when
        you need to preserve the structure of a complete URI. This guide explains the difference,
        shows practical examples and covers common errors such as double encoding, reserved
        characters and plus signs.
      </p>

      <section>
        <h2>1. What is URL encoding?</h2>
        <p>
          URLs and URIs use certain characters to separate their parts. A question mark can
          introduce a query string, an ampersand can separate query parameters, an equals sign
          can separate a parameter name from its value, and a slash can separate path segments.
          Those characters are useful as structure, but they can cause ambiguity when the same
          character is part of a value.
        </p>
        <p>
          Percent-encoding represents a byte using a percent sign followed by two hexadecimal
          digits. For example, a space is commonly represented as <code>%20</code>. Characters
          that are not safe or appropriate in a particular URI position can be represented by
          their UTF-8 bytes in this form.
        </p>
        <p>
          URL encoding is a representation rule. It does not encrypt data, shorten a URL or
          confirm that the destination exists. A person or application can reverse valid
          percent-encoding with a compatible decoder.
        </p>
        <p className="note">
          Example: component-encoding <code>hello world</code> produces
          <code>hello%20world</code>. Decoding that value returns <code>hello world</code>.
        </p>
      </section>

      <section>
        <h2>2. The two modes in this PicToSpec tool</h2>
        <p>
          The mode selector has two choices: URL component and Full URL. Both encode and decode
          modes use standard browser JavaScript URI functions. The choice matters because a
          complete URL and one value inside a URL have different character rules.
        </p>
        <h3>URL component mode</h3>
        <p>
          Component mode uses <code>encodeURIComponent</code> when encoding and
          <code>decodeURIComponent</code> when decoding. It is intended for one piece of a URI,
          such as a query parameter value, a path segment or a search term. It encodes reserved
          delimiters such as <code>&amp;</code>, <code>=</code>, <code>?</code> and <code>/</code>
          when they are part of the value, rather than allowing them to act as URL structure.
        </p>
        <h3>Full URL mode</h3>
        <p>
          Full URL mode uses <code>encodeURI</code> and <code>decodeURI</code>. These functions
          preserve the characters commonly used to structure a complete URI, including its
          scheme, slashes, query delimiter and query separators. This is useful when a complete
          URI needs encoding without turning its separators into data.
        </p>
        <p>
          The two modes are not interchangeable. Encoding an entire query value with Full URL
          mode can leave ampersands and equals signs unescaped, allowing them to be interpreted
          as extra parameters. Encoding an entire URL with component mode encodes its structural
          punctuation and no longer leaves it in its ordinary URL shape.
        </p>
      </section>

      <section>
        <h2>3. How to encode one URL component</h2>
        <ol>
          <li>Choose <strong>Encode</strong> in the first selector.</li>
          <li>Choose <strong>URL component</strong> in the second selector.</li>
          <li>Paste the individual text value—not the whole URL—into the input area.</li>
          <li>Select <strong>Run conversion</strong>.</li>
          <li>Review and copy the encoded output. Add it to the correct value position in your URL or application.</li>
        </ol>
        <p>
          Example input: <code>summer shoes &amp; bags</code>. Component encoding produces
          <code>summer%20shoes%20%26%20bags</code>. The ampersand becomes <code>%26</code>
          because it is part of the value, not a separator between two query parameters.
        </p>
        <p>
          Another example is a search query containing punctuation. If the literal value is
          <code>cats?dogs=both</code>, component mode encodes the question mark and equals sign
          so they remain part of that one value.
        </p>
      </section>

      <section>
        <h2>4. How to encode a complete URL</h2>
        <ol>
          <li>Choose <strong>Encode</strong>.</li>
          <li>Choose <strong>Full URL</strong>.</li>
          <li>Paste the complete URI text into the editor.</li>
          <li>Select <strong>Run conversion</strong>.</li>
          <li>Check that the scheme, host, path and query separators are still in the positions you expect.</li>
        </ol>
        <p>
          Example input:
          <code>https://example.com/search?q=hello world&amp;lang=en</code>
          becomes
          <code>https://example.com/search?q=hello%20world&amp;lang=en</code>.
          The space is encoded, while the URL's <code>://</code>, slash, question mark, equals
          and ampersand separators remain intact.
        </p>
        <p>
          Full URL mode does not parse or validate the address. It applies the URI encoding
          function to the text you provide. Check that the source is a complete and correctly
          structured URL before using it.
        </p>
      </section>

      <section>
        <h2>5. How to decode percent-encoded text</h2>
        <ol>
          <li>Choose <strong>Decode</strong>.</li>
          <li>Select URL component for one encoded value, or Full URL for a complete encoded URI.</li>
          <li>Paste the percent-encoded text. The decoder trims whitespace at the beginning and end of the input.</li>
          <li>Select <strong>Run conversion</strong>.</li>
          <li>Read the decoded result and check that reserved characters have been restored as expected.</li>
        </ol>
        <p>
          Component mode decodes encoded reserved characters within the value. Full URL mode
          intentionally leaves percent-encoded forms of reserved URI delimiters in place so
          decoding does not accidentally change URL structure. For example, a full-URL decode
          may leave <code>%2F</code> as <code>%2F</code>, while component decoding turns it into
          a slash.
        </p>
        <p>
          The decode operation expects well-formed percent escapes and valid UTF-8 sequences.
          Incomplete escapes or invalid encoded bytes can cause the browser function to report an
          error rather than return guessed text.
        </p>
      </section>

      <section>
        <h2>6. Reserved characters and why the correct mode matters</h2>
        <p>
          Reserved characters have a structural meaning in URI syntax. Examples include colon,
          slash, question mark, number sign, ampersand and equals. Whether one of these characters
          should remain visible or be percent-encoded depends on where it appears.
        </p>
        <ul>
          <li><strong>Inside a query value:</strong> encode a literal ampersand or equals sign so it is not read as a parameter boundary.</li>
          <li><strong>Between query parameters:</strong> keep the ampersand as the separator in the complete URL.</li>
          <li><strong>Inside one path segment:</strong> encode a slash if it is data within that segment rather than a segment boundary.</li>
          <li><strong>In the URI structure:</strong> preserve separators when handling a complete URI with Full URL mode.</li>
        </ul>
        <p>
          Think about the destination position before choosing a mode. A value that contains URL
          punctuation is not automatically a complete URL. Component mode is usually the safer
          choice when preparing a single user-supplied value for insertion into a known URL
          template.
        </p>
      </section>

      <section>
        <h2>7. Space, plus sign and form-encoded data</h2>
        <p>
          The browser functions used here represent a space as <code>%20</code>. Some web forms
          and query-string conventions use a plus sign to represent a space, especially in
          <code>application/x-www-form-urlencoded</code> data. Those are related but distinct
          conventions.
        </p>
        <p>
          The JavaScript <code>decodeURIComponent</code> function does not treat every plus sign
          as a space. A literal <code>+</code> stays a plus sign. When working with form-encoded
          content, use a decoder designed for that format or apply its documented plus-to-space
          handling before percent-decoding. Do not replace plus signs blindly in every URL because
          a plus sign can also be an actual value.
        </p>
        <p>
          If an API expects <code>+</code> for spaces, check its documentation. This tool's
          standard URI functions produce <code>%20</code> for a space.
        </p>
      </section>

      <section>
        <h2>8. Unicode, Hindi text and emoji</h2>
        <p>
          The browser URI functions encode non-ASCII text using UTF-8 bytes. A visible Hindi
          character, accented letter or emoji can require more than one byte, and therefore more
          than one percent escape in the result. That is expected and does not mean the character
          was split incorrectly.
        </p>
        <p>
          When decoding, the percent-encoded byte sequence must represent valid UTF-8. A string
          produced by a different or legacy character encoding may not decode correctly with
          these browser functions. Use the character encoding required by the source and
          destination systems.
        </p>
      </section>

      <section>
        <h2>9. Double encoding and already encoded URLs</h2>
        <p>
          A common mistake is encoding a value more than once. A percent sign that already
          introduces an escape can itself be encoded as <code>%25</code>. For example,
          <code>%20</code> can become <code>%2520</code> after another component-encoding pass.
        </p>
        <p>
          This is called double encoding. It can cause a destination to receive the literal
          characters <code>%20</code> rather than a space, or to interpret the value differently
          after multiple decoding layers.
        </p>
        <ul>
          <li>Know whether the input is plain text or already percent-encoded.</li>
          <li>Encode each value once at the boundary where it is inserted into a URL.</li>
          <li>Do not encode the whole URL again after its individual components have been prepared.</li>
          <li>When debugging, compare the value at each application layer to see where an extra pass occurred.</li>
        </ul>
      </section>

      <section>
        <h2>10. Common errors and troubleshooting</h2>
        <h3>URI malformed or invalid percent escape</h3>
        <p>
          A percent escape must be followed by two hexadecimal digits. A trailing percent sign,
          incomplete code such as <code>%2</code>, or non-hex characters can make decoding fail.
          Copy the complete encoded value and check the escape sequence.
        </p>
        <h3>Decoded text contains strange symbols or does not decode</h3>
        <p>
          The percent escapes may represent bytes from a character encoding other than UTF-8,
          or the input may have been damaged during copying. Confirm the source encoding and
          avoid manually editing the hexadecimal digits.
        </p>
        <h3>Query parameters are being split unexpectedly</h3>
        <p>
          This can happen when a value containing <code>&amp;</code> or <code>=</code> is encoded
          with Full URL mode. Switch to URL component mode for that individual value before
          inserting it into the query string.
        </p>
        <h3>A plus sign becomes a space in another system</h3>
        <p>
          Some form parsers interpret plus as a space. The receiving system's query parser may
          use form-encoding rules rather than plain URI component decoding. Confirm which format
          its documentation requires.
        </p>
        <h3>The result appears encoded twice</h3>
        <p>
          Check whether the source already contained percent escapes. If so, a new encode pass
          may have transformed each percent sign into <code>%25</code>. Determine which layer
          should perform encoding and avoid repeating that operation.
        </p>
      </section>

      <section>
        <h2>11. Privacy and safe URL handling</h2>
        <p>
          The conversion itself uses browser functions and does not need to open the URL or send
          the input to a PicToSpec URL-processing server. The tool is a text transformation
          utility, not a link checker or website scanner.
        </p>
        <p>
          URLs can contain email addresses, search terms, session identifiers, reset codes or
          temporary access tokens. Encoding those values does not hide them from anyone who can
          read the URL. Avoid placing secrets in query strings and do not paste confidential
          links into shared or untrusted devices.
        </p>
        <p>
          Before visiting an unfamiliar URL, inspect its domain and use appropriate security
          checks. A successfully encoded or decoded URL is not necessarily a trustworthy URL.
        </p>
      </section>

      <section>
        <h2>12. What this tool can and cannot do</h2>
        <h3>It can</h3>
        <ul>
          <li>Encode a complete URI with the browser's <code>encodeURI</code> function.</li>
          <li>Encode one URI component with <code>encodeURIComponent</code>.</li>
          <li>Decode encoded URI text with <code>decodeURI</code> or <code>decodeURIComponent</code>.</li>
          <li>Represent Unicode characters using UTF-8 percent-encoded bytes.</li>
          <li>Show browser errors for malformed percent-encoded input.</li>
          <li>Copy the converted result when clipboard permission is available.</li>
          <li>Process the text locally in the current browser page.</li>
        </ul>
        <h3>It does not currently</h3>
        <ul>
          <li>Parse a URL into protocol, hostname, path and query parameters.</li>
          <li>Fetch a URL, check if a site exists or follow redirects.</li>
          <li>Check a certificate, scan for malware or prove that a link is safe.</li>
          <li>Automatically convert plus signs to spaces for form-encoded data.</li>
          <li>Provide a separate form-encoding or custom character-set mode.</li>
          <li>Encrypt, hide or authenticate private values.</li>
          <li>Set a published maximum text length.</li>
        </ul>
      </section>

      <section>
        <h2>13. Related PicToSpec tools</h2>
        <ul>
          <li><a href="/url-parser">URL Parser</a> — inspect the parts of a complete absolute URL without opening its destination.</li>
          <li><a href="/url-slug-generator">URL Slug Generator</a> — create a readable slug for a page or content title.</li>
          <li><a href="/base64-encoder-decoder">Base64 Encoder and Decoder</a> — represent UTF-8 text using standard Base64.</li>
          <li><a href="/text-compare">Text Compare</a> — compare two text values when tracking changes.</li>
        </ul>
        <p>
          URL percent-encoding and Base64 are different formats. Use the one required by the
          receiving URL, API or application; converting between them does not perform the same
          operation.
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
        Accuracy note: this guide describes the current PicToSpec implementation, which calls
        encodeURI, encodeURIComponent, decodeURI and decodeURIComponent in the browser. It does
        not use a server-side URL parser or validate a destination website.
      </p>
    </section>
  );
}

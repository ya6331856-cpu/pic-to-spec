type Section = {
  heading: string;
  paragraphs?: string[];
  bullets?: string[];
  steps?: string[];
  example?: string;
  note?: string;
};
type Guide = {
  title: string;
  intro: string;
  sections: Section[];
  faqs: { question: string; answer: string }[];
  related?: { label: string; href: string }[];
};

const guides: Record<string, Guide> = {
  "xml-formatter": {
    title: "XML Formatter: readability, well-formedness and safe review",
    intro: "XML is a markup format built from nested elements, attributes and text. Formatting adds indentation so the structure is easier to inspect. It does not validate a document against every external rule or prove that another system will accept it.",
    sections: [
      { heading: "What the formatter does", paragraphs: ["Paste XML and format it in the browser into a more readable, indented structure. If the browser XML parser detects malformed markup, the tool reports a parsing error.", "Formatting and validation are different. A document can be well-formed XML but still fail an XSD, DTD, API contract or business rule. This tool does not load an external schema to validate every field."] },
      { heading: "How to format XML", steps: ["Copy the XML text and keep an untouched original.", "Paste it into the input field, including required namespace declarations and attributes.", "Choose Format code and read any parser error.", "Inspect nesting, attributes, comments and text values, then copy or download the output.", "Test the formatted document with the receiving application or its official schema validator when acceptance matters."] },
      { heading: "Example", example: "<catalog><book id=\"1\"><title>Example</title><price>9.99</price></book></catalog>", note: "Indentation makes nested elements easier to see; the tool is not converting XML into another data format." },
      { heading: "Common XML issues", bullets: ["Every opening element must have a matching closing element unless it is self-closing.", "Element names and closing-tag case must match exactly.", "Attribute values need quotes, and the same attribute cannot be repeated on one element.", "Reserved characters such as an ampersand in text may need escaping as &amp;.", "Namespace prefixes need valid namespace declarations."] },
      { heading: "Limitations and safe use", paragraphs: ["Parsing and serializing markup can normalize whitespace or representation. Treat this as a readability aid, not a guaranteed lossless document editor. Check document types, processing instructions, CDATA and whitespace-sensitive text before using the result.", "Keep the original XML until the output has been verified. Avoid pasting secrets, access tokens or customer records on a shared device."] }
    ],
    faqs: [
      { question: "Does formatting XML make it valid?", answer: "It can reveal basic well-formedness errors detected by the browser parser. It does not validate against an XSD, DTD, API schema or business rules." },
      { question: "Can I use this for very large XML files?", answer: "The document is parsed in your browser, so memory and performance depend on the device. Very large files may make a mobile browser slow; use a local desktop tool for mission-critical data." },
      { question: "Does it convert XML into JSON?", answer: "No. This page formats XML. Use the XML to JSON converter when you need a different data representation." },
      { question: "Will formatting change my XML data?", answer: "The goal is readability, but parsing and serialization can normalize whitespace or document representation. Keep the original and verify the result." }
    ],
    related: [{ label: "XML to JSON Converter", href: "/xml-to-json-converter" }, { label: "XML to CSV Converter", href: "/xml-to-csv-converter" }, { label: "JSON Formatter", href: "/json-formatter" }]
  },
  "html-formatter": {
    title: "HTML Formatter: inspect markup without confusing it with validation",
    intro: "HTML uses elements, attributes and text to describe a web document. A formatter adds indentation so nested markup is easier to read and debug. It does not repair every accessibility, semantic, security or browser-rendering issue.",
    sections: [
      { heading: "What this formatter does", paragraphs: ["Paste HTML and format it into a more readable structure. The tool uses the browser HTML parser, which builds a document tree and may normalize malformed or incomplete markup while parsing.", "This is useful for inspection, but the output is not a byte-for-byte copy of the source. The browser can insert, move or normalize elements according to HTML parsing rules."] },
      { heading: "How to format HTML", steps: ["Copy your markup and keep a backup of the original.", "Paste it into the HTML input area.", "Choose Format code and inspect the formatted output.", "Check links, attributes, forms, scripts, styles and visible text.", "Render the result on a test page and verify behaviour before replacing production markup."] },
      { heading: "Example", example: "<main><h1>Hello</h1><p>Welcome to PicToSpec.</p></main>", note: "Indentation makes it easier to see that the heading and paragraph are nested inside main." },
      { heading: "Formatting is not a quality audit", bullets: ["A neat page can still have missing alt text, poor heading order or inaccessible controls.", "Formatting does not validate ARIA, keyboard navigation or form labels.", "It does not sanitize untrusted HTML for insertion into a website.", "It does not compress images, remove unused CSS or minify JavaScript.", "Review scripts, event-handler attributes and embedded content from unknown sources."] },
      { heading: "Limitations and safe use", paragraphs: ["This is a browser-parser-based formatter, not an IDE-grade refactoring tool. Meaningful whitespace inside inline content, preformatted text, scripts and templates deserves extra attention.", "Formatting does not make untrusted markup safe. Never publish content from an unknown source without a security review."] }
    ],
    faqs: [
      { question: "Does the formatter validate HTML?", answer: "It parses HTML using the browser. It does not replace a standards conformance checker, accessibility audit or security review." },
      { question: "Why does the formatted output look different?", answer: "The browser parser can normalize malformed markup and construct a document tree from it. The formatter serializes that tree with indentation." },
      { question: "Can it format CSS and JavaScript inside HTML?", answer: "It formats HTML structure as markup. It does not run a dedicated CSS or JavaScript formatter on embedded code." },
      { question: "Is formatted HTML safe to publish?", answer: "Not automatically. Review scripts, external resources, forms, event handlers and untrusted content before publishing." }
    ],
    related: [{ label: "CSS Formatter", href: "/css-formatter" }, { label: "HTML Minifier", href: "/html-minifier" }, { label: "HTML to Markdown Converter", href: "/html-to-markdown-converter" }]
  },
  "css-formatter": {
    title: "CSS Formatter: organize rules and inspect declarations",
    intro: "CSS controls how HTML documents are displayed. A formatter inserts consistent line breaks and indentation so selectors, declarations, comments and nested blocks are easier to inspect. Formatting is not the same as checking browser support or optimizing a stylesheet.",
    sections: [
      { heading: "What the formatter changes", paragraphs: ["Paste CSS and format braces, declarations and comments into a readable layout. The current formatter is a lightweight character-based formatter that tracks quotes and comments while adding indentation around braces and semicolons.", "It is designed for common CSS rules. It is not a full CSS syntax tree, linter or compatibility checker, so advanced syntax and unusual constructs should be reviewed carefully."] },
      { heading: "How to format a stylesheet", steps: ["Copy the stylesheet or a small section from your project.", "Paste the CSS and choose Format code.", "Review the output for balanced braces and intact quoted strings.", "Check comments, selectors, at-rules, custom properties and nested syntax against the original.", "Test the formatted stylesheet in your target browsers before replacing a live CSS file."] },
      { heading: "CSS concepts worth checking", bullets: ["A selector determines which elements receive a rule; a small selector change can affect many parts of a page.", "The cascade considers origin, importance, specificity and source order—not just indentation.", "Custom properties beginning with two hyphens can store values reused with var().", "At-rules such as media and supports contain nested rules and need balanced blocks.", "Whitespace can be meaningful inside some CSS functions, including calc()."] },
      { heading: "Limitations and safe use", paragraphs: ["Do not assume this formatter understands every future CSS feature or every parser edge case. Keep the source, use a CSS linter for diagnostics and run browser tests after changing a production stylesheet.", "If rendering differs, restore the original and isolate the affected rule rather than assuming indentation proves correctness."] }
    ],
    faqs: [
      { question: "Does the CSS formatter fix syntax errors?", answer: "It detects some structural issues such as unclosed comments, strings or unbalanced braces. It is not a complete CSS parser and will not detect every invalid property or value." },
      { question: "Does formatting change the design?", answer: "The intended change is whitespace and indentation, but lightweight formatting is not a guarantee of semantic equivalence for every edge case. Test the result in your page." },
      { question: "Can it format SCSS or LESS?", answer: "It is designed for CSS text. SCSS and LESS include extra syntax and should be processed by their own compiler or formatter." },
      { question: "Should I use this for production CSS?", answer: "Use it for quick readability, then lint and test the stylesheet in the real application before deployment." }
    ],
    related: [{ label: "CSS Minifier", href: "/css-minifier" }, { label: "CSS Gradient Generator", href: "/css-gradient-generator" }, { label: "HTML Formatter", href: "/html-formatter" }]
  },
  "json-validator": {
    title: "JSON Validator: syntax checks, parsing errors and schema limits",
    intro: "JSON is a text format for objects, arrays, strings, numbers, booleans and null. A syntax validator answers whether the text can be parsed as JSON. It does not decide whether the data has the right fields or values for a particular API.",
    sections: [
      { heading: "What the validator checks", paragraphs: ["This tool parses input using the browser JSON parser. When parsing succeeds, it shows a formatted version. When parsing fails, it displays the parser error so you can locate the likely syntax problem.", "Successful parsing means the text follows JSON syntax accepted by the browser. It does not mean that the data matches a JSON Schema, database table, API specification or business rules."] },
      { heading: "How to validate JSON", steps: ["Paste the complete JSON text into the input field.", "Select Validate JSON and read the status message.", "When parsing succeeds, inspect the formatted output and copy it if needed.", "When parsing fails, check the reported position and nearby quotes, commas, brackets and braces.", "After syntax validation, test the object against the schema or API contract used by your application."] },
      { heading: "Common JSON syntax mistakes", bullets: ["JSON strings and property names use double quotation marks, not single quotes.", "Object properties need a colon between the name and value.", "Items in an object or array are separated by commas, but a trailing comma is not allowed.", "Comments such as slash-slash or slash-star are not part of standard JSON.", "JSON does not have JavaScript values such as undefined, NaN or functions.", "A top-level JSON value may be an object, array, string, number, boolean or null."] },
      { heading: "Example", example: "{\n  \"name\": \"PicToSpec\",\n  \"active\": true,\n  \"tools\": [\"image\", \"PDF\"]\n}", note: "Property names and string values use double quotes. Booleans are unquoted JSON values." },
      { heading: "What syntax validation cannot tell you", paragraphs: ["A parser cannot know whether an email address is real, a price is positive, an identifier exists or a required property is missing unless your application supplies additional rules. Use a JSON Schema validator or the destination API to check those requirements.", "JSON has no comments or date type. Dates are normally represented as strings and need an agreed format between systems."] }
    ],
    faqs: [
      { question: "Why is my JavaScript object not valid JSON?", answer: "JavaScript object literals can use unquoted property names, single-quoted strings, comments and trailing commas. Standard JSON requires quoted property names, double-quoted strings and no comments or trailing commas." },
      { question: "Does valid JSON mean my API will accept it?", answer: "No. The syntax can be valid while required fields, value types, identifier formats or business rules are wrong." },
      { question: "Can JSON contain comments?", answer: "Standard JSON does not support comments. Remove them or store explanatory notes outside the JSON document." },
      { question: "Does this tool send my JSON to a server?", answer: "Validation and formatting in this tool run in your browser. Avoid pasting confidential data on a shared device." }
    ],
    related: [{ label: "JSON Formatter", href: "/json-formatter" }, { label: "JSON Schema Generator", href: "/json-schema-generator" }, { label: "JSON Diff Tool", href: "/json-diff" }]
  },
  "regex-tester": {
    title: "JavaScript Regex Tester: patterns, flags and capture groups",
    intro: "A regular expression describes a pattern used to find or replace text. This tester uses the JavaScript RegExp engine, shows matching text and capture groups, and previews a replacement against the sample you enter.",
    sections: [
      { heading: "How to test a pattern", steps: ["Enter a JavaScript regular expression without the surrounding slash delimiters.", "Add flags such as g for global matches, i for case-insensitive matching or m for multiline anchors.", "Paste sample text that includes expected matches and non-matches.", "Review matching text, zero-based indexes and capture groups.", "Enter replacement text to preview JavaScript String.replace behaviour. Test edge cases before using a pattern in an application."] },
      { heading: "Common JavaScript regex tokens", bullets: ["Backslash d matches a digit; backslash w matches a word character; backslash s matches whitespace.", "Caret and dollar represent input or line boundaries depending on the multiline flag.", "Square brackets define character classes; a leading caret inside them negates the class.", "Parentheses create capture groups; a question-mark colon group does not capture.", "Asterisk means zero or more, plus means one or more and question mark makes a quantifier optional or lazy depending on placement.", "Backslash b marks a word boundary, not a literal space."] },
      { heading: "Flags and replacement behaviour", paragraphs: ["The tester accepts JavaScript flags supported by the browser's RegExp implementation: d, g, i, m, s, u, v and y. Duplicate and unsupported flag characters are removed before the expression is compiled.", "With g, the tool collects repeated matches. Without g, it shows the first match. The replacement preview uses JavaScript String.replace, so replacement tokens such as dollar-one follow JavaScript rules."] },
      { heading: "Performance and safety", bullets: ["Global matching is capped at 500 displayed results to keep the page responsive.", "A complex pattern with nested ambiguous quantifiers can take a long time on some text. Start with a small sample and increase it gradually.", "A match index is a zero-based UTF-16 string index, not always a displayed character number for every Unicode symbol.", "Regex behaviour differs among JavaScript, PCRE, Python and other engines. Re-test a pattern where it will actually run."] }
    ],
    faqs: [
      { question: "Is this a PCRE or Python regex tester?", answer: "No. It uses JavaScript RegExp. Features and escape sequences supported by other engines may behave differently." },
      { question: "Why do I see only one match?", answer: "The g (global) flag is needed to find repeated matches. Without it, JavaScript RegExp returns the first match." },
      { question: "What do capture groups show?", answer: "Parentheses create capture groups. The tester displays each captured part for a match, helping you understand how the pattern divides the text." },
      { question: "Can a regex freeze my browser?", answer: "Some patterns can perform very slowly on long or specially structured text. Test complex expressions on small samples first and avoid ambiguous nested repetition where possible." }
    ],
    related: [{ label: "Text Compare", href: "/text-compare" }, { label: "Text Line Sorter", href: "/text-line-sorter" }, { label: "JSON Validator", href: "/json-validator" }]
  },
  "url-parser": {
    title: "URL Parser: understand protocol, host, path and query parameters",
    intro: "A URL identifies a resource and can include a scheme, hostname, port, path, query string and fragment. A parser separates those parts so you can inspect a link without opening the destination website.",
    sections: [
      { heading: "How this parser works", paragraphs: ["The tool uses the browser URL constructor to parse an absolute URL. It displays the protocol, hostname, port, pathname, query string, hash and origin. It does not send a request to the URL or check whether the website exists.", "Enter a complete URL including http:// or https://. A relative path such as /products/1 is not an absolute URL and needs a base address before it can be parsed."] },
      { heading: "How to parse a URL", steps: ["Copy the URL from a browser address bar, API response or application log.", "Paste the complete absolute URL into the field.", "Read each parsed component and use the copy control for the value you need.", "Inspect query parameters carefully; they may contain tracking identifiers, search terms or temporary tokens.", "Use the parsed parts to debug routing or encoding, then test the final URL in the intended application."] },
      { heading: "Example", example: "https://example.com:8443/products/item?id=42&color=blue#specs", note: "This example contains HTTPS as the scheme, a hostname, port 8443, a pathname, a query string and a fragment." },
      { heading: "URL parts explained", bullets: ["Protocol or scheme describes how the resource is addressed, such as https:.", "Hostname identifies the domain or host; it does not prove the host is trusted.", "Port selects a network service endpoint; default ports may be omitted from the displayed value.", "Pathname identifies a location within the host.", "Query string begins with ? and commonly carries key-value parameters.", "Hash or fragment begins with # and is generally handled by the client rather than sent as part of the HTTP request.", "Origin combines scheme, host and effective port."] },
      { heading: "Privacy and security", paragraphs: ["URLs can contain session IDs, reset tokens, API keys or personal search data in query parameters. Do not share parsed URLs publicly until you have checked and removed sensitive values.", "Parsing is not a safety check. It does not verify TLS certificates, follow redirects, resolve DNS or determine whether a link is malicious."] }
    ],
    faqs: [
      { question: "Why is a URL marked invalid?", answer: "This parser expects a complete absolute URL. Add a scheme such as https:// and check for spaces or malformed brackets." },
      { question: "Does parsing a URL visit the website?", answer: "No. The browser URL constructor separates the text into components; the tool does not fetch the destination." },
      { question: "What is the difference between a query and a fragment?", answer: "The query begins with ? and can be sent to the server as request parameters. The fragment begins with # and is normally interpreted by the browser or client-side application." },
      { question: "Can URLs contain passwords or tokens?", answer: "Some URLs can contain sensitive information. Treat complete URLs as confidential until you have checked username, password and query values." }
    ],
    related: [{ label: "URL Encoder / Decoder", href: "/url-encoder-decoder" }, { label: "URL Slug Generator", href: "/url-slug-generator" }, { label: "Meta Tag Generator", href: "/meta-tag-generator" }]
  },
  "color-converter": {
    title: "HEX to RGB and HSL: understand digital colour values",
    intro: "A HEX colour code represents RGB channel values in hexadecimal notation. This converter accepts three-digit and six-digit HEX values and shows equivalent RGB and HSL values with a live colour preview.",
    sections: [
      { heading: "Supported input and output", paragraphs: ["Enter a HEX value with or without the leading #. The tool expands shorthand three-digit values and converts six-digit RGB HEX into integer red, green and blue channels, then calculates HSL values for inspection.", "This page accepts HEX input only. It does not currently accept RGB, HSL, named CSS colours or alpha-channel HEX such as #RRGGBBAA."] },
      { heading: "How to convert a colour", steps: ["Enter a three-digit value such as #0AF or a six-digit value such as #00AAFF.", "Check the live preview to make sure the colour looks like the one you intended.", "Copy the HEX, RGB or HSL representation from the result row.", "Paste the value into your stylesheet or design tool and verify the appearance on the actual background."] },
      { heading: "HEX, RGB and HSL explained", bullets: ["HEX writes each red, green and blue channel as two hexadecimal digits from 00 to FF.", "RGB expresses the same channels as decimal values from 0 to 255.", "HSL describes hue in degrees and saturation/lightness as percentages; this tool rounds the displayed values.", "Different displays and colour profiles can make the same numeric value look slightly different.", "A colour alone does not guarantee accessible contrast; test text and background combinations."] },
      { heading: "Limitations", paragraphs: ["There is no alpha channel or colour-profile conversion in this tool. Use a colour-management workflow for print, wide-gamut or calibrated display work.", "For accessible interfaces, evaluate foreground/background contrast rather than selecting colours independently."] }
    ],
    faqs: [
      { question: "Can I enter HEX without the # symbol?", answer: "Yes. The tool accepts three-digit or six-digit hexadecimal values with or without the leading #." },
      { question: "Does it support transparency?", answer: "No. This converter accepts only RGB HEX forms with three or six hexadecimal digits; alpha-channel values are not supported." },
      { question: "Why do HSL values look rounded?", answer: "The result displays hue, saturation and lightness as rounded whole numbers for readability. The rounded display may not reproduce the exact original decimal values." },
      { question: "Does a colour conversion check contrast?", answer: "No. Use a contrast checker to compare a foreground colour with its intended background and check the accessibility target." }
    ],
    related: [{ label: "CSS Gradient Generator", href: "/css-gradient-generator" }, { label: "Image Color Picker", href: "/image-color-picker" }, { label: "SVG to PNG Converter", href: "/svg-to-png-converter" }]
  },
  "css-minifier": {
    title: "CSS Minifier: reduce stylesheet text and verify the result",
    intro: "CSS minification removes selected comments and whitespace to make a stylesheet smaller. A smaller CSS file can reduce transfer size, but minification is not the same as removing unused rules or improving rendering performance.",
    sections: [
      { heading: "What this minifier does", paragraphs: ["The current tool removes ordinary block comments, keeps comments beginning with /*! and collapses whitespace around common CSS punctuation. It preserves quoted strings while scanning. It reports original and output byte sizes and offers copy/download actions.", "This is a lightweight minifier, not a full CSS parser or optimizer. It does not analyze selectors, remove unused declarations, combine rules or calculate browser compatibility."] },
      { heading: "How to minify CSS", steps: ["Keep a copy of the original stylesheet.", "Paste CSS into the source area or load the example.", "Review the minified output and compare its byte size with the source.", "Copy the result or download the CSS file.", "Test the output on the page and in supported browsers before replacing the production stylesheet."] },
      { heading: "CSS cases that need review", bullets: ["Whitespace can affect tokenization and the meaning of expressions.", "Check calc() expressions, custom properties, quoted content and data URLs.", "Keep important licensing comments where your project needs them.", "A smaller byte count does not prove that visual output is unchanged.", "A minifier does not remove CSS selectors that your pages never use."] },
      { heading: "Production use", paragraphs: ["For production assets, prefer a tested parser-based build tool, keep the original source and run visual or browser tests after minification. Use this lightweight tool for one-off inspection rather than relying on it as the only production optimization step."] }
    ],
    faqs: [
      { question: "Does minified CSS work exactly the same?", answer: "It should preserve common CSS text while removing formatting, but this lightweight implementation is not a full parser. Test stylesheets that use complex or uncommon syntax." },
      { question: "Why is a /*! comment still present?", answer: "The minifier deliberately preserves comments beginning with /*! because they are often used for license or tool-preservation notices." },
      { question: "Does minification remove unused CSS?", answer: "No. It removes selected comments and whitespace; it does not analyze whether a selector is used." },
      { question: "Should I use it for production CSS?", answer: "For production, automate a tested minifier in your build pipeline and retain the original source. This tool is useful for quick one-off transformations." }
    ],
    related: [{ label: "CSS Formatter", href: "/css-formatter" }, { label: "HTML Minifier", href: "/html-minifier" }, { label: "JavaScript Minifier", href: "/javascript-minifier" }]
  },
  "html-minifier": {
    title: "HTML Minifier: remove comments and inter-tag whitespace carefully",
    intro: "HTML minification can reduce source text by removing comments and selected whitespace between tags. It does not compress images, scripts, stylesheets or network responses by itself.",
    sections: [
      { heading: "What this minifier changes", paragraphs: ["The current tool removes HTML comments and collapses whitespace between adjacent tags, such as spaces in a greater-than, whitespace, less-than sequence. It reports source/output byte sizes and lets you copy or download the result.", "It is intentionally lightweight. It does not parse the full HTML language, optimize inline scripts or styles, remove attributes, rewrite URLs or guarantee every visual layout is unchanged."] },
      { heading: "How to minify HTML", steps: ["Copy the HTML fragment or document and keep an original copy.", "Paste the source into the input box or load the sample.", "Inspect the generated output and compare the original/output byte sizes.", "Copy or download the result.", "Render the result on a test page and verify text spacing, forms, tables, scripts and layout before publishing."] },
      { heading: "Why whitespace needs care", paragraphs: ["Whitespace between block elements is often visually irrelevant, but spaces between inline elements can be visible. Removing a comment can also remove a marker used by a build process or developer workflow.", "Do not assume every whitespace character is optional. Test pages containing inline text, preformatted content, templates or framework-specific markers."] },
      { heading: "Performance beyond HTML minification", bullets: ["Image dimensions and modern image formats can have a larger effect on page transfer size.", "Compress CSS and JavaScript with their appropriate tools.", "Caching and Brotli/gzip compression operate at the server or CDN layer.", "Do not remove comments needed by frameworks or build tools without understanding their purpose."] }
    ],
    faqs: [
      { question: "Does this minifier remove every kind of HTML whitespace?", answer: "No. It removes comments and whitespace between adjacent tags. It is not a full parser-based optimizer." },
      { question: "Can minifying HTML change visible text spacing?", answer: "It can in some contexts when whitespace is meaningful. Check inline text, preformatted blocks and template-dependent markup after minification." },
      { question: "Does it minify inline CSS or JavaScript?", answer: "No. Use a CSS or JavaScript minifier for those languages, and test them separately." },
      { question: "Should I use it on production pages?", answer: "Keep the original source, test the minified document in the target browsers and use a proven automated tool for production." }
    ],
    related: [{ label: "HTML Formatter", href: "/html-formatter" }, { label: "CSS Minifier", href: "/css-minifier" }, { label: "JavaScript Minifier", href: "/javascript-minifier" }]
  },
  "javascript-minifier": {
    title: "JavaScript Minifier: output size, syntax and testing limits",
    intro: "JavaScript minification removes selected comments and unnecessary whitespace to reduce source text. A lightweight text-based minifier is not a replacement for a JavaScript parser, bundler, transpiler or test suite.",
    sections: [
      { heading: "What this tool is for", paragraphs: ["Paste a JavaScript snippet and view a compact output that can be copied or downloaded. The lightweight scanner skips many ordinary comments and retains quoted strings and template literals while trying to keep required token-separating spaces.", "It does not perform advanced optimizations such as variable mangling, dead-code elimination, module bundling, tree-shaking, transpilation or source-map generation."] },
      { heading: "How to use it safely", steps: ["Save the original JavaScript file before using the tool.", "Paste a small, self-contained script first rather than an entire application bundle.", "Review the compact output and compare its size with the input.", "Run syntax checks and relevant unit tests against the output.", "Test the script in the real application and supported browsers before shipping it."] },
      { heading: "Why production JavaScript needs special care", bullets: ["Newlines can affect Automatic Semicolon Insertion; removing a line break after return, throw, break or continue may change behaviour.", "A slash can start division, a regular-expression literal or a comment, and distinguishing these requires parsing context.", "Template literals can include expressions and nested syntax.", "Comments may contain licensing notices or build directives.", "A smaller file is not necessarily equivalent or faster to execute."] },
      { heading: "Use a compiler-grade tool for production", paragraphs: ["For production applications, use a maintained parser-based minifier in your build pipeline, retain source maps where needed, run tests and inspect browser errors. This browser utility is a quick text transformation aid, not a guarantee of semantic equivalence.", "Never replace a working production script with minified output until the exact user flows have been tested."] }
    ],
    faqs: [
      { question: "Does this tool optimize JavaScript like a build system?", answer: "No. It removes selected comments and whitespace. It does not bundle modules, transpile syntax, tree-shake code, mangle names or generate source maps." },
      { question: "Can removing newlines change JavaScript behaviour?", answer: "Yes. JavaScript has Automatic Semicolon Insertion rules, and line breaks can be significant in some contexts. Test the output before using it." },
      { question: "Does it support every JavaScript syntax feature?", answer: "It is a lightweight scanner rather than a complete JavaScript parser. Complex syntax and regular-expression edge cases should be checked with a parser-based tool." },
      { question: "Is the output safe for production?", answer: "Do not assume so. Run syntax checks, unit tests and browser tests, or use a maintained production minifier in your build pipeline." }
    ],
    related: [{ label: "HTML Minifier", href: "/html-minifier" }, { label: "CSS Minifier", href: "/css-minifier" }]
  },
  "json-schema-generator": {
    title: "JSON Schema Generator: infer a starting point from sample JSON",
    intro: "JSON Schema describes the expected structure and constraints of JSON data. This generator infers a Draft 2020-12 schema from one example value, which is useful as a starting point but cannot discover every rule of your application.",
    sections: [
      { heading: "What the generated schema contains", paragraphs: ["The tool parses a JSON sample and infers object properties, required property names, primitive types, nested objects and array item types. When an array contains different kinds of values, the generated schema can represent the inferred alternatives.", "One sample only shows one possible instance. The generator cannot know which fields are optional in real data, which strings are dates, which numbers have minimums or maximums, or which combinations are valid for your business process."] },
      { heading: "How to generate a schema", steps: ["Choose a representative JSON example with nested objects and arrays where relevant.", "Paste the valid JSON sample into the input field.", "Select Generate JSON Schema.", "Inspect required fields, property types and array item definitions.", "Edit the generated schema to include optional fields, formats, value ranges, patterns, descriptions and business rules before using it."] },
      { heading: "Important inference rules", bullets: ["Properties present in the sample are inferred as required.", "An empty array gives an unconstrained items schema because there is no sample item from which to infer a type.", "String formats such as email, URL and date are not inferred automatically.", "Minimum/maximum values and enumerated choices need to be added manually.", "Conditional or cross-field business logic needs explicit schema rules or application validation."] },
      { heading: "Production use", paragraphs: ["Treat the generated document as a draft. Compare it with multiple real payloads, decide whether additional properties are allowed, and add tests for valid and invalid examples before publishing an API contract."] }
    ],
    faqs: [
      { question: "Which JSON Schema version does it generate?", answer: "The generated schema declares Draft 2020-12." },
      { question: "Why are sample properties marked required?", answer: "The current inference treats properties present in the sample object as required. Edit the required list to reflect your real data contract." },
      { question: "Can it infer optional properties?", answer: "Not reliably from one sample. Use representative samples and edit the schema manually to define optional properties and other validation rules." },
      { question: "Is a generated schema ready for production?", answer: "Treat it as a draft. Review it with real examples, tests and application requirements before publishing." }
    ],
    related: [{ label: "JSON Validator", href: "/json-validator" }, { label: "JSON to TypeScript", href: "/json-to-typescript" }, { label: "JSON Formatter", href: "/json-formatter" }]
  },
  "json-to-typescript": {
    title: "JSON to TypeScript: infer interfaces and review generated types",
    intro: "TypeScript types describe the shape of values at development time. This converter infers a type or interface from one JSON sample, helping you start a model definition that you can refine for a real API.",
    sections: [
      { heading: "What the converter infers", paragraphs: ["The tool reads a JSON sample and generates a TypeScript type or interface using object keys, nested objects, primitive values and array item types. Property names that are not valid simple identifiers are quoted in the generated type.", "One sample only shows one possible instance. The converter cannot know whether a field is optional, whether a string is a date or URL, or whether an array may contain additional variants not present in the example."] },
      { heading: "How to generate TypeScript", steps: ["Prepare a valid JSON example that represents the object you want to model.", "Paste it into the sample JSON field.", "Select Generate TypeScript.", "Read the generated interface or type and check nested objects and array types.", "Manually add optional properties, reusable interfaces, string unions and stricter constraints based on the actual API contract."] },
      { heading: "Limitations to remember", bullets: ["Properties found in the sample become required in the generated definition.", "An empty array cannot reveal its future item type and may become unknown[].", "Null values are inferred from the sample and may need a union with other possible types.", "The output does not include runtime validation; TypeScript types are erased at runtime.", "The inferred model does not guarantee that an external API always returns the same shape."] },
      { heading: "Type safety after generation", paragraphs: ["Use runtime validation when untrusted data enters an application. A TypeScript interface can help editors and compilers catch mistakes in your code, but it cannot check a JSON response while the program is running."] }
    ],
    faqs: [
      { question: "Does TypeScript validate API responses at runtime?", answer: "No. TypeScript types help during development and compilation, but they do not validate JSON received over the network. Use runtime validation when untrusted data enters your application." },
      { question: "Why are all properties required?", answer: "The generator infers properties from one sample and treats present keys as required. Add optional markers to properties that may be absent." },
      { question: "What happens with empty arrays?", answer: "There is no element from which to infer a type, so the output may use unknown[]. Add a suitable item type after reviewing your API contract." },
      { question: "Can this generate a complete API client?", answer: "No. It generates a starting type definition from sample JSON, not endpoints, request methods, authentication or runtime validation." }
    ],
    related: [{ label: "JSON Schema Generator", href: "/json-schema-generator" }, { label: "JSON Validator", href: "/json-validator" }, { label: "JSON to YAML Converter", href: "/json-to-yaml-converter" }]
  },
  "json-to-yaml-converter": {
    title: "JSON to YAML Converter: structure, quoting and compatibility",
    intro: "YAML is a human-readable data serialization format commonly used in configuration files. This converter accepts JSON input and produces YAML for the same basic data values, including nested objects and arrays.",
    sections: [
      { heading: "How the conversion works", paragraphs: ["The tool first parses the input as JSON, then converts the parsed data structure into YAML text. Nested objects and arrays, strings, numbers, booleans and null values are supported. The output uses quoted keys and string values to reduce ambiguity between YAML strings and special scalar values.", "JSON is a useful starting point because its basic data model can be represented by YAML. YAML also has features that do not exist in JSON, and this tool does not create those YAML-only constructs."] },
      { heading: "How to convert JSON to YAML", steps: ["Paste valid JSON into the input field or load the sample.", "Check the validity message; invalid JSON must be corrected before conversion.", "Review the YAML output, especially nested objects, lists and strings containing punctuation.", "Copy the YAML or download the file.", "Run the output through the validator or application that will consume it."] },
      { heading: "Conversion considerations", bullets: ["JSON comments are not allowed and will cause parsing errors.", "JSON does not contain native dates, binary values, anchors or aliases.", "Quoting strings makes scalar interpretation more predictable but can look more verbose.", "The receiving YAML parser and its version determine the accepted syntax.", "Kubernetes and CI systems can impose extra schema rules beyond valid YAML."] },
      { heading: "Verify the receiving configuration", paragraphs: ["A file can be syntactically valid YAML and still be rejected by the application that reads it. Validate against the target application's schema and version, especially for deployment manifests and infrastructure configuration."] }
    ],
    faqs: [
      { question: "Can I convert YAML comments from JSON?", answer: "No. JSON does not support comments, so there are no comments to carry into YAML output." },
      { question: "Why are strings quoted in the result?", answer: "The converter quotes keys and string values to reduce YAML scalar ambiguity, such as text resembling a boolean, number or special value." },
      { question: "Does valid YAML mean Kubernetes will accept the file?", answer: "No. Kubernetes resources have their own API schema and validation rules. Validate YAML against the target version and cluster requirements." },
      { question: "Can it convert YAML back to JSON?", answer: "This page converts JSON to YAML only. It does not parse YAML input." }
    ],
    related: [{ label: "YAML Validator", href: "/yaml-validator" }, { label: "JSON Validator", href: "/json-validator" }, { label: "JSON to XML Converter", href: "/json-to-xml-converter" }]
  },
  "markdown-preview": {
    title: "Markdown Previewer: supported syntax and safe preview behaviour",
    intro: "Markdown is a lightweight text format for headings, lists, links and other document structure. A live preview helps you check supported syntax before copying source into a README, note or documentation page.",
    sections: [
      { heading: "Supported Markdown", bullets: ["ATX headings using one to six # characters.", "Paragraphs, bold and italic emphasis, and inline code.", "Unordered and numbered lists.", "Blockquotes and fenced code blocks.", "Links using HTTP, HTTPS or mailto destinations.", "Horizontal rules made from repeated dash, asterisk or underscore characters."] },
      { heading: "How to use the previewer", steps: ["Write or paste Markdown into the editor panel.", "Watch the preview update as you type.", "Use headings and lists to make long notes easier to scan.", "Check links and code blocks in the rendered preview.", "Copy the Markdown source when you are ready to use it elsewhere."] },
      { heading: "Feature limits", bullets: ["Markdown table syntax, task-list checkboxes, images and footnotes are not part of the current renderer.", "Raw HTML is not executed as markup in the preview.", "Only HTTP, HTTPS and mailto links are rendered as clickable links.", "Code blocks are shown as text; the preview does not execute code or provide syntax highlighting.", "The output is not guaranteed to look identical to GitHub or another Markdown renderer."] },
      { heading: "Use the preview as a draft check", paragraphs: ["Different platforms support different Markdown extensions and styling. Check the destination platform before relying on a feature that appears in another editor. Keep the original source so you can refine it after pasting into your final publishing system."] }
    ],
    faqs: [
      { question: "Does this previewer support GitHub Flavoured Markdown tables?", answer: "No. The current preview supports a smaller set of Markdown syntax and does not render Markdown tables." },
      { question: "Does it execute raw HTML or JavaScript?", answer: "No. Raw HTML is not executed as markup, and code blocks are displayed as text." },
      { question: "Why does my Markdown look different on GitHub?", answer: "Markdown renderers support different extensions and styling. Check the syntax supported by the destination platform." },
      { question: "Are links restricted?", answer: "Yes. The preview renders HTTP, HTTPS and mailto links; other protocols are not treated as safe clickable destinations." }
    ],
    related: [{ label: "HTML to Markdown Converter", href: "/html-to-markdown-converter" }, { label: "Text Compare", href: "/text-compare" }, { label: "Word Counter", href: "/word-counter" }]
  },
  "meta-tag-generator": {
    title: "Meta Tag Generator: title, description, canonical and social preview",
    intro: "HTML metadata describes a page to browsers, crawlers and social platforms. This tool generates a title, meta description, robots directive, canonical link and basic Open Graph tags. It cannot guarantee a ranking, crawl or search snippet.",
    sections: [
      { heading: "What each field controls", bullets: ["Page title: the document title shown in the browser and often considered for a search result title link.", "Meta description: a page summary that a search engine may use, but can rewrite for a particular query.", "Canonical URL: identifies the preferred URL among duplicate or substantially similar pages; it should be an absolute URL.", "Robots directive: expresses index/follow preferences to crawlers that support the directive.", "Open Graph title, description and image: metadata used by social platforms that read Open Graph tags."] },
      { heading: "How to generate and add tags", steps: ["Write a unique title that clearly describes the actual page.", "Write a useful description that sets accurate expectations instead of repeating keywords.", "Enter the preferred canonical URL only when you have chosen the canonical version.", "Choose index/follow settings deliberately; noindex can keep a page out of search results when a crawler can access the directive.", "Add an absolute Open Graph image URL if you have a suitable publicly accessible image.", "Copy the generated HTML and insert it into the correct head section of the intended page."] },
      { heading: "Search appearance is not guaranteed", paragraphs: ["Search engines can rewrite title links and snippets based on the query, page content and other signals. A meta description does not guarantee that the exact sentence will appear, and metadata alone does not guarantee indexing or rankings.", "A canonical tag is a signal, not an access-control mechanism. Use it only when the chosen destination is the preferred version and has relevant content."] },
      { heading: "Common mistakes", bullets: ["Using the same title and description on every page.", "Writing a description that promises features or information the page does not contain.", "Pointing the canonical URL to an unrelated or redirected page.", "Accidentally choosing noindex on a page that should be indexed.", "Using an Open Graph image URL that is private, blocked or not an image."] }
    ],
    faqs: [
      { question: "Does a longer meta description improve rankings?", answer: "No ranking improvement is guaranteed from length. Write a clear, accurate summary that is useful to people; search engines may choose a different snippet." },
      { question: "Does canonical force Google to use that URL?", answer: "No. Canonical is a signal. Search engines can select a different canonical when other evidence suggests another URL is preferred." },
      { question: "Can noindex be used in robots.txt?", answer: "No. Use an appropriate robots meta tag or X-Robots-Tag where supported. Blocking crawling in robots.txt can prevent a crawler from seeing a page-level noindex directive." },
      { question: "Will these tags guarantee a rich result?", answer: "No. Structured data and social metadata have separate requirements, and search engines decide whether an eligible feature is shown." }
    ],
    related: [{ label: "Robots.txt Generator", href: "/robots-txt-generator" }, { label: "Guides & resources", href: "/resources" }, { label: "URL Parser", href: "/url-parser" }]
  },
  "robots-txt-generator": {
    title: "Robots.txt Generator: crawl rules, sitemap and indexing differences",
    intro: "A robots.txt file gives compliant crawlers instructions about which URL paths they may request. It is not a password system, a privacy control or a reliable way to remove a URL from search results.",
    sections: [
      { heading: "What the generator creates", paragraphs: ["The tool creates one user-agent group with Allow and Disallow paths, an optional Crawl-delay line and a Sitemap directive when the sitemap URL is valid. Copy the generated text and review every path before publishing it as /robots.txt at the website root.", "The current generator is intentionally simple: it does not build several separate user-agent groups or test how every crawler interprets overlapping rules."] },
      { heading: "How to create a robots.txt file", steps: ["Choose the user-agent that the rules should address, or use * for all compliant crawlers.", "Add Allow paths for areas that should remain crawlable and Disallow paths for crawler access you want to restrict.", "Enter the absolute sitemap URL when you have a published sitemap.", "Leave Crawl-delay empty unless you know the crawler supports it and have a specific reason to use it.", "Copy or download the file, inspect its syntax and publish it at the root of the correct hostname.", "Test important URLs in the relevant search engine's robots testing or inspection tools."] },
      { heading: "Crawling is not the same as indexing", paragraphs: ["Disallow prevents a compliant crawler from requesting a blocked path, but a URL may still appear in search results if other pages link to it. A crawler that cannot fetch the page may not see a page-level noindex directive.", "To remove a page from search results, use the appropriate indexing controls and follow the search engine's removal guidance. To protect private data, use authentication and access controls instead of robots.txt."] },
      { heading: "Important Google-specific notes", bullets: ["Google does not support the Crawl-delay directive in robots.txt; other crawlers may behave differently.", "A robots.txt rule applies to the hostname and protocol where the file is served.", "Robots rules are path-based and must be tested against actual URL paths.", "Do not block CSS or JavaScript resources required to render a page unless you understand the consequences.", "Use Search Console URL Inspection and sitemap reports to investigate crawling and indexing separately."] }
    ],
    faqs: [
      { question: "Does Disallow remove a page from Google?", answer: "Not necessarily. Disallow controls crawling, not guaranteed removal from the index. A blocked URL can still appear if Google learns about it from links or other sources." },
      { question: "Can robots.txt protect a private folder?", answer: "No. Anyone can request the URL directly, and robots.txt is publicly readable. Use authentication or server-side access controls for private resources." },
      { question: "Does Google support Crawl-delay?", answer: "No. Google does not support the Crawl-delay directive. This generator can include it, but Google ignores that directive." },
      { question: "Where should robots.txt be uploaded?", answer: "It belongs at the root of the relevant hostname, for example https://example.com/robots.txt. A file inside a subfolder does not control the entire host." }
    ],
    related: [{ label: "Meta Tag Generator", href: "/meta-tag-generator" }, { label: "Guides & resources", href: "/resources" }, { label: "URL Parser", href: "/url-parser" }]
  },
  "html-entities": {
    title: "HTML Entity Encoder and Decoder: escape special characters",
    intro: "HTML entities represent reserved characters using a named or numeric reference. Encoding text helps display characters such as angle brackets and ampersands as text rather than markup; decoding turns entity references back into readable characters.",
    sections: [
      { heading: "What encoding and decoding do", paragraphs: ["Encode converts special characters in your input into HTML entity references. Decode uses the browser HTML parser to read entity references and return the decoded text content. The tool handles text; it does not sanitize a complete untrusted HTML document for safe publication.", "Common examples include ampersand as &amp;, less-than as &lt;, greater-than as &gt;, double quote as &quot; and apostrophe as &#39;."] },
      { heading: "How to use the tool", steps: ["Choose Encode HTML when you want special characters represented as entities.", "Choose Decode HTML when your text already contains entity references.", "Paste the text into the input area.", "Review the result carefully, especially when it contains markup-like text.", "Copy the result and use it in the correct HTML text context."] },
      { heading: "Important security context", bullets: ["HTML entity encoding is context-specific; text-node encoding is not the same as safe insertion into an HTML attribute, JavaScript string or URL.", "Encoding does not replace output escaping in a templating framework.", "Decoding untrusted content can reveal markup characters; do not insert decoded text as executable HTML without sanitization.", "Keep URL, CSS, JavaScript and HTML contexts separate when handling untrusted input."] }
    ],
    faqs: [
      { question: "Does encoding HTML entities make a website secure?", answer: "No. It is one context-specific output-escaping step. Use a trusted templating framework and the correct escaping or sanitization method for the context." },
      { question: "Why does an ampersand need encoding?", answer: "An ampersand introduces a character reference in HTML. In ordinary text, it should be represented safely when it could be interpreted as the start of an entity." },
      { question: "Does the decoder execute HTML?", answer: "No. The tool reads text content from a parsed document; it does not run scripts. Still, review decoded output before placing it in a live page." }
    ],
    related: [{ label: "HTML Formatter", href: "/html-formatter" }, { label: "HTML to Markdown", href: "/html-to-markdown-converter" }, { label: "URL Encoder / Decoder", href: "/url-encoder-decoder" }]
  },
  "timestamp": {
    title: "Unix Timestamp Converter: seconds, milliseconds and UTC",
    intro: "A Unix timestamp represents elapsed time from the Unix epoch, 1970-01-01 00:00:00 UTC. This converter accepts a numeric timestamp in seconds or milliseconds and displays the corresponding date and time in UTC.",
    sections: [
      { heading: "Seconds and milliseconds", paragraphs: ["Many Unix timestamps are expressed in seconds, while JavaScript Date values and many APIs use milliseconds. A seconds value is roughly ten digits for current dates; a milliseconds value is roughly thirteen digits. The unit selector is important because the same number interpreted in different units represents a very different date.", "The tool returns an ISO-style UTC value. UTC is not the same as your device's local time zone."] },
      { heading: "How to convert a timestamp", steps: ["Copy the numeric timestamp from the API, log or database.", "Choose Seconds or Milliseconds to match the source system.", "Read the converted UTC date and time.", "Check the source documentation to confirm the unit and whether fractional values are allowed.", "Convert to local time separately when you need to display the value to a user in a particular region."] },
      { heading: "Common mistakes", bullets: ["Treating milliseconds as seconds can produce a date far outside the intended range.", "Forgetting that Unix time is based on UTC can create an apparent time-zone offset.", "Confusing a timestamp with a formatted date string.", "Assuming every system handles leap seconds or sub-millisecond precision identically."] }
    ],
    faqs: [
      { question: "What is the Unix epoch?", answer: "It is 1970-01-01 00:00:00 UTC, the reference point from which Unix time is commonly counted." },
      { question: "How can I tell seconds from milliseconds?", answer: "Current timestamps are commonly around ten digits in seconds or thirteen digits in milliseconds, but check the source system instead of relying only on digit count." },
      { question: "Why is the result different from my local clock?", answer: "The output is UTC. Your local time may be ahead of or behind UTC depending on the time zone and daylight-saving rules." },
      { question: "Does this tool read my computer time?", answer: "The converter reads the timestamp you enter. The page may also display the current Unix time from your device clock as a reference." }
    ],
    related: [{ label: "URL Parser", href: "/url-parser" }, { label: "JSON Formatter", href: "/json-formatter" }, { label: "Cron Expression Generator", href: "/cron-expression-generator" }]
  },
  "slug": {
    title: "URL Slug Generator: create readable and consistent page paths",
    intro: "A URL slug is the readable path segment that often follows a website domain. A good slug helps people understand what a page is about, but a slug alone does not make a page useful or guarantee search rankings.",
    sections: [
      { heading: "How this generator transforms text", paragraphs: ["The tool normalizes Unicode text, removes combining accent marks, converts ampersands to the word and, replaces groups of non-letter/non-number characters with a separator, and trims repeated separators from the ends. You can choose lowercase output and hyphen or underscore separators.", "The current generator keeps Latin letters and numbers. Some scripts and language-specific characters may not be preserved by this ASCII-focused transformation. Review non-English titles manually."] },
      { heading: "How to generate a slug", steps: ["Enter the page title or phrase.", "Choose lowercase output when you want consistent lowercase URLs.", "Select hyphens or underscores as the separator.", "Review the generated slug for missing words, unexpected character removal and meaning.", "Before changing a live URL, set up an appropriate redirect from the old URL and update internal links and canonical tags."] },
      { heading: "Slug quality checklist", bullets: ["Keep the path readable and specific to the page.", "Remove filler words only when the result remains clear.", "Avoid repeated keywords and unnecessary dates.", "Use a stable slug when a page is already published and linked.", "Do not rely on the slug to describe content that the page does not actually provide."] }
    ],
    faqs: [
      { question: "Do URL slugs improve SEO?", answer: "Readable URLs can help people understand a page, but a slug alone does not guarantee rankings. Page quality, relevance, links and many other signals matter." },
      { question: "Should I use hyphens or underscores?", answer: "Hyphens are commonly used to separate words in readable web URLs. Choose a consistent site-wide convention." },
      { question: "Can I change an existing URL slug?", answer: "You can, but changing a live URL can break links. Add a suitable permanent redirect, update internal links and check canonical and sitemap references." },
      { question: "Why are some non-English letters removed?", answer: "This generator currently creates Latin-letter-and-number slugs. Review output for languages and scripts that need a Unicode or transliteration strategy." }
    ],
    related: [{ label: "URL Parser", href: "/url-parser" }, { label: "URL Encoder / Decoder", href: "/url-encoder-decoder" }, { label: "Meta Tag Generator", href: "/meta-tag-generator" }]
  },
  "lorem": {
    title: "Lorem Ipsum Generator: placeholder text for layout testing",
    intro: "Lorem Ipsum is conventional placeholder text used to test the appearance of a layout before final copy is ready. It is not real product information, user research or publishable page content.",
    sections: [
      { heading: "What this generator creates", paragraphs: ["Choose whether you want a number of paragraphs or a specific number of words. The generator builds text from a repeating sample sentence and varies paragraph lengths slightly.", "The output is deterministic placeholder copy, not a random language model and not meaningful writing. Use it to test spacing, typography and text flow only."] },
      { heading: "How to use it", steps: ["Choose Paragraphs or Words.", "Enter the required count within the tool's available range.", "Review the generated text in the result area.", "Copy it into a draft layout or prototype.", "Replace placeholder text with accurate final copy before publishing."] },
      { heading: "Good and bad uses", bullets: ["Good: checking whether card layouts, content columns and headings work with realistic text volume.", "Good: testing line wrapping and paragraph spacing in a prototype.", "Bad: publishing Lorem Ipsum as final page content.", "Bad: using placeholder copy to satisfy search engine content requirements.", "Bad: evaluating conversion messaging or user comprehension with meaningless words."] }
    ],
    faqs: [
      { question: "Is Lorem Ipsum real Latin content for my website?", answer: "It is conventional placeholder text and should not be treated as final editorial content." },
      { question: "Can I generate an exact number of words?", answer: "The tool provides a word-count mode with a bounded number of words. Review the resulting count before using it in a test." },
      { question: "Will placeholder content help SEO?", answer: "No. Replace it with original, useful content that accurately describes the page and helps visitors complete their task." }
    ],
    related: [{ label: "Word Counter", href: "/word-counter" }, { label: "Markdown Previewer", href: "/markdown-preview" }, { label: "Text Compare", href: "/text-compare" }]
  },
  "line-sorter": {
    title: "Text Line Sorter: alphabetic and numeric ordering",
    intro: "A line sorter rearranges each line of plain text into ascending or descending order. This tool offers A-to-Z and Z-to-A sorting, with an option to ignore letter case while comparing lines.",
    sections: [
      { heading: "How sorting works", paragraphs: ["The input is treated as a list of lines. The selected order determines whether the lines are returned in ascending or descending comparison order. The ignore-case option changes letter-case comparison; it does not turn the list into a numeric spreadsheet sort.", "If your list contains mixed numbers, dates or identifiers, check the expected comparison order. Text sorting can place values differently from a natural-number or date-aware sort."] },
      { heading: "How to sort lines", steps: ["Paste one item per line.", "Choose ascending or descending order.", "Enable Ignore letter case if uppercase and lowercase should be compared without case distinctions.", "Review the sorted output, especially when values contain numbers, punctuation or mixed scripts.", "Copy the result into your document or data-cleaning workflow."] },
      { heading: "When to use a different sort", bullets: ["Use a spreadsheet for multi-column records where rows must stay together.", "Use a numeric sort for values such as 2, 10 and 100 when natural numeric order matters.", "Use a date-aware sort for timestamps and formatted dates.", "Keep a copy of the original when line order carries meaning."] }
    ],
    faqs: [
      { question: "Does it sort numbers numerically?", answer: "The tool sorts text lines. Text comparison may not match numeric order for values such as 2 and 10. Use a numeric-aware tool for numerical data." },
      { question: "Does ignore case change the original text?", answer: "The option controls comparison. It is not a request to convert every line to lowercase." },
      { question: "Can I sort CSV rows with this tool?", answer: "Use a CSV-aware spreadsheet or CSV tool when columns belong together. A line sorter treats each line as plain text and does not understand row/column structure." }
    ],
    related: [{ label: "Duplicate Line Remover", href: "/duplicate-line-remover" }, { label: "Text Line Reverser", href: "/text-line-reverser" }, { label: "CSV Cleaner", href: "/csv-cleaner" }]
  },
  "duplicate-lines": {
    title: "Duplicate Line Remover: compare text lines and keep unique entries",
    intro: "A duplicate-line remover scans a list of text lines and removes repeated entries. This tool can optionally ignore letter case, trim surrounding spaces and remove empty lines so you can choose what counts as a duplicate.",
    sections: [
      { heading: "What counts as a duplicate", paragraphs: ["By default, the tool offers controls to treat uppercase/lowercase versions as duplicates, trim spaces around each line and remove empty lines. These options change how lines are compared and which lines remain.", "The cleaner keeps the first occurrence and removes later duplicates. If line order matters, remember that the first matching line is the one retained."] },
      { heading: "How to remove duplicates", steps: ["Paste one entry per line.", "Choose whether uppercase and lowercase variants count as the same entry.", "Choose whether to trim spaces around each line.", "Choose whether empty lines should be removed.", "Review the result and compare it with the original before copying."] },
      { heading: "Data-quality tips", bullets: ["Normalize punctuation and spelling separately when those differences should count as duplicates.", "For email addresses, IDs or account codes, use the correct case-sensitivity rule for that data.", "Use a CSV-aware deduplication tool when duplicates must be detected across selected columns rather than whole lines.", "Keep a source copy if you may need to restore removed entries."] }
    ],
    faqs: [
      { question: "Does it keep the first duplicate?", answer: "Yes. The tool retains the first occurrence and removes later matching lines." },
      { question: "Can I make the comparison case-insensitive?", answer: "Yes. Enable the option that treats uppercase and lowercase as duplicates." },
      { question: "Does it remove blank lines automatically?", answer: "Only when the Remove empty lines option is enabled." },
      { question: "Can it deduplicate spreadsheet rows?", answer: "It works with whole text lines. For structured CSV data, use a CSV-aware tool that can compare selected columns." }
    ],
    related: [{ label: "Text Line Sorter", href: "/text-line-sorter" }, { label: "Text Compare", href: "/text-compare" }, { label: "CSV Cleaner", href: "/csv-cleaner" }]
  },
  "line-reverser": {
    title: "Text Line Reverser: reverse list order without rewriting each line",
    intro: "A line reverser changes the order of lines in a text block. It is useful for lists, logs and simple pasted text when you want the last line to appear first while preserving the content of each line.",
    sections: [
      { heading: "How line reversal works", paragraphs: ["The tool treats the input as a sequence of lines and reverses that sequence. It does not sort the lines alphabetically, reverse the characters in a line or interpret CSV columns.", "The relative text inside each line is intended to remain as it was. If the input contains blank lines, review how they appear in the output."] },
      { heading: "How to reverse lines", steps: ["Paste the text block into the input area, with one item per line.", "Review the output area after the order is reversed.", "Check the first and last entries to confirm the direction is what you expected.", "Copy the reversed text and paste it into the target document."] },
      { heading: "When this is not the right tool", bullets: ["To reverse characters within words, use a character-reversal function instead.", "To sort lines, use the Text Line Sorter.", "To reverse structured spreadsheet rows, use a spreadsheet or CSV-aware tool.", "Do not reverse log files or chronological records unless you know the intended order."] }
    ],
    faqs: [
      { question: "Does it reverse the letters in each line?", answer: "No. It reverses the order of lines, not the characters inside each line." },
      { question: "Does it sort the text?", answer: "No. Reversing keeps the existing order but reads it from bottom to top. Sorting uses alphabetical or numeric comparison." },
      { question: "Can I use it for CSV files?", answer: "It treats the input as plain text lines. Use a CSV-aware tool when records contain quoted line breaks or structured columns." }
    ],
    related: [{ label: "Text Line Sorter", href: "/text-line-sorter" }, { label: "Duplicate Line Remover", href: "/duplicate-line-remover" }, { label: "Text Compare", href: "/text-compare" }]
  },
  "yaml-validator": {
    title: "YAML Validator: indentation, quoting and schema checks",
    intro: "YAML is a whitespace-sensitive data serialization format used for configuration files and structured data. This PicToSpec checker looks for a limited set of common syntax mistakes; it is not a complete YAML 1.2 parser or an application-specific schema validator.",
    sections: [
      { heading: "What this checker looks for", paragraphs: ["The current checker focuses on common indentation and mapping issues, including tabs, unclosed quotes and duplicate mapping keys in supported patterns. It reports potential issues in the text you enter.", "A clean result means the checker did not find the issues it knows how to detect. It does not prove that every YAML feature is valid or that the application consuming the file will accept it."] },
      { heading: "How to check a YAML file", steps: ["Paste YAML from the configuration file or load the example.", "Review every warning and compare it with the surrounding indentation and key/value structure.", "Use spaces rather than tab characters for indentation.", "Check quoted values, colons, list markers and nested mappings.", "Run the corrected file through a full YAML parser and the target application's validation tool before deployment."] },
      { heading: "Common YAML pitfalls", bullets: ["Indentation determines nesting; child values must align consistently.", "Tabs should not be used for indentation.", "A colon followed by a space often separates a mapping key from its value.", "Strings that resemble booleans, numbers, dates or null may need explicit quotes.", "Repeated mapping keys are confusing and may be rejected or interpreted differently by parsers.", "Application schemas can require fields and types beyond YAML syntax."] },
      { heading: "Validate for the target system", paragraphs: ["A file can be valid YAML and still be an invalid Kubernetes manifest, CI workflow, Docker Compose file or application configuration. Use the parser and schema supported by the specific application and version that will load the file."] }
    ],
    faqs: [
      { question: "Does this check all YAML 1.2 syntax?", answer: "No. It is a lightweight checker for common issues such as indentation and duplicate mapping keys. Use a full YAML 1.2 parser for complete validation." },
      { question: "Why does indentation matter in YAML?", answer: "Indentation represents nested structures such as mappings and lists. Inconsistent indentation can change the data structure or make the file invalid." },
      { question: "Does valid YAML mean my Kubernetes file is valid?", answer: "No. Kubernetes also validates resource kinds, API versions, field names and values against its API schema." },
      { question: "Can YAML use tabs?", answer: "YAML indentation should use spaces. Tabs used for indentation can make the document invalid or behave differently from what you intended." }
    ],
    related: [{ label: "JSON to YAML Converter", href: "/json-to-yaml-converter" }, { label: "JSON Validator", href: "/json-validator" }, { label: "XML Formatter", href: "/xml-formatter" }]
  },
  "svg-to-png-converter": {
    title: "SVG to PNG or JPG: rasterize vector artwork safely",
    intro: "SVG is a vector image format described with XML-based markup. Rasterizing it to PNG or JPG creates a pixel image that can be used in applications that do not accept SVG. This tool converts pasted SVG markup in your browser after applying a safety filter.",
    sections: [
      { heading: "What the converter does", paragraphs: ["Paste SVG markup, choose PNG or JPG and convert it to a raster image download. The converter checks the SVG source with a safety routine before it creates an image blob and draws it onto a browser canvas.", "The output is no longer a scalable vector document. PNG is suitable when you want to retain transparent pixels; JPG is a raster photo format and does not support transparency."] },
      { heading: "How to convert SVG", steps: ["Open the original SVG file in a text editor or design tool and copy its markup.", "Paste the complete SVG source into the input field, including its root svg element and viewBox or dimensions.", "Choose PNG or JPG as the output format.", "Select Convert and download, then open the result to check the artwork and its edges.", "Use the raster output only where a pixel image is required; keep the original SVG for future scaling and edits."] },
      { heading: "Why some SVG files are rejected", bullets: ["SVG can contain scripts, embedded HTML and references to external resources; the safety filter rejects active or externally linked content.", "Complex filters, fonts or unsupported features may render differently from a full design application.", "An SVG without useful dimensions or a viewBox may not rasterize as expected.", "The browser creates a raster canvas; output resolution depends on source dimensions and the converter's canvas sizing behaviour."] },
      { heading: "Choosing PNG or JPG", paragraphs: ["Choose PNG for logos, icons, text-heavy graphics or artwork that needs transparency and sharp edges. Choose JPG only when a solid background and lossy compression are acceptable.", "Rasterization does not preserve SVG paths, layers or editability. Keep the original vector file if you may need to recolour or resize the design later."] }
    ],
    faqs: [
      { question: "Can I upload an SVG file directly?", answer: "The current tool accepts pasted SVG markup. Copy the markup from the SVG file into the input field." },
      { question: "Why was my SVG blocked?", answer: "SVG markup can contain active scripts, embedded HTML or links to external resources. The safety filter rejects those patterns before rendering." },
      { question: "Is PNG or JPG better for a logo?", answer: "PNG is usually the better raster choice for logos with transparency or sharp edges. Keep SVG as the master file when you need scalable vector artwork." },
      { question: "Does the conversion run on a server?", answer: "The SVG is filtered and rasterized in your browser. The source markup is not uploaded to a PicToSpec image-processing server." }
    ],
    related: [{ label: "ICO & Favicon Generator", href: "/favicon-generator" }, { label: "Image Converter", href: "/image-converter" }, { label: "Image Color Picker", href: "/image-color-picker" }]
  },
  "favicon-generator": {
    title: "Favicon Generator: create a PNG-backed ICO file",
    intro: "A favicon is a small site icon shown in browser tabs, bookmarks and other browser interfaces. This tool creates a single 256 × 256 PNG-backed ICO entry from an uploaded image. It is a useful starting asset, not a complete multi-size favicon package.",
    sections: [
      { heading: "What the generator creates", paragraphs: ["Upload a JPG, PNG or WebP image and the tool fits it inside a 256 × 256 transparent canvas. It keeps the full image visible rather than cropping it to a square, then packages the PNG pixels as a Windows-compatible ICO file.", "The current output is one 256-pixel PNG-backed ICO entry. For wider website compatibility, also publish separate 16 × 16, 32 × 32 and 48 × 48 PNG icons and configure the relevant link tags in your page head."] },
      { heading: "How to generate a favicon", steps: ["Prepare a clear square logo or symbol with enough resolution and simple details.", "Upload a JPG, PNG or WebP image smaller than 25 MB.", "Review the preview and make sure fitting the image within a square does not make it too small.", "Select Generate favicon.ico and download the file.", "Keep the ICO at your website root or another chosen public path, and configure the correct icon links in your website metadata."] },
      { heading: "Design tips for small icons", bullets: ["Prefer a simple symbol that remains recognizable at small sizes.", "Avoid tiny text, thin details and busy backgrounds.", "Use enough contrast between the icon and the browser surface.", "Check the favicon at 16 × 16 and 32 × 32 sizes; details visible in a large preview may disappear at tab size.", "Keep a source logo so you can generate dedicated sizes later."] },
      { heading: "ICO file versus favicon package", paragraphs: ["An ICO file can contain multiple image entries at different dimensions, but this tool currently creates a single 256 × 256 PNG-backed entry. A production website can publish a set of PNG assets and an ICO fallback, then reference them using appropriate icon elements in the document head.", "After publishing, test the icon on the live site and allow for browser caching. A favicon may not update immediately in every browser."] }
    ],
    faqs: [
      { question: "Does this create 16, 32 and 48 pixel icons automatically?", answer: "No. The current generator creates one 256 × 256 PNG-backed ICO entry. Create separate 16, 32 and 48 pixel PNG assets for broader compatibility." },
      { question: "Does the tool crop my image into a square?", answer: "No. It fits the full image inside a 256 × 256 transparent canvas, so a landscape or portrait source may have transparent space around it." },
      { question: "Can I use a JPG as a favicon source?", answer: "Yes. JPG, PNG and WebP are accepted. The tool converts the fitted canvas to PNG-backed ICO." },
      { question: "Why does my browser still show the old favicon?", answer: "Browsers cache favicon files. Check that the published URL and page metadata point to the new asset, then refresh or clear the relevant browser cache." }
    ],
    related: [{ label: "SVG to PNG / JPG Converter", href: "/svg-to-png-converter" }, { label: "Image Converter", href: "/image-converter" }, { label: "Meta Tag Generator", href: "/meta-tag-generator" }]
  },
};

export default function ToolKnowledgeGuide({ tool }: { tool: keyof typeof guides }) {
  const guide = guides[tool];
  if (!guide) return null;
  return (
    <section className="seo-page tool-content" aria-label={guide.title} style={{ maxWidth: 980, margin: "32px auto 76px", padding: "28px 22px", border: "1px solid #e3ebe5", borderRadius: 16, background: "#fff", color: "#26382e" }}>
      <p className="kicker">PRACTICAL TOOL GUIDE</p>
      <h2>{guide.title}</h2>
      <p className="lead">{guide.intro}</p>
      {guide.sections.map((section) => (
        <section key={section.heading} style={{ marginTop: 26 }}>
          <h3>{section.heading}</h3>
          {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {section.steps ? <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol> : null}
          {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
          {section.example ? <pre style={{ maxWidth: "100%", overflowX: "auto", padding: 16, borderRadius: 10, background: "#f4f8f5", color: "#173b2d", fontSize: 13, lineHeight: 1.65, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}><code>{section.example}</code></pre> : null}
          {section.note ? <p className="note">{section.note}</p> : null}
        </section>
      ))}
      <section style={{ marginTop: 28 }}>
        <h3>Frequently asked questions</h3>
        {guide.faqs.map((faq) => (
          <details key={faq.question} style={{ margin: "10px 0", padding: "12px 14px", border: "1px solid #e2eae4", borderRadius: 10, background: "#fbfdfb" }}>
            <summary style={{ cursor: "pointer", fontWeight: 750 }}>{faq.question}</summary>
            <p>{faq.answer}</p>
          </details>
        ))}
      </section>
      {guide.related?.length ? <section style={{ marginTop: 28 }}>
        <h3>Related PicToSpec tools</h3>
        <ul>{guide.related.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul>
      </section> : null}
    </section>
  );
}

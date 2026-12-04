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
    title: "SVG to PNG Converter: convert SVG markup to PNG or JPG online",
    intro: "Use this free SVG to PNG converter to turn pasted SVG code into a downloadable PNG or JPG image. SVG artwork is vector-based, so it can scale without the same pixel grid as a raster image. PicToSpec rasterizes the markup in your browser after checking it for active or externally linked content. This page accepts SVG markup pasted into the editor, not a direct SVG file upload.",
    sections: [
      { heading: "What this SVG to PNG converter does", paragraphs: ["The tool reads a complete SVG document pasted into the text area, checks the markup, creates a temporary SVG image and draws it onto a browser canvas. You can then download the raster result as PNG or JPG. This is useful when a website, form, app or editing workflow needs a pixel image rather than an SVG vector file.", "The conversion is one-way rasterization: PNG and JPG contain pixels, not editable SVG paths, layers or vector shapes. Keep the original SVG if you may need to resize it for another purpose or edit its artwork later."] },
      { heading: "How to convert SVG code to PNG online", steps: ["Open the SVG source file in a text editor or design application and copy the complete SVG markup. Include the opening and closing svg elements, namespace declaration and any viewBox or width and height values.", "Open the PicToSpec SVG to PNG converter and paste the markup into the SVG field. The source text must be a valid SVG document and smaller than 5 MB.", "Choose PNG when you need transparency or JPG when a non-transparent raster image is acceptable.", "Select Convert and download. Wait for the browser to finish rendering the artwork.", "Open the downloaded PNG or JPG and inspect its dimensions, transparency, text, edges and effects before using it in a website or document."] },
      { heading: "How SVG becomes a PNG or JPG image", paragraphs: ["SVG stores shapes, paths, text and other drawing instructions rather than a fixed grid of pixels. During conversion, the browser renders those instructions and the canvas exports a raster image. The output dimensions are based on the SVG's rendered dimensions; this converter does not provide a custom width or height field.", "To limit memory use, the canvas does not exceed 4096 pixels on its longest edge. Very large SVG renderings are scaled down proportionally to fit that limit; the tool does not enlarge a small SVG to a custom high-resolution size. If an exact export size is required, use a vector editor or a rasterization tool with explicit dimensions."] },
      { heading: "SVG safety checks and accepted markup", paragraphs: ["SVG is XML-based and can contain more than visible shapes. It may include scripts, embedded HTML, event handlers and references to other files. Before rendering, PicToSpec parses and filters the pasted markup in the browser.", "The safety filter rejects document type and custom entity declarations; script, foreignObject, iframe, object and embed elements; event-handler attributes; javascript, vbscript and HTML data URLs; and external href resources. Local fragment references that begin with # are allowed. These checks are intended to block active or externally loaded content, not to certify that every SVG is harmless or visually identical in every browser."] },
      { heading: "Choose PNG or JPG for the converted image", bullets: ["PNG is usually the better choice for logos, icons, diagrams, interface graphics and artwork that needs transparent pixels or crisp edges.", "JPG is useful when the destination requires JPEG or when a solid-background photo-style image is acceptable. JPG cannot preserve transparency.", "Neither format keeps vector editability. Keep the original SVG as your scalable master file.", "Converting SVG to PNG does not automatically optimize the file for a small KB upload limit. Check the exported file size and use an image compressor if needed."] },
      { heading: "Why an SVG may fail or look different after conversion", bullets: ["Invalid or incomplete markup: make sure you copied the complete SVG document, not only a path or group fragment.", "Unsupported or complex effects: browser rendering can differ from a specialist design application, especially for advanced filters, fonts and unusual SVG features.", "External image or font links: the safety filter rejects external href resources, so linked artwork will not be loaded.", "Unexpected dimensions: add suitable width and height or a viewBox to the source SVG when its intended drawing area is unclear.", "Small or blurry output: the canvas uses the SVG's rendered dimensions and a 4096-pixel longest-edge limit; it does not offer a custom pixel-size control."] }
    ],
    faqs: [
      { question: "Can I upload an SVG file directly?", answer: "No. This page currently accepts pasted SVG markup. Open the SVG file in a text editor or design application, copy the complete SVG source and paste it into the converter." },
      { question: "How do I convert SVG code to PNG?", answer: "Copy the complete SVG markup, paste it into the SVG field, select PNG and choose Convert and download. The browser renders the SVG and creates a PNG file." },
      { question: "Can I convert SVG to JPG online?", answer: "Yes. Paste valid SVG markup and select JPG as the output format. JPG does not preserve transparent pixels, so inspect the exported background before using it." },
      { question: "Does the SVG to PNG converter preserve transparency?", answer: "PNG can preserve transparent areas in the SVG artwork. JPG cannot store transparency, so choose PNG when a transparent background is important." },
      { question: "Can I choose an exact PNG width and height?", answer: "No. The current tool uses the SVG's rendered dimensions and caps the canvas at 4096 pixels on its longest edge. It does not include custom output width or height controls." },
      { question: "Why was my SVG code blocked?", answer: "The safety filter rejects scripts, embedded HTML, event-handler attributes, unsafe URL schemes, document type or entity declarations, and external resource links. Remove those elements or references from a trusted source SVG and try again." },
      { question: "Does converting SVG to PNG keep it editable?", answer: "No. PNG and JPG are raster formats made of pixels. Keep the original SVG to retain scalable vector shapes and editability." },
      { question: "Is my SVG uploaded to a server?", answer: "The markup is filtered and rendered in your browser. It is not sent to a PicToSpec image-processing server. Browser memory and device performance can still affect large or complex SVG files." }
    ],
    related: [{ label: "ICO & Favicon Generator", href: "/favicon-generator" }, { label: "Image Converter", href: "/image-converter" }, { label: "Image Compressor", href: "/image-compressor" }, { label: "Image Color Picker", href: "/image-color-picker" }]
  },

  "favicon-generator": {
    title: "Favicon Generator: create favicon.ico from a PNG, JPG or WebP image",
    intro: "Use this free favicon generator to turn a PNG, JPG or WebP logo into a downloadable favicon.ico file. The browser fits the image inside a transparent 256 × 256 square and packages it as one PNG-backed ICO entry. The tool is designed for creating a favicon from an image; it does not generate a complete multi-size favicon kit or upload-ready website manifest.",
    sections: [
      { heading: "What this online favicon generator creates", paragraphs: ["A favicon is a small site icon shown in browser tabs, bookmarks and other browser interfaces. PicToSpec accepts a PNG, JPG or WebP source image and creates a 256 × 256 PNG-backed favicon.ico file in your browser.", "The output contains one 256-pixel image entry. It is not a multi-resolution ICO containing separate 16 × 16, 32 × 32 and 48 × 48 images, and it does not create Apple touch icons, Android icons, a web manifest or a ZIP package."] },
      { heading: "How to create a favicon.ico from an image", steps: ["Prepare a clear logo or symbol. A simple square design with enough contrast usually works better at tiny browser-tab sizes.", "Choose a PNG, JPG or WebP image up to 25 MB. SVG files and other formats are not accepted by this upload field.", "Review the source preview. The generator fits the complete image inside a 256 × 256 transparent square; it does not crop a wide or tall image to fill the square.", "Select Generate favicon.ico and download the resulting ICO file.", "Keep a copy of the source logo and test the ICO in the browsers and website setup where you plan to use it."] },
      { heading: "How to add favicon.ico to a website", steps: ["Upload the downloaded favicon.ico file to the public root folder of your website, or note the exact public path where you stored it.", "Add a favicon link inside the head section of your website HTML. Change the href if your icon is stored somewhere other than the site root.", "Publish the page and icon file, then open the website in a browser to check the tab icon.", "If the old icon remains visible, check the file path and allow for browser caching. Test in a private window or clear the relevant cache before assuming the new file is broken."], example: '<link rel="icon" href="/favicon.ico" type="image/x-icon">', note: "The example assumes the favicon.ico file is available at the root of your website. Use the correct public path for your hosting setup." },
      { heading: "Image formats, square fitting and transparent space", paragraphs: ["The upload accepts PNG, JPEG/JPG and WebP images. The tool converts the source to canvas pixels, scales it to fit within 256 × 256 without cropping, centres it and leaves any unused area transparent. A landscape logo may therefore look smaller than a square logo because the full width must fit inside the canvas.", "For a favicon that remains recognizable at 16 × 16 or 32 × 32 display sizes, use a simple mark, avoid tiny text and thin lines, and place the important symbol near the centre. Check the actual small-size appearance rather than judging it only from the large preview."] },
      { heading: "A single favicon.ico versus a complete favicon package", paragraphs: ["An ICO container can hold several image sizes, but PicToSpec currently creates one 256 × 256 PNG-backed entry. A broader website icon setup may also include separate PNG files such as 16 × 16, 32 × 32 and 48 × 48, an Apple touch icon, Android or PWA icons, and a web app manifest.", "This generator does not create those additional files or write HTML into your website. Add any extra sizes with an image editor or image resizer, publish them, and configure the matching icon links in your site's document head."] },
      { heading: "Favicon design and troubleshooting tips", bullets: ["Use a simple, high-contrast logo or symbol that can still be recognized when reduced.", "Start with a square image when possible; a wide or tall image is fitted with transparent space rather than cropped.", "If the icon appears tiny, create a square source with less empty margin around the logo and generate it again.", "If a browser still shows an old favicon, verify the public file URL and HTML link, then account for browser cache.", "If your source logo is SVG, convert its markup to PNG first with the SVG to PNG converter, then use that PNG as the favicon source.", "Do not assume one ICO file covers every device icon requirement; check the icon formats needed by your site's target browsers and platforms."] }
    ],
    faqs: [
      { question: "How do I create a favicon.ico online from a PNG image?", answer: "Choose the PNG image, review the square-fit preview and select Generate favicon.ico. The browser creates a single 256 × 256 PNG-backed ICO file for download." },
      { question: "Which image formats does the favicon generator accept?", answer: "The upload accepts PNG, JPG/JPEG and WebP images up to 25 MB. SVG files are not accepted directly." },
      { question: "Does this favicon maker create 16 × 16, 32 × 32 and 48 × 48 icons?", answer: "No. It creates one 256 × 256 PNG-backed ICO entry. For a complete icon set, publish separate PNG sizes and any Apple, Android or PWA assets your website needs." },
      { question: "Will the generator crop my image into a square?", answer: "No. It scales the complete image to fit inside a transparent 256 × 256 square and centres it. A landscape or portrait source can have transparent space around it." },
      { question: "How do I add favicon.ico to my HTML website?", answer: "Place the downloaded file at your website root and add a link element inside the document head, such as <link rel=\"icon\" href=\"/favicon.ico\" type=\"image/x-icon\">. Update the path if the file is stored elsewhere." },
      { question: "Can I use an SVG logo to make a favicon?", answer: "Not directly in this upload field. Convert the SVG markup to PNG with PicToSpec's SVG to PNG converter, then upload the PNG here." },
      { question: "Why is my new favicon not showing in the browser tab?", answer: "Check that the ICO file is published at the path used by your page's icon link. Browsers cache favicons, so test in a private window or clear the relevant browser cache." },
      { question: "Are my logo and favicon source image uploaded?", answer: "The image is processed locally in your browser and is not sent to a PicToSpec image-processing server." }
    ],
    related: [{ label: "SVG to PNG / JPG Converter", href: "/svg-to-png-converter" }, { label: "Image Converter", href: "/image-converter" }, { label: "Image Resizer", href: "/image-resizer" }, { label: "Image Compressor", href: "/image-compressor" }]
  },

  "csv-json-converter": {
    title: "CSV to JSON and JSON to CSV Converter: practical data conversion guide",
    intro: "CSV and JSON are common ways to exchange structured data, but they represent information differently. CSV stores a table as rows and columns; JSON can represent arrays, objects and nested values. PicToSpec supports both directions in the browser. Use the CSV to JSON mode for a header row and consistent records, or JSON to CSV for an array of objects.",
    sections: [
      { heading: "Choose the correct conversion direction", paragraphs: ["CSV to JSON is useful when a spreadsheet export needs to become records for an API, script or application. The first CSV row supplies property names, and each later row becomes one JSON object. JSON to CSV is useful when an array of records needs to be opened in spreadsheet software or imported into a tabular system.", "The two directions are not perfectly reversible for every dataset. CSV has no built-in data types or nested object model, while JSON can represent values that do not fit neatly into a flat table."] },
      { heading: "How CSV becomes JSON objects", steps: ["Choose CSV to JSON mode.", "Paste CSV text with a header row followed by at least one data row.", "Check that the selected delimiter matches the file and that every row has the same number of columns.", "Convert and inspect the generated array of objects.", "Check property names and string values before sending the JSON to an API or application."], example: "name,city,postal_code\nAsha,Delhi,011001\nRavi,Mumbai,400001", note: "The first row becomes the object keys. Values such as 011001 remain strings; this converter does not guess numbers, dates or booleans." },
      { heading: "How JSON becomes CSV", steps: ["Choose JSON to CSV mode.", "Paste a JSON array whose items are objects.", "Choose the delimiter and review the spreadsheet-safety setting.", "Convert the data and inspect the header row, empty cells and nested values.", "Copy or download the CSV, then test it in the destination spreadsheet or import workflow."], example: '[{ "name": "Asha", "city": "Delhi" }, { "name": "Ravi", "city": "Mumbai" }]', note: "The converter creates columns from the object keys found across the array. If flattening is enabled, nested object paths are represented with dot-separated names." },
      { heading: "CSV quoting, delimiters and row consistency", bullets: ["Fields containing a comma, delimiter, quote or line break should be enclosed in double quotes.", "A literal double quote inside a quoted field is written twice.", "The CSV parser handles quoted commas, escaped double quotes and line breaks inside quoted fields.", "For CSV to JSON, duplicate or empty column headings are normalized only for empty names; duplicate names are rejected to prevent property collisions.", "Each CSV data row must have the same number of fields as the header row.", "Select the delimiter that actually separates fields; a semicolon-separated export should not be parsed as comma-separated data."] },
      { heading: "Data types, blanks and nested values", paragraphs: ["CSV does not define whether 42 is a number, a date, an identifier or text. CSV to JSON therefore keeps cell values as strings, including numeric-looking values and leading zeros. Convert types deliberately in the receiving application when you know the field meaning.", "During JSON to CSV conversion, null and missing values become empty cells. Primitive values become text. Nested objects can be represented as JSON text in a cell or flattened into dot-separated columns when the option is enabled. Arrays and nested structures should be reviewed because a flat CSV cannot preserve every JSON relationship."] },
      { heading: "Spreadsheet formula safety", paragraphs: ["A CSV cell beginning with characters such as =, +, - or @ may be interpreted as a formula by spreadsheet software. The converter's spreadsheet-safe option prefixes formula-like values with an apostrophe. This is a defensive measure, not a universal guarantee across every spreadsheet program or import path.", "Keep the safety option enabled for data from unknown sources. If a downstream system needs exact original values, understand its CSV import behaviour before disabling protection. Never treat CSV as a trusted executable format."] },
      { heading: "Common conversion errors and fixes", bullets: ["A row has a different number of columns: check missing delimiters, extra delimiters and quoted commas.", "A quoted field is not closed: add the matching closing quote and check doubled quotes inside the field.", "Duplicate headers: rename repeated column names so every JSON property is unique.", "JSON is not an array of objects: wrap records in an array and ensure each item is an object.", "Unexpected nested output: choose whether flattening is appropriate and inspect the resulting column names.", "Characters appear incorrectly: save the source as UTF-8 and check how the receiving application imports the file."] },
      { heading: "Privacy, file handling and limitations", paragraphs: ["Conversion runs in the browser; the page does not need to upload the text to a PicToSpec conversion server. Still, avoid pasting passwords, API tokens or confidential customer information on a shared or compromised device.", "This is a focused CSV/JSON converter, not a full spreadsheet application or schema mapper. It does not infer reliable business data types, validate records against an API schema, preserve spreadsheet formatting or guarantee that a third-party import will interpret every value identically. Keep an untouched source copy and verify important exports."] }
    ],
    faqs: [
      { question: "Does CSV to JSON convert numbers into numbers?", answer: "No. CSV cells become strings. Convert numeric, date or boolean fields deliberately in the application that consumes the JSON." },
      { question: "Can quoted CSV fields contain commas or line breaks?", answer: "Yes. The parser supports quoted commas, escaped double quotes and line breaks inside quoted fields." },
      { question: "Why must CSV headers be unique?", answer: "Each header becomes a JSON object property. Duplicate names would overwrite or ambiguously map values, so the converter asks you to rename them." },
      { question: "Can I convert nested JSON to CSV?", answer: "Yes, the JSON-to-CSV mode accepts an array of objects and offers a flatten-nested option. Review the flattened column paths before using the file." },
      { question: "What happens to null values?", answer: "Null and missing JSON properties are represented as empty CSV cells. CSV itself does not distinguish all missing, null and empty-string cases." },
      { question: "Does the converter protect against CSV formula injection?", answer: "It offers a spreadsheet-safe option that prefixes formula-like values with an apostrophe. Keep it enabled for untrusted data, and still review files before opening them." },
      { question: "Can I convert one JSON object instead of an array?", answer: "The JSON-to-CSV mode expects an array of objects. Wrap a single record in square brackets to make a one-item array." },
      { question: "Is my data uploaded?", answer: "The conversion is performed locally in your browser. Avoid using shared devices for confidential records." }
    ],
    related: [{ label: "CSV Cleaner", href: "/csv-cleaner" }, { label: "CSV to Excel Converter", href: "/csv-to-excel-converter" }, { label: "JSON to Excel Converter", href: "/json-to-excel-converter" }, { label: "XML to CSV Converter", href: "/xml-to-csv-converter" }]
  },
  "csv-to-excel-converter": {
    title: "CSV to Excel Converter: create a real XLSX workbook",
    intro: "CSV is plain text arranged in rows and columns. XLSX is Excel's workbook format, packaged as structured XML files. PicToSpec reads pasted CSV data and creates a downloadable XLSX workbook locally in the browser, with a single worksheet and text cells.",
    sections: [
      { heading: "What the converter creates", paragraphs: ["The tool creates an actual .xlsx workbook rather than renaming a CSV file. The workbook contains one worksheet named CSV Export. The first CSV row becomes the worksheet's column headings, and following rows become data rows.", "Every exported value is stored as text. This helps preserve postal codes, long identifiers, date-like strings and values that might otherwise be automatically converted by spreadsheet software. It also means the workbook does not automatically calculate numeric formulas or apply date and currency formats."] },
      { heading: "How to create an Excel workbook", steps: ["Paste CSV text into the input area; the page starts with a small sample that you can replace.", "Select the delimiter used by the data: comma, semicolon or tab.", "Review the validation message and detected number of data rows and columns.", "Fix empty or duplicate headings and malformed CSV before exporting.", "Select Download Excel (.xlsx), then open the workbook in Excel, LibreOffice Calc or a compatible spreadsheet application."] },
      { heading: "Example and leading-zero preservation", example: "name,city,postal_code,amount\nAsha,Delhi,011001,1250.50\nRavi,Mumbai,400001,980", note: "The value 011001 is written as text, so Excel does not remove its leading zero. The amount values are also text until you intentionally convert or format them in Excel." },
      { heading: "Delimiter and header rules", bullets: ["Comma, semicolon and tab delimiters are supported.", "The first row is always treated as the header row.", "Every header must be non-empty after trimming and all headings must be unique.", "Quoted fields can contain delimiters, line breaks and escaped double quotes.", "Rows shorter than the header are padded with empty cells.", "Extra values beyond the header width are ignored by the current export implementation."] },
      { heading: "What is preserved—and what is not", paragraphs: ["The converter preserves cell text, including leading zeros and long IDs, by writing inline string cells. It does not infer numeric or date types, create formulas, add styling, set column widths, create multiple sheets, or preserve the formatting of an existing Excel workbook.", "The output is a simple one-sheet workbook for tabular data. If you need formulas, filters, charts, styles or multiple worksheets, open the generated file in Excel and add those features there."] },
      { heading: "Troubleshooting CSV input", bullets: ["No data rows: include a header row and at least one data row.", "Empty heading: add a column name in the first row.", "Duplicate heading: rename repeated headings so each column has a distinct name.", "Wrong row and column count: choose the correct delimiter and check quoted fields.", "Unexpected blank cells: confirm the source row has the expected number of values.", "Excel does not calculate a value: the workbook intentionally stores cells as text; convert trusted numeric columns in Excel if calculations are required."] },
      { heading: "Privacy and safe handling", paragraphs: ["CSV parsing and XLSX generation happen in the browser. The pasted CSV is not uploaded to a PicToSpec conversion server. The generated workbook is downloaded directly from the browser session.", "For confidential data, use a trusted device and keep the original CSV. After export, inspect important rows and confirm that the receiving spreadsheet application displays identifiers and text exactly as expected."] }
    ],
    faqs: [
      { question: "Is this a real Excel XLSX file?", answer: "Yes. The converter creates an XLSX workbook package with a workbook definition and one worksheet; it is not a CSV file with an .xlsx extension." },
      { question: "Will leading zeros in postal codes be preserved?", answer: "Yes. Cells are written as text, so a value such as 011001 remains 011001." },
      { question: "Can I choose comma, semicolon or tab?", answer: "Yes. Select the delimiter that separates the fields in your CSV input." },
      { question: "Does the tool create formulas or number formats?", answer: "No. Values are stored as text to preserve the original cell content. Add formulas and formatting in Excel if required." },
      { question: "Can it convert an uploaded CSV file?", answer: "The current page accepts pasted CSV text in its editor. Open your CSV file, copy its contents and paste them into the input area." },
      { question: "Does the workbook contain multiple sheets?", answer: "No. The generated workbook contains one worksheet named CSV Export." },
      { question: "Is my CSV uploaded to a server?", answer: "No. Parsing and workbook generation run locally in your browser." }
    ],
    related: [{ label: "CSV to JSON Converter", href: "/csv-json-converter" }, { label: "CSV Cleaner", href: "/csv-cleaner" }, { label: "JSON to Excel Converter", href: "/json-to-excel-converter" }]
  },
  "csv-cleaner": {
    title: "CSV Cleaner: trim cells, remove blank rows and deduplicate records",
    intro: "A CSV cleaner helps prepare a plain-text table before importing it into a spreadsheet, database or reporting workflow. PicToSpec can trim whitespace around cells, remove completely blank data rows, remove exact duplicate data rows and optionally prefix formula-like values for safer spreadsheet opening.",
    sections: [
      { heading: "What the CSV cleaner changes", paragraphs: ["The cleaner parses the CSV into rows and cells, applies the selected cleanup options and produces a new CSV result. It preserves the first row as column headings. It does not rename headers, reorder columns, sort records or merge similar-but-not-identical values.", "Whitespace trimming is applied to each cell, including header cells. Blank data rows are removed when every cell in that row is empty after the selected trimming step. Duplicate detection compares the complete row after trimming, and keeps the first occurrence in the original order."] },
      { heading: "How to clean CSV data", steps: ["Paste CSV content or upload a .csv file smaller than 10 MB.", "Choose whether to trim whitespace around cells and remove duplicate records.", "Keep spreadsheet-safe export enabled when the file may contain untrusted values.", "Select Clean CSV and review the counts for input rows, output rows, duplicates removed, blank rows removed and trimmed cells.", "Copy the cleaned CSV or download the result, then inspect it before importing it into another system."] },
      { heading: "Understand the cleanup options", bullets: ["Trim whitespace removes leading and trailing whitespace from each cell; it does not rewrite spaces inside a value.", "Remove blank rows removes data rows where every cell is empty after trimming. The header row is retained.", "Remove duplicate rows compares all cells in a row. Two rows with different values in even one column are not duplicates.", "Keep first occurrence preserves the original order and removes later exact matches.", "Spreadsheet-safe export prefixes cells beginning with =, +, @ or - with an apostrophe to reduce formula interpretation risk."] },
      { heading: "Example: duplicate and blank rows", example: "name,city\n Asha ,Delhi\nRavi,Mumbai\nAsha,Delhi\n,\nMeera,Pune", note: "With trimming and duplicate removal enabled, the second Asha row is removed and the all-empty row is skipped. The first Asha record remains in its original position." },
      { heading: "CSV structure and common errors", bullets: ["Fields containing commas, quotes or line breaks must use standard CSV quoting.", "A quote inside a quoted field is escaped by doubling it.", "Every row must contain the same number of columns; inconsistent row widths are reported as an error.", "An unclosed quoted field or unexpected character after a closing quote must be corrected in the source.", "The cleaner currently parses comma-delimited CSV; it does not expose a delimiter selector."] },
      { heading: "What the cleaner does not do", paragraphs: ["It does not infer data types, standardize dates, normalize phone numbers, correct spelling, merge near-duplicates, validate email addresses, repair broken encodings or map columns to a database schema.", "It does not remove duplicate column headings. Its duplicate-row comparison is exact after the optional trimming step; for fuzzy matching or case-insensitive deduplication, clean the source with a workflow designed for that rule."] },
      { heading: "Privacy and spreadsheet safety", paragraphs: ["CSV parsing and cleanup run locally in the browser. The selected file is read by the browser and is not uploaded to a PicToSpec conversion server. Formula protection is a useful safeguard, but spreadsheet programs differ; inspect files from unknown sources before opening them.", "Keep an untouched original file so you can compare the cleaned output and recover any records that should not have been removed."] }
    ],
    faqs: [
      { question: "Does the cleaner remove duplicate headers?", answer: "No. It keeps the first row as the header row. Duplicate detection applies to data records, not column names." },
      { question: "Are duplicate rows compared case-insensitively?", answer: "No. Rows are compared exactly after the optional whitespace trimming. Different letter case remains different." },
      { question: "Does it remove rows containing some blank cells?", answer: "No. It removes only data rows where every cell is empty after trimming. Rows with some empty cells are retained." },
      { question: "Can I upload a large CSV file?", answer: "The upload limit is 10 MB. Very large or complex files may still be limited by browser memory and device performance." },
      { question: "Can I choose a semicolon delimiter?", answer: "The current CSV Cleaner uses comma-delimited input and does not provide a delimiter selector." },
      { question: "What does spreadsheet-safe mode do?", answer: "It adds a leading apostrophe to values beginning with =, +, @ or - so spreadsheet applications are less likely to interpret them as formulas. Review the exported values for your workflow." },
      { question: "Does cleaning change the original file?", answer: "No. The tool creates a separate result for copying or download. Your source file is not modified." },
      { question: "Is my CSV data uploaded?", answer: "No. The browser reads and processes the CSV locally; it is not sent to a PicToSpec conversion server." }
    ],
    related: [{ label: "CSV to JSON Converter", href: "/csv-json-converter" }, { label: "CSV to Excel Converter", href: "/csv-to-excel-converter" }, { label: "JSON to CSV Converter", href: "/json-to-csv-converter" }]
  },


  "word-counter": {
    title: "Word Counter: understand words, characters, sentences and lines",
    intro: "A word counter helps writers, students, editors and professionals check the length of text before submitting or publishing it. PicToSpec updates word, character, sentence, paragraph and line counts as you type or paste text. Its counts are useful estimates for everyday writing, but a publisher or form may use different counting rules.",
    sections: [
      { heading: "What each count means", bullets: ["Words are counted as groups of non-whitespace characters, so spaces and line breaks separate word groups.", "Characters count the text's visible units using browser grapheme support where available; combined emoji and accented characters may count as one visible character.", "Sentences are estimated from sentence-ending punctuation rather than interpreted by a full grammar engine.", "Paragraphs are estimated from blocks separated by blank lines.", "Lines reflect line breaks in the text, including manually inserted new lines."] },
      { heading: "How to use the live word counter", steps: ["Type directly into the text area or paste a draft from a document.", "Read the live word and character totals as you edit.", "Check sentence, paragraph and line counts when preparing structured writing.", "Use the same counting convention as the destination platform when a strict limit applies.", "Keep a copy of your draft before making major edits."] },
      { heading: "Word count versus character count", paragraphs: ["Word count is commonly used for essays, articles, reports and assignments. Character count is often more relevant to social posts, SMS messages, form fields, titles and meta descriptions. Some platforms count spaces, punctuation, line breaks or Unicode characters differently, so a draft that fits this counter may be measured differently by the final service.", "A hyphenated expression, contraction, URL or language that does not separate words with spaces can be treated differently by different word-counting systems."] },
      { heading: "Examples and practical checks", example: "PicToSpec helps writers check text length.\nA second line creates another line, but not necessarily another paragraph.\n\nA blank line starts a new paragraph.", note: "The counter separates word groups by whitespace. A line break and a blank line affect line and paragraph estimates independently of the word total." },
      { heading: "Unicode, emoji and multilingual text", paragraphs: ["Some visible characters are made from multiple Unicode code points. Emoji can include skin-tone modifiers, flags or joined sequences; accented letters can also be represented in more than one way. Grapheme-aware counting attempts to count what a reader sees rather than simply counting UTF-16 code units.", "Browser support matters. Where the browser provides Intl.Segmenter, the tool can use grapheme-aware character counting. Other tools and platforms may still count code points, bytes or UTF-16 units instead."] },
      { heading: "Writing workflows and limits", bullets: ["For an assignment, follow the institution's rules on headings, footnotes, references and appendices.", "For SEO titles and descriptions, check the current search snippet guidance and preview the result; character count alone does not guarantee display length.", "For social media, check the platform's own composer because URLs and special characters may have platform-specific counting.", "For programming or data, use a byte counter when storage or network size matters; visible character count is not the same as UTF-8 byte length."] },
      { heading: "Privacy and accuracy", paragraphs: ["Text counting runs locally in your browser and does not require sending a draft to a PicToSpec processing server. Still, avoid entering sensitive personal information on a shared device.", "The tool is a general-purpose counter, not a legal or academic authority. When a word or character limit is strict, use the official destination counter as the final check."] }
    ],
    faqs: [
      { question: "How does this word counter count words?", answer: "It counts groups of non-whitespace characters. This is practical for most English writing, but hyphenated terms, contractions and languages without spaces may be counted differently by other platforms." },
      { question: "Does the character count include spaces?", answer: "The character total reflects the text entered, including spaces and punctuation. Check the destination platform's own rules when a strict limit applies." },
      { question: "Are emoji counted as one character?", answer: "Where supported, grapheme-aware counting treats a combined emoji sequence as one visible character. Other software may count its underlying Unicode units differently." },
      { question: "How are paragraphs counted?", answer: "Paragraphs are estimated from blocks separated by blank lines. A single line break does not necessarily create a new paragraph." },
      { question: "Can I use this for an SEO meta description?", answer: "Yes, it can help check length, but search engines may display different snippets and do not use one fixed character cutoff for every result." },
      { question: "Is my text uploaded?", answer: "No. The counter works in your browser. Avoid using shared devices for confidential drafts." }
    ],
    related: [{ label: "Text Case Converter", href: "/case-converter" }, { label: "Text Compare", href: "/text-compare" }, { label: "Text Line Sorter", href: "/text-line-sorter" }]
  },
  "password-generator": {
    title: "Strong Password Generator: length, randomness and safe account use",
    intro: "A password generator creates a random string for use as an account password. PicToSpec lets you choose a length from 8 to 64 characters and select uppercase letters, lowercase letters, numbers and symbols. It generates the password in the browser with the Web Crypto random-number API.",
    sections: [
      { heading: "How this generator creates a password", paragraphs: ["The generator builds a character pool from the selected groups. It first selects at least one character from each enabled group, fills the remaining positions from the combined pool and shuffles the result. Random values are obtained through crypto.getRandomValues, with rejection sampling used to avoid modulo bias when selecting a character index.", "The tool requires at least one character group. The chosen length must also be large enough to include one character from every enabled group. The available length range is 8–64 characters."] },
      { heading: "How to generate a password", steps: ["Set a length between 8 and 64 characters.", "Select the character groups accepted by the account service.", "Choose Generate secure password.", "Copy the generated value directly into the intended password field or password manager.", "Generate a separate password for every important account and do not reuse it."] },
      { heading: "Why length and uniqueness matter", paragraphs: ["A longer random password generally has a much larger search space than a short one. Randomness matters too: predictable phrases, keyboard patterns, names and reused passwords are easier to guess or obtain from credential-stuffing attacks.", "A unique password limits the damage if another website suffers a breach. A password manager can create and store a different random password for each service, so you do not need to memorize every value."] },
      { heading: "Character groups and compatibility", bullets: ["Uppercase letters add A–Z.", "Lowercase letters add a–z.", "Numbers add 0–9.", "Symbols use the set shown by the generator; not every service accepts every punctuation character.", "If a website rejects a character, adjust the selected groups and generate a fresh password rather than editing it into a predictable pattern."] },
      { heading: "What this tool can and cannot guarantee", paragraphs: ["The generator uses the browser's cryptographic random source and an unbiased index-selection method. A strong random password is only one part of account security. It does not protect against phishing, malware, a compromised device, weak account recovery or a service that stores passwords insecurely.", "This page does not check breach databases, estimate a site's password policy, save passwords to an account or sync them between devices. Once generated, the password is visible on the screen; treat the device and clipboard as sensitive."] },
      { heading: "Recommended account protection", steps: ["Use a reputable password manager and protect it with a strong unique master password.", "Enable multi-factor authentication or a passkey where the service supports it.", "Never send passwords in chat, email or screenshots.", "Do not paste a password into an unknown website to test its strength.", "If you suspect exposure, change the password on the affected service and review active sessions and recovery methods."] },
      { heading: "Privacy and secure handling", paragraphs: ["Password generation happens in the browser and PicToSpec does not store or transmit the generated password to its processing server. This does not make every device safe: browser extensions, malware, screen recording, clipboard history and shared-device access can expose secrets.", "Generate passwords on a trusted, updated device. Copy only to the intended password manager or sign-in form, and avoid leaving the password visible after use."] }
    ],
    faqs: [
      { question: "What is the maximum password length?", answer: "The generator currently allows lengths from 8 to 64 characters." },
      { question: "Does every enabled character group appear?", answer: "Yes. The generator selects at least one character from each selected group, fills the remaining positions from the combined pool and shuffles the result." },
      { question: "Is the password generated securely?", answer: "The tool uses the browser Web Crypto random-number API and rejection sampling for character selection. Keep your browser and device secure as well." },
      { question: "Does PicToSpec save my password?", answer: "The password is generated in your browser and is not sent to a PicToSpec password-processing server. Protect your screen and clipboard." },
      { question: "Should I use the same password on multiple sites?", answer: "No. Use a different random password for every important account to reduce the impact of a breach at one service." },
      { question: "Is a password generator enough to protect an account?", answer: "No. Also use multi-factor authentication or passkeys, secure account recovery and protection against phishing." }
    ],
    related: [{ label: "Base64 Encoder & Decoder", href: "/base64-encoder-decoder" }, { label: "QR Code Generator", href: "/qr-code-generator" }]
  },
  "qr-code-generator": {
    title: "QR Code Generator: create, size and test a scannable PNG",
    intro: "A QR code stores text in a two-dimensional pattern that a phone camera or QR scanner can read. PicToSpec converts a URL or text string into a QR image in the browser, lets you choose output dimensions and error correction, and downloads a PNG.",
    sections: [
      { heading: "What information can go in a QR code", paragraphs: ["The input accepts a website address, plain text, phone number, Wi-Fi details or other text. The QR code stores the exact input; it does not verify a website, create a contact record or connect a phone to a network by itself.", "For a website, include the complete destination address and check it carefully before generating the code. A short URL usually creates a less dense pattern than a long tracking URL or a large block of text."] },
      { heading: "How to create and download a QR code", steps: ["Enter the URL or text in the input box.", "Choose an output size of 128, 256, 512 or 1024 pixels.", "Select the error-correction level: Low, Medium, Quartile or High.", "Review the preview and scan it with a phone camera.", "Download the PNG and test the downloaded file at the size where it will be displayed or printed."] },
      { heading: "Understand QR error correction", bullets: ["Low uses less redundancy and generally allows more data in the symbol.", "Medium provides a middle ground between capacity and recovery from limited damage.", "Quartile and High add more error-correction data, which can help when a code is partly damaged but reduces available capacity.", "Higher correction does not guarantee scanning when the code is blurred, distorted, too small or low contrast."] },
      { heading: "Input size and capacity", paragraphs: ["QR capacity depends on the encoded data, character encoding, QR version and selected correction level. PicToSpec applies a conservative UTF-8 byte threshold for each correction setting and blocks input above that threshold. This is a safety guard for the current interface, not a universal statement of the QR standard's maximum capacity.", "A large PNG dimension changes the output image resolution, not the amount of data that the QR symbol can store. Shorten long text or link to a mobile-friendly page containing the full information."] },
      { heading: "Design and print quality", bullets: ["Keep a clear quiet zone around the QR pattern; do not crop the outer margin.", "Use strong contrast between dark modules and a light background.", "Avoid placing logos, text or decorative shapes over the code.", "Print at a size appropriate for the expected scanning distance and camera quality.", "Test from the real printed surface, not only from a desktop preview."] },
      { heading: "Security and privacy", paragraphs: ["QR generation happens in the browser. The QR image contains the exact text you entered, so anyone who scans it can read the encoded information. Do not encode passwords, private tokens or confidential personal data in a publicly displayed code.", "A QR code can hide a destination from a casual viewer. Before opening a code from an unknown source, inspect the URL shown by the camera and make sure the domain is expected."] },
      { heading: "Common QR code problems", bullets: ["Too much content: shorten the input or use a short destination URL.", "Code will not scan: increase the physical size, improve contrast and keep the quiet zone clear.", "Code works on screen but not in print: test printer resolution, paper quality and final printed dimensions.", "Wrong destination: check the full input for typos, redirects and unwanted tracking parameters.", "PNG download fails: try a current browser and repeat the download."] }
    ],
    faqs: [
      { question: "Can I create a QR code for a website?", answer: "Yes. Enter the complete website URL, preferably with https://, then scan the preview to confirm the destination." },
      { question: "Does a 1024-pixel QR code store more information than a 256-pixel one?", answer: "No. Output dimensions affect image resolution, not the QR symbol's data capacity." },
      { question: "What does error correction do?", answer: "It adds redundancy that can help recover data if part of the symbol is damaged. Higher levels reduce available data capacity." },
      { question: "Can a QR code contain a password?", answer: "Technically it can contain text, but a publicly visible QR code can be scanned by anyone. Do not encode passwords or private tokens in a public code." },
      { question: "Is the QR code generated online or on a server?", answer: "The code is generated in your browser and downloaded as a PNG. The input is not sent to a PicToSpec QR processing server." },
      { question: "Why is my text too long?", answer: "The tool enforces a UTF-8 byte limit for the selected error-correction level. Shorten the text or use a short URL that points to a page with the full information." }
    ],
    related: [{ label: "URL Parser", href: "/url-parser" }, { label: "URL Encoder & Decoder", href: "/url-encoder-decoder" }, { label: "Favicon Generator", href: "/favicon-generator" }]
  },
  "cron-expression-generator": {
    title: "Cron Expression Generator: understand five-field schedules",
    intro: "Cron expressions describe recurring schedules used by task runners, servers and automation platforms. PicToSpec builds and checks a standard five-field expression with minute, hour, day of month, month and day of week fields, then shows a plain-language explanation for common patterns.",
    sections: [
      { heading: "The five cron fields", example: "┌──────── minute (0–59)\n│ ┌────── hour (0–23)\n│ │ ┌──── day of month (1–31)\n│ │ │ ┌── month (1–12)\n│ │ │ │ ┌ day of week (0–7; Sunday = 0 or 7)\n* * * * *", note: "The field order matters. A five-field expression does not include a seconds field." },
      { heading: "How to build a cron expression", steps: ["Choose a preset that resembles the schedule you need, or edit each field.", "Set the minute and hour using 0–59 and 0–23 respectively.", "Set the day-of-month, month and day-of-week fields when the schedule needs calendar restrictions.", "Review the complete five-field expression and the validation message.", "Copy or download the expression, then verify it in the scheduler where it will run."] },
      { heading: "Supported field syntax", bullets: ["Asterisk (*) means every permitted value in that field.", "A number selects one value, such as 15 in the minute field.", "A comma-separated list selects multiple values, such as 1,15,30.", "A range selects an inclusive sequence, such as 1-5.", "A step selects intervals, such as */5 for every five minutes.", "Day-of-week accepts 0–7, with both 0 and 7 representing Sunday."] },
      { heading: "Common presets and examples", bullets: ["* * * * * runs every minute.", "*/5 * * * * runs every five minutes.", "0 * * * * runs at the start of every hour.", "0 9 * * * runs at 09:00 every day.", "0 9 * * 1-5 is a weekday-at-09:00 example in common five-field cron implementations.", "0 0 1 * * runs at midnight on the first day of each month."] },
      { heading: "Validation is not the same as scheduler execution", paragraphs: ["The generator checks five fields and validates numeric values, lists, ranges and step values against each field's allowed range. Its explanation is intentionally simple and is not a full cron interpreter.", "Schedulers differ. Some use a seconds field, named months, named weekdays, question marks, last-day operators, timezone settings or special handling when both day-of-month and day-of-week are restricted. Always check the target platform's cron documentation and timezone before deploying a schedule."] },
      { heading: "Time zones, daylight saving and missed runs", paragraphs: ["A cron expression usually describes wall-clock fields, but the scheduler decides which timezone those fields use. Daylight-saving changes can create skipped or repeated local times. Server restarts, queue delays and scheduler downtime can also affect when a task actually runs.", "For critical jobs, define the timezone explicitly in the scheduler, make the task safe to retry and monitor its execution rather than relying only on the expression."] },
      { heading: "Troubleshooting", bullets: ["Wrong number of fields: standard five-field syntax needs exactly five space-separated fields.", "Out-of-range value: check the range shown under the corresponding field.", "Unsupported symbol: this tool focuses on numeric values, lists, ranges and steps; use the scheduler's own editor for extended operators.", "Unexpected weekdays: confirm whether the target scheduler uses 0 or 7 for Sunday and whether it supports names.", "Wrong execution time: check the scheduler timezone and daylight-saving policy."] }
    ],
    faqs: [
      { question: "What is the order of cron fields?", answer: "The five fields are minute, hour, day of month, month and day of week." },
      { question: "What does */5 * * * * mean?", answer: "It means every five minutes in common five-field cron syntax." },
      { question: "Does this generator support seconds?", answer: "No. It generates standard five-field expressions and does not include a seconds field." },
      { question: "Can I use month or weekday names?", answer: "The current validator is numeric-focused. Use numeric values and confirm any named-field syntax with your scheduler." },
      { question: "Does the explanation guarantee the exact run time?", answer: "No. The explanation covers common patterns. Scheduler dialect, timezone, daylight-saving changes and platform behaviour can affect execution." },
      { question: "Is a valid expression guaranteed to run?", answer: "No. Validation checks the expression's supported syntax, not the scheduler configuration, permissions, server health or job execution." }
    ],
    related: [{ label: "Unix Timestamp Converter", href: "/unix-timestamp-converter" }, { label: "JSON Formatter", href: "/json-formatter" }, { label: "SQL Formatter", href: "/sql-formatter" }]
  },
  "css-gradient-generator": {
    title: "CSS Gradient Generator: build linear and radial backgrounds",
    intro: "CSS gradients create smooth colour transitions without requiring a separate image file. PicToSpec generates linear-gradient() and radial-gradient(circle, ...) declarations, with adjustable colour stops and a live preview. Copy the resulting CSS into a stylesheet or component.",
    sections: [
      { heading: "Linear versus radial gradients", paragraphs: ["A linear gradient transitions along a direction. The generator exposes an angle from 0 to 360 degrees and creates a linear-gradient() declaration using the selected colour stops.", "A radial gradient transitions outward from a central point. The current tool uses a circular radial-gradient() form; it does not expose ellipse shape, custom centre position or radial size controls."] },
      { heading: "How to create a gradient", steps: ["Choose Linear or Radial as the gradient type.", "For a linear gradient, adjust the angle slider.", "Choose each colour using the colour picker and set its position from 0 to 100 percent.", "Add colour stops when you need more than two colours; the tool supports up to six stops.", "Review the live preview and copy the background CSS declaration."] },
      { heading: "Understand colour stops", bullets: ["Each stop contains a colour and a percentage position.", "The first and last stops define the ends of the transition when placed at 0% and 100%.", "Intermediate stops create additional transitions and can change how quickly colours blend.", "Stops can share or reverse positions; review the preview because CSS resolves stop placement according to its gradient rules.", "The generator's colour picker outputs hexadecimal colours."] },
      { heading: "Example CSS", example: "background: linear-gradient(135deg, #2563eb 0%, #9333ea 100%);", note: "This example creates a diagonal blend from blue to purple. The copied output is a CSS background declaration." },
      { heading: "Where gradients are useful", bullets: ["Hero and banner backgrounds.", "Button, card and badge backgrounds.", "Decorative section separators and subtle surface treatments.", "Overlay effects behind text, provided contrast remains accessible.", "Simple visual accents that would otherwise require a raster background image."] },
      { heading: "Accessibility and performance", paragraphs: ["Text placed over a gradient must remain readable at every point behind the text. Check colour contrast across the full gradient, not only at its first and last colours. Do not use colour alone to communicate status or meaning.", "CSS gradients are resolution-independent and do not require a separate image download, but complex layered backgrounds can still affect rendering. Keep designs simple and test them on lower-powered mobile devices."] },
      { heading: "Limitations and browser testing", paragraphs: ["The current generator supports linear gradients with an angle and circular radial gradients. It does not generate conic gradients, multiple layered backgrounds, transparency controls, named CSS colours or gradient animations.", "Copy the declaration into the target stylesheet and test it in the browsers your audience uses. Check the actual component dimensions because a gradient's appearance depends on the element's size and background positioning."] }
    ],
    faqs: [
      { question: "Can I create a linear gradient?", answer: "Yes. Choose Linear, set the angle and edit the colour stops." },
      { question: "Can I create a radial gradient?", answer: "Yes. Choose Radial to create a circular radial gradient. Custom ellipse and centre-position controls are not available." },
      { question: "How many colour stops can I add?", answer: "The current generator supports between two and six colour stops." },
      { question: "Does the tool create an image?", answer: "No. It shows a browser preview and generates CSS code for a gradient background." },
      { question: "How do I copy the gradient into my website?", answer: "Copy the background declaration and paste it into the CSS rule for the element you want to style." },
      { question: "Will text always be readable on a gradient?", answer: "Not automatically. Check contrast across the entire gradient and test the design at the final element size." }
    ],
    related: [{ label: "Color Converter", href: "/color-converter" }, { label: "CSS Formatter", href: "/css-formatter" }, { label: "CSS Minifier", href: "/css-minifier" }]
  },


  "image-to-text": {
    title: "Image to Text OCR: extract and review printed English text",
    intro: "Optical character recognition (OCR) analyses pixels in an image and estimates the letters, numbers and punctuation shown in it. PicToSpec uses Tesseract.js in the browser to recognize printed English text from JPG, PNG and WebP images. You can review the result, edit it, copy it or download a plain-text file. OCR is an aid to transcription, not a guarantee of an exact copy.",
    sections: [
      { heading: "How image OCR works", paragraphs: ["Unlike selecting text in a document, OCR must infer characters from shapes in an image. The recognition engine analyses the image, identifies likely text regions and estimates character sequences. Blur, perspective, low contrast, unusual fonts and compression artifacts can make similar characters difficult to distinguish.", "The tool loads the English (eng) recognition model. The image is processed in the browser, while Tesseract.js and its language data may need to be downloaded by the browser the first time. An offline first-use experience is therefore not guaranteed."] },
      { heading: "How to extract text from a photo", steps: ["Choose a JPG, PNG or WebP image smaller than 12 MB.", "Select Extract text from image and keep the browser tab open while the OCR engine loads and recognizes the image.", "Watch the progress indicator while text recognition runs.", "Read the output carefully and edit spelling, punctuation, line breaks and numbers where needed.", "Copy the corrected text or download it as a TXT file."] },
      { heading: "Prepare an image for better recognition", bullets: ["Use a sharp image with the text in focus; avoid motion blur.", "Photograph the page straight on instead of at a steep angle.", "Use even lighting and avoid glare, shadows and reflections.", "Crop away unrelated objects and large empty borders before recognition.", "Choose a high enough resolution that individual letters are clear.", "Prefer printed text with strong contrast between foreground and background."] },
      { heading: "Supported languages and file types", paragraphs: ["The current OCR worker is configured for English only. Hindi, Urdu and other language packs are not enabled in this tool, so mixed-language or non-English documents may produce incomplete or incorrect output.", "Supported image MIME types are JPG/JPEG, PNG and WebP. The file-size limit is 12 MB. The tool does not accept PDF documents directly; render or capture the relevant page as an image before using OCR."] },
      { heading: "Why OCR output needs proofreading", bullets: ["The letters O and 0, I and l, or S and 5 can look similar in low-quality images.", "Small punctuation marks, decimal points and commas may be missed.", "Tables, columns, checkboxes and complex page layouts may be read in an unexpected order.", "Handwriting, decorative fonts, curved text and rotated pages are not the intended use.", "Names, dates, addresses, account numbers, medicine labels and financial amounts must be checked against the source image."] },
      { heading: "OCR versus searchable PDFs and manual typing", paragraphs: ["OCR returns editable text, but this page exports a plain TXT file rather than creating a searchable PDF with a hidden text layer. If you need the original page appearance preserved, use a dedicated searchable-PDF workflow. For short or critical content, manual transcription with a second-person check may be safer than relying on OCR alone.", "The result is plain text. It does not preserve the original font, colours, columns, tables, page layout or exact formatting from the image."] },
      { heading: "Privacy, browser processing and model downloads", paragraphs: ["The selected image is passed to the OCR engine in your browser; the page does not send it to a PicToSpec image-processing server. The OCR library and English language data may be fetched from the provider when needed, so the first run can require an internet connection.", "Avoid processing confidential documents on a shared or compromised device. The recognized text remains visible in the page and may be exposed by screen sharing, browser extensions or clipboard history."] },
      { heading: "Troubleshooting recognition", bullets: ["No text found: try a sharper, brighter image with larger printed text.", "Recognition takes a long time: use a smaller image, close heavy browser tabs and allow the language model to finish loading.", "Wrong language output: this tool currently supports English OCR only.", "Numbers are incorrect: compare every digit with the source; OCR often confuses similar shapes.", "Copy does not work: use the editable output area to select and copy text manually.", "The image is rejected: confirm JPG, PNG or WebP format and keep the file below 12 MB."] }
    ],
    faqs: [
      { question: "Can this tool extract Hindi text?", answer: "No. The current OCR worker is configured for English only. Hindi and other language models are not enabled." },
      { question: "Can I upload a PDF?", answer: "No. This page accepts JPG, PNG and WebP images up to 12 MB. Convert or capture a PDF page as an image first." },
      { question: "Does OCR reproduce the exact text?", answer: "Not always. OCR can misread characters, punctuation, numbers and reading order. Proofread the output against the image." },
      { question: "Can it read handwriting?", answer: "Printed English is the intended use. Handwriting recognition is not reliable and may fail." },
      { question: "Is my image uploaded?", answer: "The selected image is processed in your browser and is not sent to a PicToSpec image-processing server. The OCR engine and English model data may be downloaded by the browser." },
      { question: "Why does the first OCR run need internet access?", answer: "Tesseract.js and its English language data may need to be downloaded before recognition can begin. Offline first-use is not guaranteed." },
      { question: "Does the result keep the image layout?", answer: "No. The output is editable plain text; original fonts, columns, tables and page formatting are not preserved." },
      { question: "What is the upload size limit?", answer: "The image must be smaller than 12 MB and use JPG, PNG or WebP format." }
    ],
    related: [{ label: "PDF to Word", href: "/pdf-to-word" }, { label: "Image Converter", href: "/image-converter" }, { label: "Image Cropper", href: "/image-cropper" }]
  },
  "pdf-splitter": {
    title: "PDF Splitter: extract a continuous page range into a new PDF",
    intro: "A PDF splitter creates a separate document from a selected section of a larger PDF. PicToSpec extracts one continuous range from a single PDF: enter the first and last page, and both endpoints are included. This is useful for sharing one chapter, submitting only requested pages or making a smaller reference copy without changing the source file.",
    sections: [
      { heading: "What this PDF splitter does", paragraphs: ["The tool takes one source PDF and copies the pages within a continuous inclusive range into a new PDF file. Page numbers are counted from 1, so a range from 3 to 7 contains pages 3, 4, 5, 6 and 7.", "It is a range extractor, not a full document organizer. It does not select scattered individual pages, split every page into separate files, reorder pages or delete pages from the original document."] },
      { heading: "How to split a PDF step by step", steps: ["Choose one PDF file in the splitter.", "Wait for the document to load and check its total page count.", "Enter the first page number and the last page number of the section you want.", "Make sure both values are whole numbers within the document page count and that the first page is not greater than the last.", "Start the split and wait for the new PDF to be prepared in your browser.", "Download and open the result; verify its first page, last page and total page count before sharing."] },
      { heading: "Understand inclusive page ranges", example: "Source document: 24 pages\nFirst page: 5\nLast page: 9\nOutput: pages 5, 6, 7, 8 and 9 (5 pages)", note: "The first and last numbers are both included. Selecting 5–9 does not mean five pages after page 5; it includes page 5 itself." },
      { heading: "When to split and when to organize", bullets: ["Use PDF Splitter when the pages you need form one continuous range.", "Use PDF Organizer when you need to remove scattered pages, rearrange order or rotate selected pages.", "Use PDF Merger when you need to combine separate source PDFs into one document.", "Keep the original PDF if you may need pages outside the extracted range later."] },
      { heading: "Limits and compatibility", bullets: ["One PDF is processed per operation.", "Only one continuous page range is extracted each time.", "The output range is limited to 500 pages per operation.", "Encrypted or damaged PDFs may fail to load; use an authorized accessible copy.", "Very large or complex documents can require substantial browser memory, even when the file is within the stated size limit.", "The tool creates a new PDF and does not overwrite the original source."] },
      { heading: "Privacy and document integrity", paragraphs: ["The PDF page extraction runs in the browser; the source document is not uploaded to a PicToSpec PDF-processing server. Browser memory and device performance still affect whether a large file can be processed successfully.", "Extracting pages into a new document can affect document-level features such as digital signatures, bookmarks, forms or metadata. Do not assume the extracted file retains every feature of the original. Keep the signed or authoritative source unchanged."] },
      { heading: "Common mistakes and troubleshooting", bullets: ["Wrong pages in the output: remember that the first and last page numbers are inclusive and counted from 1.", "Invalid range: check that both values are within the document's page count and that the start is not after the end.", "Need non-adjacent pages: extract one range at a time or use PDF Organizer for page selection and ordering.", "File fails to load: it may be encrypted, damaged or too complex for the browser parser.", "Download looks incomplete: open the output in a PDF reader and check the page count and final page."] }
    ],
    faqs: [
      { question: "Are the first and last pages included?", answer: "Yes. The range is inclusive, so both entered endpoint pages appear in the output." },
      { question: "Can I extract pages 2, 5 and 9 only?", answer: "No. The splitter extracts one continuous range. Use the PDF Organizer for scattered page selection where available." },
      { question: "Can I split one PDF into every page separately?", answer: "No. This tool creates one new PDF from one selected continuous range per operation." },
      { question: "Does splitting change my original PDF?", answer: "No. It creates a separate output file and leaves the selected source file unchanged." },
      { question: "Can I split a password-protected PDF?", answer: "Encrypted PDFs may fail to load. Use an authorized accessible copy; the tool does not bypass PDF restrictions." },
      { question: "Are my files uploaded?", answer: "The page extraction runs locally in your browser and does not send the PDF to a PicToSpec processing server." },
      { question: "Can I extract more than 500 pages?", answer: "The output range is limited to 500 pages per operation. Extract smaller sections if your document is longer." },
      { question: "Will digital signatures remain valid?", answer: "Do not assume signatures or certification remain valid after page extraction. Preserve the original signed PDF." }
    ],
    related: [{ label: "PDF Organizer", href: "/pdf-organizer" }, { label: "PDF Merger", href: "/pdf-merger" }, { label: "PDF to JPG", href: "/pdf-to-jpg" }, { label: "PDF Page Numbers & Watermark", href: "/pdf-page-numbers-watermark" }]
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

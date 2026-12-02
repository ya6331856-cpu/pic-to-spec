export default function XmlToJsonGuide() {
  return (
    <section className="seo-page tool-content tool-seo-content xml-to-json-guide" aria-label="XML to JSON converter guide">
      <p className="kicker">XML TO JSON CONVERTER GUIDE</p>
      <h2>Convert XML into readable, structured JSON</h2>
      <p className="lead">
        XML stores information in elements, attributes and nested parent-child relationships.
        JSON represents data with objects, arrays and values. PicToSpec converts a well-formed
        XML document into formatted JSON in your browser, using a consistent mapping for
        attributes, repeated elements and text content.
      </p>
      <p>
        Paste XML into the editor, load the sample to see the output structure, then copy the
        JSON or download it as <code>converted.json</code>. The converter is intended for
        straightforward XML data exchange and inspection. It does not perform XML Schema
        validation or preserve every XML feature, so review the result before using it in an
        application.
      </p>

      <nav aria-label="On this page" className="xml-json-toc">
        <h3>On this page</h3>
        <ol>
          <li><a href="#what-is-xml-json">What XML to JSON conversion means</a></li>
          <li><a href="#how-to-convert-xml-json">How to use the converter</a></li>
          <li><a href="#xml-json-example">XML to JSON example</a></li>
          <li><a href="#xml-json-mapping">How elements and attributes are mapped</a></li>
          <li><a href="#xml-json-repeated-tags">Repeated tags, nested data and text</a></li>
          <li><a href="#xml-json-limitations">Important limitations</a></li>
          <li><a href="#xml-json-privacy">Privacy and browser processing</a></li>
          <li><a href="#xml-json-faqs">Frequently asked questions</a></li>
        </ol>
      </nav>

      <section id="what-is-xml-json">
        <h2>What is an XML to JSON converter?</h2>
        <p>
          An <strong>XML to JSON converter</strong> reads an XML document and represents its
          element hierarchy as JSON objects and arrays. This can make structured data easier to
          use in JavaScript applications, APIs, test fixtures and tools that expect JSON input.
          XML and JSON are both text-based data formats, but they model information differently:
          XML uses named elements and attributes, while JSON uses object properties, arrays and
          primitive values.
        </p>
        <p>
          Conversion is not always a simple one-to-one replacement. XML permits attributes,
          repeated sibling elements, mixed text and child elements, comments, namespaces and
          other features. A converter therefore needs clear rules for representing those parts in
          JSON. This tool uses the mapping described below rather than claiming to implement
          every possible XML-to-JSON convention.
        </p>
      </section>

      <section id="how-to-convert-xml-json">
        <h2>How to convert XML to JSON online</h2>
        <ol>
          <li>Paste your XML document into the XML input editor. You can start with the sample already shown or choose <strong>Load sample</strong>.</li>
          <li>Check that the XML is well formed: tags must be closed, properly nested and use valid attribute syntax.</li>
          <li>When the status says the XML is valid and the JSON output is ready, inspect the generated structure.</li>
          <li>Check how attributes, repeated elements, empty elements and mixed text have been represented.</li>
          <li>Select <strong>Copy JSON</strong> to copy the result, or choose <strong>Download .json</strong> to save a file named <code>converted.json</code>.</li>
          <li>Use <strong>Clear</strong> to remove the current input, or load the sample again to compare the mapping.</li>
        </ol>
        <p>
          The conversion runs when the input is parsed in the browser. If you edit the XML after
          converting, check the output again before copying or downloading it.
        </p>
      </section>

      <section id="xml-json-example">
        <h2>XML to JSON example</h2>
        <p>
          Consider a catalog with two product elements. Each product has an <code>id</code>
          attribute and child elements for its name and price.
        </p>
        <h3>Example XML input</h3>
        <pre><code>{'<?xml version="1.0"?>\n<catalog updated="2026-12-02">\n  <product id="101">\n    <name>Notebook</name>\n    <price>4.50</price>\n  </product>\n  <product id="102">\n    <name>Blue Pen</name>\n    <price>1.25</price>\n  </product>\n</catalog>'}</code></pre>
        <h3>Equivalent JSON output from this converter</h3>
        <pre><code>{'{\n  "catalog": {\n    "@attributes": {\n      "updated": "2026-12-02"\n    },\n    "product": [\n      {\n        "@attributes": {\n          "id": "101"\n        },\n        "name": "Notebook",\n        "price": "4.50"\n      },\n      {\n        "@attributes": {\n          "id": "102"\n        },\n        "name": "Blue Pen",\n        "price": "1.25"\n      }\n    ]\n  }\n}'}</code></pre>
        <p>
          The root element becomes the outer JSON property. Its <code>updated</code> attribute
          is placed inside <code>@attributes</code>, and the two sibling
          <code> product </code> elements become an array because their tag names repeat.
          The values <code>4.50</code> and <code>1.25</code> remain strings; the converter does
          not guess whether text should be a number, date or boolean.
        </p>
      </section>

      <section id="xml-json-mapping">
        <h2>How XML elements and attributes are mapped to JSON</h2>
        <p>
          The converter wraps the converted content in an object named after the XML root
          element. Within each element, the following rules are used:
        </p>
        <div className="uuid-table-wrap">
          <table>
            <thead>
              <tr><th>XML feature</th><th>JSON representation</th><th>Example</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Root element</td>
                <td>An outer object property using the root tag name</td>
                <td><code>{'<catalog>...</catalog>'}</code> becomes <code>{'{ "catalog": ... }'}</code></td>
              </tr>
              <tr>
                <td>Child element</td>
                <td>A property named after the child tag</td>
                <td><code>{'<name>Notebook</name>'}</code> becomes <code>{'"name": "Notebook"'}</code></td>
              </tr>
              <tr>
                <td>Attributes</td>
                <td>An object under <code>@attributes</code></td>
                <td><code>{'<item id="101">...'}</code> becomes <code>{'"@attributes": {"id": "101"}'}</code></td>
              </tr>
              <tr>
                <td>Repeated sibling tags</td>
                <td>An array under the shared tag name</td>
                <td>Two <code>product</code> elements become <code>"product": [ ... ]</code></td>
              </tr>
              <tr>
                <td>Text in an element with attributes or child elements</td>
                <td>A <code>#text</code> property</td>
                <td><code>{'<title lang="en">Hello</title>'}</code> becomes an object with <code>@attributes</code> and <code>#text</code></td>
              </tr>
              <tr>
                <td>Text-only element</td>
                <td>A string value</td>
                <td><code>{'<name>Notebook</name>'}</code> becomes <code>"Notebook"</code></td>
              </tr>
              <tr>
                <td>Empty element</td>
                <td>An empty string</td>
                <td><code>{'<description />'}</code> becomes <code>""</code></td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Attribute names and element names are retained as they appear in the parsed XML.
          Namespace prefixes are therefore kept in tag names, and namespace declaration
          attributes such as <code>xmlns</code> are included in <code>@attributes</code>.
          The converter does not resolve namespace URIs into a separate JSON namespace model.
        </p>
      </section>

      <section id="xml-json-repeated-tags">
        <h2>How repeated tags, nested elements and text are handled</h2>
        <h3>Repeated elements become arrays</h3>
        <p>
          If one parent contains multiple child elements with the same tag name, their converted
          values are collected into an array. This is important for records such as products,
          people, orders or line items. A single child element stays a single value; it is not
          automatically wrapped in an array.
        </p>
        <h3>Nested elements become nested objects</h3>
        <p>
          Child elements are converted recursively. A structure such as
          <code> customer.address.city </code> remains nested instead of being flattened into a
          dotted property name. This preserves the parent-child shape for ordinary nested XML.
        </p>
        <h3>Attributes are not child elements</h3>
        <p>
          XML attributes are stored together in <code>@attributes</code>. For example,
          <code>{'<product sku="A-10" active="yes">...'}</code> produces an attributes object
          with <code>sku</code> and <code>active</code>. Attribute values remain strings.
        </p>
        <h3>Mixed text is simplified</h3>
        <p>
          When an element has child elements as well as direct text, the direct text nodes are
          combined, trimmed and stored in <code>#text</code>. Their original position between
          child elements is not preserved. For mixed-content documents where word order and
          inline markup matter, use a purpose-built XML processing library and verify the result.
        </p>
      </section>

      <section id="xml-json-limitations">
        <h2>Limitations: what this converter does not preserve</h2>
        <ul>
          <li><strong>No XML Schema validation:</strong> the tool checks whether the browser can parse the XML. It does not validate an XSD, DTD schema or application-specific data rules.</li>
          <li><strong>No type inference:</strong> numbers, dates and boolean-looking text remain strings. Convert them to application data types only after confirming the meaning and expected format.</li>
          <li><strong>Mixed-content order:</strong> direct text is grouped into <code>#text</code>; its exact position relative to child elements is not retained.</li>
          <li><strong>Comments and processing instructions:</strong> these are not represented in the generated JSON.</li>
          <li><strong>CDATA sections:</strong> CDATA content is not included by this converter's text-node mapping. Move required content into ordinary XML text before conversion.</li>
          <li><strong>DOCTYPE and custom entities:</strong> documents containing a DOCTYPE or custom ENTITY declaration are rejected. Remove those declarations only when it is safe and appropriate for your data.</li>
          <li><strong>Formatting and original syntax:</strong> indentation, quote style, XML declaration details and tag formatting are not reproduced in JSON.</li>
          <li><strong>Namespace semantics:</strong> prefixes and namespace declaration attributes are kept as names/attributes; the tool does not interpret namespace URIs or schemas.</li>
        </ul>
        <p>
          For simple data-transfer XML, these rules can provide a useful JSON starting point.
          For document-centric XML, signed XML, SOAP payloads, complex mixed content or strict
          enterprise integrations, use a schema-aware XML parser and validate the resulting
          data against the receiving system's requirements.
        </p>
      </section>

      <section id="xml-json-privacy">
        <h2>Privacy and browser-based processing</h2>
        <p>
          The XML text is parsed with the browser's built-in <code>DOMParser</code> and converted
          in the page. This tool does not provide a file-upload step or send the XML to a PicToSpec
          conversion server. The generated JSON is also copied or downloaded by your browser.
        </p>
        <p>
          Browser processing does not make a shared or compromised device private. Avoid using
          public computers for confidential documents, and do not paste passwords, API keys or
          sensitive records into a shared browser session. Keep any downloaded JSON file in a
          location with appropriate access controls.
        </p>
      </section>

      <section id="xml-json-faqs">
        <h2>Frequently asked questions</h2>
        <div className="faq">
          <h3>How do I convert XML to JSON?</h3>
          <p>Paste well-formed XML into the input editor. The browser parses it and displays formatted JSON, which you can copy or download.</p>
        </div>
        <div className="faq">
          <h3>Does this tool support nested XML elements?</h3>
          <p>Yes. Nested child elements are converted recursively into nested JSON objects.</p>
        </div>
        <div className="faq">
          <h3>How are XML attributes converted?</h3>
          <p>Attributes are grouped inside an <code>@attributes</code> object on the element they belong to.</p>
        </div>
        <div className="faq">
          <h3>Do repeated XML tags become a JSON array?</h3>
          <p>Yes. Repeated sibling elements with the same tag name are collected into an array. A single matching child remains a single value.</p>
        </div>
        <div className="faq">
          <h3>Are numbers and true/false values converted to JSON types?</h3>
          <p>No. Text content and attribute values remain strings. Review and explicitly convert values in your application when a number or boolean is required.</p>
        </div>
        <div className="faq">
          <h3>What does #text mean in the output?</h3>
          <p>It stores direct text content when an element also has attributes or child elements. The original order of mixed text and child elements is not preserved.</p>
        </div>
        <div className="faq">
          <h3>Can I convert a scanned XML document or an image?</h3>
          <p>No. XML must be available as text. A picture or scanned page is not an XML document; use OCR only when you are trying to recognize text from an image.</p>
        </div>
        <div className="faq">
          <h3>Does the tool validate my XML against an XSD?</h3>
          <p>No. It checks whether the input can be parsed as XML. It does not validate an XML Schema or application-specific rules.</p>
        </div>
        <div className="faq">
          <h3>Why is my DOCTYPE or custom entity declaration rejected?</h3>
          <p>This converter intentionally does not accept DOCTYPE or custom ENTITY declarations. The restriction avoids processing custom entity definitions in this lightweight browser converter.</p>
        </div>
        <div className="faq">
          <h3>Are my XML documents uploaded?</h3>
          <p>No. The input is parsed in your browser with DOMParser. The tool has no XML file-upload flow and does not send the text to a PicToSpec conversion server.</p>
        </div>
        <div className="faq">
          <h3>Can I convert JSON back to XML?</h3>
          <p>Yes. Use the PicToSpec JSON to XML converter. The reverse conversion has its own mapping rules, so compare the output with your original XML before relying on it.</p>
        </div>
      </section>

      <section>
        <h2>Related PicToSpec tools</h2>
        <ul>
          <li><a href="/xml-to-csv-converter">XML to CSV Converter</a> — flatten repeated XML records into spreadsheet-ready rows.</li>
          <li><a href="/xml-formatter">XML Formatter</a> — make XML easier to read and inspect.</li>
          <li><a href="/json-formatter">JSON Formatter</a> — beautify or minify JSON output.</li>
          <li><a href="/json-validator">JSON Validator</a> — check JSON syntax before using the result.</li>
          <li><a href="/json-to-xml-converter">JSON to XML Converter</a> — convert JSON data in the opposite direction.</li>
          <li><a href="/json-schema-generator">JSON Schema Generator</a> — create a schema starting point from JSON data.</li>
        </ul>
      </section>

      <p className="note">
        Always compare the converted JSON with the original XML when field order, mixed content,
        namespaces or exact data types matter. The output is a conversion result, not a guarantee
        that every XML feature has an equivalent JSON representation.
      </p>
    </section>
  );
}

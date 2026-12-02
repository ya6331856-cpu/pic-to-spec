export default function JsonToXmlGuide() {
  return (
    <section className="seo-page tool-content tool-seo-content json-xml-guide" aria-label="JSON to XML converter guide">
      <p className="kicker">JSON TO XML CONVERTER GUIDE</p>
      <h2>Turn JSON objects and arrays into readable XML</h2>
      <p className="lead">
        JSON and XML both represent structured information, but they use different data models.
        This converter turns valid JSON into an XML document in your browser. JSON object
        properties become child elements, nested objects become nested elements, and array
        entries become repeated item elements at the current parent level. The source array
        property name is omitted. You can choose a root element for object and primitive input.
      </p>
      <p>
        Paste JSON into the input editor, set a root element such as <code>root</code> or
        <code>catalog</code>, then select <strong>Convert to XML</strong>. Review the result,
        copy it or download it as <code>formatted.xml</code>. The converter uses a defined
        element-based mapping; it does not create XML attributes, infer schemas or preserve
        every feature of a separate XML document.
      </p>

      <nav aria-label="On this page" className="json-xml-toc">
        <h3>On this page</h3>
        <ol>
          <li><a href="#what-is-json-to-xml">What JSON to XML conversion does</a></li>
          <li><a href="#how-to-convert-json-to-xml">How to use the converter</a></li>
          <li><a href="#json-to-xml-example">JSON to XML example</a></li>
          <li><a href="#json-xml-mapping">How objects, arrays and values are mapped</a></li>
          <li><a href="#xml-root-and-element-names">Root element and XML element names</a></li>
          <li><a href="#xml-escaping">Special characters and XML escaping</a></li>
          <li><a href="#json-xml-limitations">Important limitations</a></li>
          <li><a href="#json-xml-faqs">Frequently asked questions</a></li>
        </ol>
      </nav>

      <section id="what-is-json-to-xml">
        <h2>What is a JSON to XML converter?</h2>
        <p>
          A <strong>JSON to XML converter</strong> reads a JSON value and writes an XML document
          that represents its content. This is useful when an API, legacy application, data
          exchange process or integration expects XML but your source data is already JSON.
          Objects, arrays and primitive values need explicit mapping rules because JSON does not
          contain XML-specific concepts such as attributes, namespaces, comments or processing
          instructions.
        </p>
        <p>
          PicToSpec uses an element-based conversion. Each object property becomes an XML child element with the same property name. A nested
          object becomes a parent element containing its own child elements. An array becomes
          repeated elements named <code>item</code> at the current parent level; its JSON property
          name is omitted rather than represented by a wrapper element. Strings, numbers and
          booleans become text content, while <code>null</code> becomes an empty element value.
        </p>
      </section>

      <section id="how-to-convert-json-to-xml">
        <h2>How to convert JSON to XML online</h2>
        <ol>
          <li>Paste a valid JSON object, array, string, number, boolean or null value into the input editor. You can also start with the built-in sample.</li>
          <li>Choose the XML root element in the <strong>XML root element</strong> field. It starts as <code>root</code>; you can use a name such as <code>catalog</code> or <code>response</code>. This wrapper is used for object and primitive input. A top-level JSON array is written as item elements without that wrapper in the current implementation.</li>
          <li>Select <strong>Convert to XML</strong>. The converter parses the JSON and builds an XML declaration. Object and primitive inputs are wrapped in the selected root element; a top-level array is emitted directly as item elements.</li>
          <li>Read the output and check how nested objects, arrays, empty values and property names have been represented.</li>
          <li>Select <strong>Copy output</strong> to copy the XML, or <strong>Download file</strong> to save <code>formatted.xml</code>.</li>
          <li>Use <strong>Load sample</strong> to restore the example, then edit the input and convert again when needed.</li>
        </ol>
        <p>
          Editing the input does not automatically refresh the previous output. Run the conversion
          again after making changes, and always review the result against the XML format expected
          by the application receiving it.
        </p>
      </section>

      <section id="json-to-xml-example">
        <h2>JSON to XML example</h2>
        <p>
          This JSON describes a person with a name, an active flag and a list of skills. With the
          default root element <code>root</code>, the converter produces the following XML.
        </p>
        <h3>Example JSON input</h3>
        <pre><code>{'{\n  "person": {\n    "name": "Alex",\n    "active": true,\n    "skills": ["HTML", "CSS"]\n  }\n}'}</code></pre>
        <h3>XML output</h3>
        <pre><code>{'<?xml version="1.0" encoding="UTF-8"?>\\n<root>\\n  <person>\\n    <name>Alex</name>\\n    <active>true</active>\\n    <item>HTML</item>\\n    <item>CSS</item>\\n  </person>\\n</root>'}</code></pre>
        <p>
          The top-level <code>person</code> property becomes a child of <code>root</code>.
          The two <code>item</code> elements are emitted from the <code>skills</code> array,
          but the source property name <code>skills</code> is not included in the XML. The
          boolean value is written as the text <code>true</code>. If you change the root
          field to <code>response</code>, the outer tags become
          <code>&lt;response&gt;</code> and <code>&lt;/response&gt;</code>; the JSON content
          inside remains the same.
        </p>
      </section>

      <section id="json-xml-mapping">
        <h2>How JSON objects, arrays and values are mapped to XML</h2>
        <p>
          The converter follows these rules for the JSON value it receives. Knowing the mapping
          before converting helps you avoid surprises when another system reads the XML.
        </p>
        <div className="uuid-table-wrap">
          <table>
            <thead>
              <tr><th>JSON value</th><th>XML representation</th><th>What to expect</th></tr>
            </thead>
            <tbody>
              <tr>
                <td>Object property</td>
                <td><code>&lt;name&gt;...&lt;/name&gt;</code></td>
                <td>The property name becomes the child element name.</td>
              </tr>
              <tr>
                <td>Nested object</td>
                <td><code>&lt;person&gt;&lt;name&gt;...&lt;/name&gt;&lt;/person&gt;</code></td>
                <td>Each object property is recursively written as a nested child element.</td>
              </tr>
              <tr>
                <td>Array property</td>
                <td><code>&lt;item&gt;one&lt;/item&gt;&lt;item&gt;two&lt;/item&gt;</code></td>
                <td>Entries use the generic <code>item</code> tag at the current parent level. The source array property name is omitted.</td>
              </tr>
              <tr>
                <td>String</td>
                <td><code>&lt;name&gt;Alex&lt;/name&gt;</code></td>
                <td>The string becomes escaped XML text content.</td>
              </tr>
              <tr>
                <td>Number</td>
                <td><code>&lt;count&gt;12&lt;/count&gt;</code></td>
                <td>The number is converted to its JavaScript string representation.</td>
              </tr>
              <tr>
                <td>Boolean</td>
                <td><code>&lt;active&gt;true&lt;/active&gt;</code></td>
                <td>The text is <code>true</code> or <code>false</code>, not an XML boolean attribute.</td>
              </tr>
              <tr>
                <td>Null</td>
                <td><code>&lt;middleName&gt;&lt;/middleName&gt;</code></td>
                <td>The element is present with an empty text value.</td>
              </tr>
              <tr>
                <td>Top-level array</td>
                <td><code>&lt;item&gt;...&lt;/item&gt;\n&lt;item&gt;...&lt;/item&gt;</code></td>
                <td>The array is emitted as root-level item elements. With multiple entries there are multiple document elements, so the output is not well-formed XML. The selected root name is not used as a wrapper.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <h3>Arrays use the generic item tag</h3>
        <p>
          Array entries are not assigned a tag based on their value or a separate schema. For
          example, a JSON property named <code>products</code> that contains an array is converted
          to repeated <code>item</code> elements at the current parent level. There is no
          <code>products</code> wrapper, so the source key is lost in the XML output. If a receiving
          API requires <code>product</code> or a named collection wrapper, adapt the output or use
          a mapping designed for that API.
        </p>
        <h3>JSON properties do not become XML attributes</h3>
        <p>
          A JSON object such as <code>{'{"id": 7, "name": "Pen"}'}</code> becomes child elements
          for <code>id</code> and <code>name</code>. The converter does not automatically turn
          <code>id</code> into an XML attribute like <code>id="7"</code>. Attribute-based XML
          requires an application-specific mapping step.
        </p>
      </section>

      <section id="xml-root-and-element-names">
        <h2>Choosing a root element and valid XML element names</h2>
        <p>
          For JSON objects and primitive values, the root element is the outer wrapper around the
          converted value. The default is <code>root</code>, but you can replace it with a
          meaningful name such as <code>catalog</code>, <code>request</code> or <code>response</code>.
          The converter checks the root name before generating XML. A top-level array is a special
          case: its items are emitted directly, so the selected root name is not used as a wrapper.
        </p>
        <p>
          Property names are also used as XML element names. This implementation accepts names
          that start with an English letter or underscore and continue with English letters,
          numbers, underscores, dots or hyphens. Names that start with a number, contain spaces,
          or include characters such as a colon are rejected. For example, <code>user_name</code>
          and <code>item-2</code> are accepted, while <code>2items</code> and
          <code>user name</code> are not.
        </p>
        <p>
          If your JSON keys contain spaces, punctuation, language-specific characters or names
          required by a particular XML namespace, rename or map those keys before conversion.
          The tool does not automatically invent safe replacement element names because doing so
          could make the receiving application's field mapping incorrect.
        </p>
      </section>

      <section id="xml-escaping">
        <h2>How special characters are escaped in XML</h2>
        <p>
          Text content must not be allowed to break the XML markup. The converter escapes the
          five common XML-sensitive characters in values: ampersand, less-than, greater-than,
          double quote and apostrophe. For example, the text <code>A &amp; B</code> is written
          using <code>&amp;amp;</code> in XML, so the ampersand remains part of the value rather
          than starting an entity reference.
        </p>
        <div className="uuid-table-wrap">
          <table>
            <thead><tr><th>Character in JSON text</th><th>XML entity written by the converter</th></tr></thead>
            <tbody>
              <tr><td><code>&amp;</code></td><td><code>&amp;amp;</code></td></tr>
              <tr><td><code>&lt;</code></td><td><code>&amp;lt;</code></td></tr>
              <tr><td><code>&gt;</code></td><td><code>&amp;gt;</code></td></tr>
              <tr><td><code>"</code></td><td><code>&amp;quot;</code></td></tr>
              <tr><td><code>'</code></td><td><code>&amp;apos;</code></td></tr>
            </tbody>
          </table>
        </div>
        <p>
          This escaping protects ordinary text markup, but it does not remove every character
          forbidden by the XML 1.0 character rules. JSON strings containing disallowed control
          characters should be cleaned or checked before you use the generated document.
        </p>
      </section>

      <section id="json-xml-limitations">
        <h2>Limitations to check before using the XML output</h2>
        <ul>
          <li><strong>No XML attributes:</strong> JSON properties are rendered as child elements. There is no attribute-mapping editor.</li>
          <li><strong>Array property names are lost:</strong> array values become repeated <code>item</code> elements at the current parent level. The source key (for example, <code>products</code>) is not written as a wrapper element.</li>
          <li><strong>No configurable array item tag:</strong> all array entries use the generic element name <code>item</code>.</li>
          <li><strong>Top-level array has no root wrapper:</strong> the selected root name is validated but the array renderer emits only the item elements. With multiple entries this creates multiple document-level elements, which is not well-formed XML. An empty array creates no document element.</li>
          <li><strong>Restricted element names:</strong> the current name check supports a simple ASCII subset. Colons, spaces, leading numbers and many Unicode name characters are rejected.</li>
          <li><strong>No XML schema generation or validation:</strong> the tool does not create an XSD, validate against an XSD, or check application-specific required fields.</li>
          <li><strong>Namespace handling:</strong> it does not create namespace declarations or interpret namespace URIs. Colons are not accepted in root or property names.</li>
          <li><strong>Null values:</strong> null is represented as an empty element value. The output does not add <code>xsi:nil="true"</code>.</li>
          <li><strong>Large numeric values:</strong> JSON numbers are parsed by JavaScript. Very large integers may lose exact precision; preserve exact digits as strings when they matter.</li>
          <li><strong>XML control characters:</strong> the converter escapes markup characters but does not filter every character prohibited by XML 1.0.</li>
          <li><strong>Document-specific features:</strong> comments, CDATA, processing instructions and custom XML declarations cannot be authored from ordinary JSON values by this mapping.</li>
        </ul>
        <p>
          Use this converter for straightforward JSON-to-element XML output. If an integration
          requires attributes, a specific array item name, namespace declarations, schema
          validation or an exact document format, define and test a mapping for that system
          instead of assuming the generic output is interchangeable.
        </p>
      </section>

      <section id="json-xml-privacy">
        <h2>Privacy and browser-based processing</h2>
        <p>
          JSON parsing and XML generation take place in your browser. The converter does not
          upload the input to a PicToSpec conversion server. Copying uses the browser clipboard,
          and downloading creates the XML file in your browser.
        </p>
        <p>
          Local browser processing does not protect data on a shared or compromised device.
          Avoid entering passwords, private keys or confidential records on a public computer,
          and store any downloaded XML according to your own access and retention rules.
        </p>
      </section>

      <section id="json-xml-faqs">
        <h2>Frequently asked questions</h2>
        <div className="faq">
          <h3>How do I convert JSON to XML?</h3>
          <p>Paste valid JSON, choose a root element name and select Convert to XML. Review the XML output, then copy it or download formatted.xml.</p>
        </div>
        <div className="faq">
          <h3>Can I choose the XML root element?</h3>
          <p>Yes. The field starts with root. You can enter another valid name such as catalog or response before converting.</p>
        </div>
        <div className="faq">
          <h3>How are nested JSON objects converted?</h3>
          <p>Each object property becomes a child element. Nested objects become nested parent and child XML elements.</p>
        </div>
        <div className="faq">
          <h3>How are JSON arrays converted to XML?</h3>
          <p>Each array entry becomes a repeated element named item, preserving the array order. The converter does not let you rename that item tag, and it omits the array property's key.</p>
        </div>
        <div className="faq">
          <h3>Can I convert a top-level JSON array?</h3>
          <p>The converter emits top-level array entries as sibling item elements and does not wrap them in the selected root tag. If there are multiple entries, the result has multiple document-level elements and is not well-formed XML. To produce a single root element, place the array inside a JSON object before converting; the array property name will still be omitted.</p>
        </div>
        <div className="faq">
          <h3>Does the converter turn JSON properties into XML attributes?</h3>
          <p>No. Properties become child elements. This tool does not provide a mapping for XML attributes.</p>
        </div>
        <div className="faq">
          <h3>What happens to null, numbers and booleans?</h3>
          <p>Numbers and booleans become text using their JavaScript string representation. Null becomes an element with empty text content.</p>
        </div>
        <div className="faq">
          <h3>Why does the converter reject one of my JSON keys?</h3>
          <p>Each property name is used as an XML element name and must match the tool's supported name pattern. Spaces, colons and names that start with a number are rejected.</p>
        </div>
        <div className="faq">
          <h3>Are ampersands and angle brackets escaped?</h3>
          <p>Yes. The converter escapes ampersands, less-than and greater-than signs, double quotes and apostrophes in text values so they do not become XML markup.</p>
        </div>
        <div className="faq">
          <h3>Does this tool validate the output against an XSD?</h3>
          <p>No. It generates XML from JSON but does not validate the result against an XML Schema or another application's business rules.</p>
        </div>
        <div className="faq">
          <h3>Is my JSON uploaded to a server?</h3>
          <p>No. JSON parsing and XML generation run locally in your browser; the converter does not send your input to a PicToSpec conversion server.</p>
        </div>
        <div className="faq">
          <h3>Can I convert XML back to JSON?</h3>
          <p>Yes. Use the PicToSpec XML to JSON Converter. The reverse direction has different mapping rules, so review the converted data rather than expecting a perfect round trip.</p>
        </div>
      </section>

      <section>
        <h2>Related PicToSpec tools</h2>
        <ul>
          <li><a href="/xml-to-json-converter">XML to JSON Converter</a> — convert XML markup into JSON objects and arrays.</li>
          <li><a href="/json-formatter">JSON Formatter</a> — beautify or minify JSON before converting it.</li>
          <li><a href="/json-validator">JSON Validator</a> — check JSON syntax when the converter reports a parsing error.</li>
          <li><a href="/xml-formatter">XML Formatter</a> — format and inspect XML markup.</li>
          <li><a href="/xml-to-csv-converter">XML to CSV Converter</a> — turn repeated XML records into spreadsheet-ready rows.</li>
          <li><a href="/json-to-csv-converter">JSON to CSV Converter</a> — export JSON arrays to CSV.</li>
        </ul>
      </section>

      <p className="note">
        The output is a generic element-based representation of the JSON value, not a
        schema-specific XML document. Compare it with the target system's requirements and
        validate it with that system before using it in production.
      </p>
    </section>
  );
}

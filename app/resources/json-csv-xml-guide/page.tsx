import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "JSON vs CSV vs XML: Data Format Comparison | PicToSpec",
  description:
    "Understand the differences between JSON, CSV and XML. Compare structure, nested data, spreadsheet compatibility and common use cases before converting files.",
  alternates: { canonical: "/resources/json-csv-xml-guide" },
  openGraph: {
    title: "JSON vs CSV vs XML: Data Format Comparison | PicToSpec",
    description:
      "A practical guide to choosing JSON, CSV or XML for data exchange, spreadsheets and structured documents.",
    type: "article",
    url: "https://pictospec.com/resources/json-csv-xml-guide",
  },
  twitter: {
    card: "summary",
    title: "JSON vs CSV vs XML Guide | PicToSpec",
    description: "Compare three common data formats and choose the right one for your task.",
  },
};

const examples = [
  {
    name: "JSON",
    sample: '{\n  "name": "Asha",\n  "skills": ["HTML", "CSS"]\n}',
    structure: "Objects, arrays, strings, numbers, booleans and null",
    suitable: "APIs, application data, configuration and nested records",
    caution: "A JSON document must follow strict syntax; comments and trailing commas are not valid in standard JSON.",
  },
  {
    name: "CSV",
    sample: 'name,city\nAsha,Mumbai\nRavi,Delhi',
    structure: "Rows and columns of text values",
    suitable: "Tabular records, spreadsheets, imports and exports",
    caution: "CSV has no universal way to represent nested objects or data types; delimiter, quoting and encoding conventions matter.",
  },
  {
    name: "XML",
    sample: '<person>\n  <name>Asha</name>\n  <city>Mumbai</city>\n</person>',
    structure: "Nested elements, attributes and text nodes",
    suitable: "Document-style data, configuration and systems that require XML schemas",
    caution: "Namespaces, attributes and repeated elements need careful mapping when converting to a flat table.",
  },
];

export default function DataFormatsGuidePage() {
  return (
    <main className="legal">
      <a href="/resources" className="back">← All PicToSpec resources</a>
      <p className="kicker">DATA REFERENCE</p>
      <h1>JSON vs CSV vs XML: what is the difference?</h1>
      <p>
        JSON, CSV and XML are common ways to store or exchange data, but they solve different
        problems. JSON handles nested application data, CSV is convenient for tables, and XML
        represents structured documents with elements and attributes. The right choice depends
        on the shape of your data and the software that needs to read it.
      </p>

      <h2>At a glance</h2>
      <div className="table-wrap">
        <table>
          <thead><tr><th>Format</th><th>Data structure</th><th>Common uses</th><th>Important limitation</th></tr></thead>
          <tbody>
            {examples.map((item) => (
              <tr key={item.name}>
                <th scope="row">{item.name}</th>
                <td>{item.structure}</td>
                <td>{item.suitable}</td>
                <td>{item.caution}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h2>JSON example</h2>
      <p>JSON (JavaScript Object Notation) represents data using objects and arrays. It is common in web APIs because it can express nested records and has a straightforward mapping to common programming-language data structures.</p>
      <pre><code>{examples[0].sample}</code></pre>

      <h2>CSV example</h2>
      <p>CSV (Comma-Separated Values) stores tabular data as records and fields. It is useful when each row represents a similar kind of record and users need to open the data in spreadsheet software. Values containing commas, quotes or line breaks must be escaped according to the CSV dialect being used.</p>
      <pre><code>{examples[1].sample}</code></pre>

      <h2>XML example</h2>
      <p>XML (Extensible Markup Language) represents information with nested elements and optional attributes. It is still used in document formats, integrations and systems that depend on XML schemas or namespaces.</p>
      <pre><code>{examples[2].sample}</code></pre>

      <h2>Which format should you use?</h2>
      <ul>
        <li><strong>Choose JSON</strong> when data contains nested objects or arrays, or when exchanging data with a modern web API.</li>
        <li><strong>Choose CSV</strong> when the information is naturally a flat table and needs to be reviewed or edited in a spreadsheet.</li>
        <li><strong>Choose XML</strong> when a receiving system requires XML, or when document structure, attributes, namespaces or schema validation are important.</li>
      </ul>

      <h2>What changes when you convert between formats?</h2>
      <p>
        Conversion is not always a one-to-one translation. A nested JSON object may need to be
        flattened into columns for CSV. XML attributes and repeated elements need explicit
        mapping. CSV values are usually text, so converting them to JSON does not automatically
        tell the converter whether a value such as 00123 is an identifier or a number. Review
        column names, empty values, repeated records and data types after conversion.
      </p>

      <h2>Try the related PicToSpec tools</h2>
      <ul>
        <li><a href="/json-formatter">JSON Formatter &amp; Validator</a> — format JSON and check its syntax.</li>
        <li><a href="/json-diff">JSON Diff</a> — compare two JSON documents.</li>
        <li><a href="/csv-json-converter">CSV to JSON Converter</a> — turn tabular CSV records into JSON.</li>
        <li><a href="/json-to-csv-converter">JSON to CSV Converter</a> — export suitable JSON records as CSV.</li>
        <li><a href="/xml-to-csv-converter">XML to CSV Converter</a> — map XML records into spreadsheet-ready rows.</li>
        <li><a href="/xml-to-json-converter">XML to JSON Converter</a> — convert XML data into JSON.</li>
      </ul>


      <h2>Understand the data shape before converting</h2>
      <p>
        The safest format depends on whether your records are flat, nested or document-oriented.
        A customer list with one row per customer is naturally tabular. An API response containing
        addresses, orders and arrays of products is nested. A document with named elements,
        attributes and namespaces may rely on XML-specific structure. Decide what one output row
        should represent before flattening nested data.
      </p>
      <h2>Data types and values can change during conversion</h2>
      <p>
        CSV cells are text fields governed by a delimiter and quoting convention; CSV itself does
        not declare a universal data type for each column. A value such as <code>00123</code>
        might be a postal code or identifier, not the number 123. Dates, decimal separators,
        leading zeros, empty strings and null values need deliberate handling when moving between
        formats. Open exported data in a text editor as well as a spreadsheet when exact values
        matter.
      </p>
      <h2>CSV quoting, delimiters and encoding</h2>
      <p>
        A CSV field may contain a comma, quotation mark or line break. Correct CSV writers quote
        fields when needed and escape embedded quotation marks according to the chosen dialect.
        Not every application uses a comma: some regional spreadsheet settings use a semicolon
        or another delimiter. Text encoding also matters when files contain accented characters
        or non-Latin scripts. If columns appear in one cell or characters look corrupted, check
        the delimiter and encoding selected by the importing application.
      </p>
      <h2>Nested JSON and XML do not always fit into a flat table</h2>
      <p>
        Consider an order with several line items. A CSV export must decide whether to create one
        row per order, one row per line item, or repeat order fields across several rows. A
        nested XML element may become a column, a repeated row or a separate related table.
        Different choices can produce different row counts and may lose relationships if the
        mapping is not documented. Review the conversion rules before using the result for
        reporting or database imports.
      </p>
      <h2>Validation checklist before sharing or importing data</h2>
      <ol>
        <li>Check that the source file is complete and uses the expected encoding.</li>
        <li>Validate JSON syntax or XML well-formedness before conversion.</li>
        <li>Confirm the CSV delimiter, header row and quoting rules.</li>
        <li>Check row counts and compare a few records against the source.</li>
        <li>Verify identifiers with leading zeros, dates, decimals, nulls and empty values.</li>
        <li>Inspect repeated or nested records to confirm relationships were not flattened incorrectly.</li>
        <li>Test the output in the exact application or API that will consume it.</li>
      </ol>
      <h2>Common conversion problems</h2>
      <h3>CSV opens with every value in one column</h3>
      <p>The spreadsheet may expect a different delimiter. Use its import wizard and choose the delimiter used by the file instead of opening it with automatic detection.</p>
      <h3>Leading zeros disappear</h3>
      <p>The spreadsheet may interpret an identifier as a number. Import that column as text and preserve the original source value.</p>
      <h3>JSON conversion fails</h3>
      <p>Check for missing commas, unquoted property names, single-quoted strings, trailing commas and comments. Standard JSON requires double-quoted strings and does not permit comments.</p>
      <h3>XML data is missing from a CSV export</h3>
      <p>Look for attributes, namespaces, repeated child elements and nested structures. A flat table requires mapping decisions; not every XML feature has a direct CSV equivalent.</p>
      <h3>Characters look incorrect</h3>
      <p>Check the file encoding and the import settings of the receiving program. Re-exporting with a suitable Unicode encoding may solve the issue, but verify the data rather than guessing.</p>
      <h2>Security and privacy when handling data</h2>
      <p>
        Data files can contain personal information, credentials or business records. Remove
        unnecessary sensitive fields before sharing, use trusted destinations, and check the
        privacy practices of any service receiving the file. Do not treat a successful conversion
        as proof that the output is safe to publish.
      </p>
      <h2>Choose the next step</h2>
      <ul>
        <li>Use <a href="/json-formatter">JSON Formatter</a> to make JSON easier to read and check its syntax.</li>
        <li>Use <a href="/json-validator">JSON Validator</a> to identify invalid JSON.</li>
        <li>Use <a href="/csv-json-converter">CSV to JSON</a> when each CSV record should become a JSON record.</li>
        <li>Use <a href="/json-to-csv-converter">JSON to CSV</a> when the source records can be represented as rows and columns.</li>
        <li>Use <a href="/xml-to-csv-converter">XML to CSV</a> when you have decided how nested XML records should map to rows.</li>
      </ul>

      <h2>Frequently asked questions</h2>
      <h3>Is JSON better than CSV?</h3>
      <p>Neither is universally better. JSON is more suitable for nested structured data, while CSV is simpler for flat tables and spreadsheet workflows.</p>
      <h3>Can CSV store nested data?</h3>
      <p>CSV has rows and columns but no standard nested-object model. Nested data must be flattened or encoded into individual cells using an agreed convention.</p>
      <h3>Does converting XML to CSV preserve everything?</h3>
      <p>Not necessarily. Attributes, namespaces, repeated elements and nested structures may need mapping decisions before they fit into rows and columns.</p>
      <h3>Which format is easiest to read?</h3>
      <p>For a simple table, CSV is easy to scan. For nested application data, JSON is often easier to work with. XML can be clear for document-like structures but may be more verbose.</p>

      <p><a href="/resources">Browse all reference guides</a> · <a href="/about">About PicToSpec</a> · <a href="/">Browse free tools</a></p>
    </main>
  );
}

import ToolStructuredData from "@/components/ToolStructuredData";

export default function JsonFormatterGuide() {
  return (
    <section
      className="seo-page tool-content tool-seo-content json-formatter-guide"
      aria-label="JSON formatter guide"
    >
      <ToolStructuredData
        path="/json-formatter"
        name="JSON Formatter"
        description="Format, beautify, minify and validate JSON syntax in your browser with selectable indentation and compact output."
        applicationCategory="DeveloperApplication"
        features={[
          "Format and beautify valid JSON",
          "Choose two-space or four-space indentation",
          "Generate compact minified JSON",
          "Check JSON syntax with the browser JSON parser",
          "Copy formatted output",
          "Process input locally in the browser",
        ]}
      />

      <nav aria-label="On this page" className="json-formatter-toc">
        <h3>On this page</h3>
        <ol>
          <li><a href="#what-is-json-formatter">What a JSON formatter does</a></li>
          <li><a href="#format-vs-minify">Format JSON vs minify JSON</a></li>
          <li><a href="#how-to-use-json-formatter">How to use this JSON formatter</a></li>
          <li><a href="#json-format-example">JSON formatting example</a></li>
          <li><a href="#valid-json-syntax">Rules for valid JSON</a></li>
          <li><a href="#json-formatter-validation">What validation checks</a></li>
          <li><a href="#json-formatter-limitations">Limitations and common errors</a></li>
          <li><a href="#json-formatter-faq">Frequently asked questions</a></li>
        </ol>
      </nav>

      <section id="what-is-json-formatter">
        <h2>What is a JSON formatter?</h2>
        <p className="lead">
          A JSON formatter, also called a JSON beautifier, takes JSON text and rewrites it with
          consistent spacing and indentation so nested objects and arrays are easier to read.
          PicToSpec also checks the JSON syntax while formatting: it parses your input in the
          browser and displays the result only when parsing succeeds.
        </p>
        <p>
          JSON (JavaScript Object Notation) is a text format commonly used for API responses,
          configuration files, application settings and data exchange. Minified JSON is compact
          but can be difficult to inspect. A formatted JSON document uses line breaks and
          indentation to make its structure easier to follow.
        </p>
        <p>
          This tool works on the JSON text you paste into its input box. It does not fetch a URL,
          call an API, run code contained in the text, or check your data against an application
          schema.
        </p>
      </section>

      <section id="format-vs-minify">
        <h2>Format JSON vs minify JSON</h2>
        <div className="uuid-table-wrap">
          <table>
            <thead>
              <tr><th>Action</th><th>What it does</th><th>Best use</th></tr>
            </thead>
            <tbody>
              <tr>
                <td><strong>Format &amp; validate JSON</strong></td>
                <td>Parses the JSON and writes it with your selected indentation.</td>
                <td>Reading, reviewing, debugging and editing nested data.</td>
              </tr>
              <tr>
                <td><strong>Minify JSON</strong></td>
                <td>Parses the JSON and writes a compact version without optional whitespace.</td>
                <td>Reducing the text size of JSON sent or stored where compact JSON is useful.</td>
              </tr>
              <tr>
                <td><strong>No indentation</strong></td>
                <td>Formatting with this setting also produces compact output.</td>
                <td>When you want the format action without indentation.</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Formatting and minifying are two display forms of the same parsed JSON structure for
          ordinary values. Neither action intentionally adds, removes or renames object
          properties. However, JSON numbers are parsed as JavaScript numbers, so extremely large
          or high-precision numeric values can lose exact digits. Keep identifiers and exact
          decimal amounts as JSON strings when their original digits must be preserved.
        </p>
      </section>

      <section id="how-to-use-json-formatter">
        <h2>How to use the JSON Formatter online</h2>
        <ol>
          <li>Copy the JSON text from your API response, configuration file, editor or other source.</li>
          <li>Paste it into the input box labelled <strong>JSON Formatter and Validator</strong>.</li>
          <li>Choose <strong>2 spaces</strong> for compact readable indentation or <strong>4 spaces</strong> for a wider nested layout. Choose <strong>No indentation</strong> when you want compact output.</li>
          <li>Select <strong>Format &amp; validate JSON</strong> to beautify the parsed data, or select <strong>Minify JSON</strong> to create compact output.</li>
          <li>If the input is valid, review the result and use <strong>Copy result</strong> to copy it to your clipboard.</li>
          <li>When you edit the input, run the formatter again. The previous result is cleared when the input changes.</li>
        </ol>
        <p>
          The output does not update automatically while you type. You must select one of the
          formatting actions after pasting or editing the JSON. The current page provides a
          copy action for the result; it does not include a file upload or download control.
        </p>
      </section>

      <section id="json-format-example">
        <h2>JSON formatter example</h2>
        <p>
          Here is a compact JSON object. It contains a string, a boolean and an array. Formatting
          makes the nested structure easier to inspect without changing the intended fields.
        </p>
        <h3>Before: compact JSON</h3>
        <pre><code>{'{"name":"PicToSpec","active":true,"tools":["JSON Formatter","JSON Validator"]}'}</code></pre>
        <h3>After: formatted with two spaces</h3>
        <pre><code>{'{\n  "name": "PicToSpec",\n  "active": true,\n  "tools": [\n    "JSON Formatter",\n    "JSON Validator"\n  ]\n}'}</code></pre>
        <h3>Minified output</h3>
        <pre><code>{'{"name":"PicToSpec","active":true,"tools":["JSON Formatter","JSON Validator"]}'}</code></pre>
        <p>
          The property names, strings, boolean value and array order stay in the same structure.
          Only whitespace and indentation differ in this example.
        </p>
      </section>

      <section id="valid-json-syntax">
        <h2>Rules for valid JSON syntax</h2>
        <p>
          JSON has stricter syntax than a JavaScript object literal. A document must use double
          quotes around property names and string values, commas between items, and matching
          braces and brackets. The final item in an object or array must not have a trailing comma.
        </p>
        <div className="uuid-table-wrap">
          <table>
            <thead><tr><th>Valid JSON</th><th>Not valid standard JSON</th></tr></thead>
            <tbody>
              <tr>
                <td><code>{"{&quot;name&quot;:&quot;Asha&quot;}"}</code></td>
                <td><code>{"{'name':'Asha'}"}</code> — single quotes</td>
              </tr>
              <tr>
                <td><code>{"[1, 2, 3]"}</code></td>
                <td><code>{"[1, 2, 3,]"}</code> — trailing comma</td>
              </tr>
              <tr>
                <td><code>{"{&quot;count&quot;: 3}"}</code></td>
                <td><code>{"{count: 3}"}</code> — unquoted property name</td>
              </tr>
              <tr>
                <td><code>{"{&quot;enabled&quot;: true}"}</code></td>
                <td><code>{"{&quot;enabled&quot;: True}"}</code> — use lowercase true/false</td>
              </tr>
              <tr>
                <td><code>{"{&quot;note&quot;: null}"}</code></td>
                <td><code>{"{&quot;note&quot;: undefined}"}</code> — undefined is not a JSON value</td>
              </tr>
              <tr>
                <td><code>{"{&quot;items&quot;: []}"}</code></td>
                <td><code>{"{/* comment */ &quot;items&quot;: []}"}</code> — comments are not part of JSON syntax</td>
              </tr>
            </tbody>
          </table>
        </div>
        <p>
          Valid JSON values include objects, arrays, strings, numbers, <code>true</code>,
          <code>false</code> and <code>null</code>. The input does not have to be an object at
          the top level; a valid JSON array or primitive value can also be parsed and formatted.
        </p>
      </section>

      <section id="json-formatter-validation">
        <h2>What does JSON validation check?</h2>
        <p>
          The formatter uses the browser's built-in <code>JSON.parse</code> function. If the
          text follows JSON syntax, it parses the value and then creates formatted or minified
          output with <code>JSON.stringify</code>. If parsing fails, the page shows the error
          message provided by the browser's JavaScript engine.
        </p>
        <p>
          This is <strong>syntax validation</strong>, not JSON Schema validation. A document can
          be valid JSON and still be unsuitable for a particular API. For example, an API may
          require a field named <code>userId</code>, expect a number instead of a string, or limit
          the allowed values of a property. This page does not know those application-specific
          requirements.
        </p>
      </section>

      <section id="json-formatter-limitations">
        <h2>Limitations and common JSON formatting errors</h2>
        <ul>
          <li><strong>Comments are not accepted:</strong> remove <code>//</code> and <code>/* ... */</code> comments before formatting standard JSON.</li>
          <li><strong>Single quotes are not accepted:</strong> use double quotes for property names and string values.</li>
          <li><strong>No trailing commas:</strong> remove a comma after the last property or array item.</li>
          <li><strong>Schema is not checked:</strong> the tool checks JSON syntax only, not API fields, data types required by an application, or business rules.</li>
          <li><strong>Numbers use JavaScript precision:</strong> integers beyond the safe integer range and high-precision decimals may not retain every original digit after parsing. Represent exact identifiers or values as strings where appropriate.</li>
          <li><strong>Keys are not sorted:</strong> the formatter does not provide alphabetical sorting or a custom property-ordering feature.</li>
          <li><strong>No file download:</strong> the current interface displays the output and provides a copy action. You can paste the copied text into your own file editor.</li>
          <li><strong>No automatic formatting:</strong> editing the input clears the old result; run Format or Minify again to create a new result.</li>
          <li><strong>Large inputs use browser resources:</strong> very large JSON documents may take longer to parse and display, depending on your device and browser.</li>
        </ul>
        <p>
          If you need to compare two JSON documents, use a JSON diff tool. If you need to check
          required fields or data types for an API, validate the output against that API's
          documented schema separately.
        </p>
      </section>

      <section id="json-formatter-privacy">
        <h2>Privacy: JSON is formatted in your browser</h2>
        <p>
          JSON parsing and formatting run locally in your browser. This tool does not send the
          text you enter to a PicToSpec JSON-processing server. The copy button uses your
          browser's clipboard permission.
        </p>
        <p>
          Local processing does not make a shared or compromised device safe. Avoid pasting
          passwords, access tokens, private keys or confidential records on public devices, and
          handle copied JSON according to your organisation's data rules.
        </p>
      </section>

      <section id="json-formatter-faq">
        <h2>Frequently asked questions</h2>
        <div className="faq">
          <h3>Is this JSON formatter free?</h3>
          <p>Yes. You can format, beautify, minify and check JSON syntax with the free PicToSpec browser-based tool.</p>
        </div>
        <div className="faq">
          <h3>What is the difference between beautifying and minifying JSON?</h3>
          <p>Beautifying adds line breaks and indentation to make nested data easier to read. Minifying removes optional whitespace to create compact JSON text.</p>
        </div>
        <div className="faq">
          <h3>Can I choose two-space or four-space indentation?</h3>
          <p>Yes. Select 2 spaces or 4 spaces before choosing Format &amp; validate JSON. The No indentation option produces compact output.</p>
        </div>
        <div className="faq">
          <h3>Does the formatter validate JSON?</h3>
          <p>It checks whether the input can be parsed as standard JSON. It does not validate a JSON Schema or application-specific rules.</p>
        </div>
        <div className="faq">
          <h3>Why am I getting a JSON syntax error?</h3>
          <p>Common causes include single quotes, missing double quotes around property names, trailing commas, comments, missing commas, or unclosed braces and brackets. The exact parser message can vary by browser.</p>
        </div>
        <div className="faq">
          <h3>Can I format a JSON array or a single value?</h3>
          <p>Yes. The browser JSON parser accepts top-level objects, arrays, strings, numbers, booleans and null when they are valid JSON.</p>
        </div>
        <div className="faq">
          <h3>Does formatting JSON change the data?</h3>
          <p>For ordinary values, formatting changes whitespace and indentation rather than intentionally changing the JSON structure. Very large or high-precision numbers can lose exact digits because JavaScript parses them as numbers.</p>
        </div>
        <div className="faq">
          <h3>Does this tool sort JSON keys?</h3>
          <p>No. It formats the parsed value but does not provide alphabetical key sorting or a custom key-ordering control.</p>
        </div>
        <div className="faq">
          <h3>Can I download the formatted JSON?</h3>
          <p>The current tool provides a Copy result button rather than a download button. Copy the output and paste it into a local .json file or your code editor.</p>
        </div>
        <div className="faq">
          <h3>Does this tool execute JavaScript code?</h3>
          <p>No. It parses JSON data only. JSON text is not executed as a script by the formatter.</p>
        </div>
        <div className="faq">
          <h3>Is my JSON uploaded to a server?</h3>
          <p>No. JSON parsing and formatting happen in your browser; your input is not sent to a PicToSpec JSON-processing server.</p>
        </div>
        <div className="faq">
          <h3>How can I compare two JSON files?</h3>
          <p>Use the PicToSpec JSON Diff Tool to compare two JSON values and inspect their differences.</p>
        </div>
      </section>

      <section>
        <h2>Related PicToSpec developer tools</h2>
        <ul>
          <li><a href="/json-validator">JSON Validator</a> — check JSON syntax and inspect parsing errors.</li>
          <li><a href="/json-diff">JSON Diff Tool</a> — compare two JSON documents and find differences.</li>
          <li><a href="/json-to-csv-converter">JSON to CSV Converter</a> — turn supported JSON data into CSV rows.</li>
          <li><a href="/json-to-xml-converter">JSON to XML Converter</a> — convert JSON objects and arrays into XML.</li>
          <li><a href="/csv-json-converter">CSV to JSON Converter</a> — convert CSV data into JSON.</li>
        </ul>
      </section>

      <p className="note">
        Always review formatted output and test it with the application that will consume it.
        Valid JSON syntax does not guarantee that the data matches an API's schema or business rules.
      </p>
    </section>
  );
}

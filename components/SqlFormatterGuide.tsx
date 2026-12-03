"use client";

export default function SqlFormatterGuide() {
  return (
    <article className="tool-content" aria-label="SQL Formatter complete guide">
      <header>
        <p className="kicker">SQL FORMATTER KNOWLEDGE CENTRE</p>
        <h2>How to Format SQL Queries: A Practical Guide</h2>
        <p>
          SQL (Structured Query Language) is used to read and manage data in relational
          databases. A query can be correct but difficult to review when clauses, conditions
          and column names are crowded onto one line. A SQL formatter adds consistent
          whitespace and line breaks so the query is easier to scan, discuss and maintain.
        </p>
        <p>
          PicToSpec's SQL Formatter is a lightweight, browser-based text formatter. It places
          common SQL clauses on separate lines, uppercases a selected set of SQL keywords,
          adds spacing around common operators, and breaks comma-separated items onto new
          lines. It is a lexical formatter, not a full SQL parser or database-aware query
          validator, so always review the formatted result before using it.
        </p>
      </header>

      <nav aria-label="Guide contents">
        <h3>Guide contents</h3>
        <ol>
          <li><a href="#sql-format-meaning">What SQL formatting means</a></li>
          <li><a href="#sql-format-why">Why readable SQL matters</a></li>
          <li><a href="#sql-format-steps">How to use this formatter</a></li>
          <li><a href="#sql-format-example">Before-and-after example</a></li>
          <li><a href="#sql-format-layout">How the formatter lays out a query</a></li>
          <li><a href="#sql-format-keywords">Keyword capitalization</a></li>
          <li><a href="#sql-format-strings">Strings, quoted identifiers and comments</a></li>
          <li><a href="#sql-format-statements">Multiple statements and punctuation</a></li>
          <li><a href="#sql-format-limits">Important formatting limitations</a></li>
          <li><a href="#sql-format-not-validator">Formatting is not validation or execution</a></li>
          <li><a href="#sql-format-dialects">SQL dialects and compatibility</a></li>
          <li><a href="#sql-format-privacy">Privacy and browser processing</a></li>
          <li><a href="#sql-format-review">How to review a formatted query safely</a></li>
          <li><a href="#sql-format-troubleshooting">Troubleshooting</a></li>
          <li><a href="#sql-format-related">Related developer tools</a></li>
          <li><a href="#sql-format-faq">Frequently asked questions</a></li>
        </ol>
      </nav>

      <section id="sql-format-meaning">
        <h2>1. What does a SQL formatter do?</h2>
        <p>
          A SQL formatter changes the presentation of SQL text without being intended to
          change the requested database operation. It uses spaces, indentation and line
          breaks to make clauses and expressions easier to identify. For example, SELECT,
          FROM, WHERE, GROUP BY and ORDER BY can each start on their own line instead of
          appearing in one long statement.
        </p>
        <p>
          Formatting is useful when a query is shared with a colleague, saved in a code
          repository, included in a report, reviewed during debugging or maintained over
          time. A consistent layout can make it easier to notice a missing condition,
          unexpected join or misplaced clause. It does not prove that the SQL is correct.
        </p>
        <p>
          This page formats SQL text entered in the editor. It does not connect to a
          database, retrieve table definitions, inspect column types or execute a query.
        </p>
      </section>

      <section id="sql-format-why">
        <h2>2. Why readable SQL matters</h2>
        <ul>
          <li><strong>Review:</strong> separate clauses make it easier to follow the query's structure.</li>
          <li><strong>Debugging:</strong> conditions and joins are easier to locate when they are not hidden in a long line.</li>
          <li><strong>Team work:</strong> a consistent style helps reviewers compare changes and discuss the same part of a query.</li>
          <li><strong>Maintenance:</strong> a readable query is generally easier to extend when filters, columns or joins change.</li>
          <li><strong>Learning:</strong> line breaks can help beginners recognise the typical order of SQL clauses.</li>
        </ul>
        <p>
          Formatting does not make a slow query faster by itself. Performance depends on
          the database engine, schema, indexes, data distribution, query plan and workload.
          Use database query-plan tools when you need to investigate performance.
        </p>
      </section>

      <section id="sql-format-steps">
        <h2>3. How to use the PicToSpec SQL Formatter</h2>
        <ol>
          <li>Open the SQL Formatter page and review the sample query shown in the editor.</li>
          <li>Paste your SQL query into the SQL query text area. You can also type directly into it.</li>
          <li>Select <strong>Format SQL</strong> to apply the formatter to the query in the editor.</li>
          <li>Review the formatted output shown below the controls. The output also updates as the input changes.</li>
          <li>Select <strong>Copy formatted SQL</strong> to copy the result, or choose <strong>Download .sql</strong> to save it as a SQL text file.</li>
          <li>Check the result in your own editor and database environment before running it.</li>
        </ol>
        <p>
          The <strong>Load sample</strong> button restores the example SELECT statement. Use
          it to see the general layout or to replace the current text with the demonstration
          query. Copying requires clipboard permission in browsers that restrict clipboard access.
        </p>
      </section>

      <section id="sql-format-example">
        <h2>4. SQL formatting example</h2>
        <p>A compact query can be difficult to scan when all clauses run together:</p>
        <pre><code>{`select id, name, email from users where active = true and created_at >= '2026-01-01' order by created_at desc limit 20;`}</code></pre>
        <p>The formatter lays out the same example with visible clause breaks and comma-separated fields:</p>
        <pre><code>{`SELECT id,
  name,
  email
FROM users
WHERE active = true AND created_at >= '2026-01-01'
ORDER BY created_at DESC
LIMIT 20;`}</code></pre>
        <p>
          The main difference is presentation: keywords are capitalized, list items and
          clauses are separated, and common operators receive readable spacing. The example
          is illustrative; review the output produced for your own query.
        </p>
      </section>

      <section id="sql-format-layout">
        <h2>5. How this formatter lays out a query</h2>
        <p>
          The current implementation tokenizes SQL text and then applies a set of formatting
          rules. It is not building a complete database syntax tree. Its rules include:
        </p>
        <ul>
          <li><strong>Clause breaks:</strong> common clauses such as SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT and OFFSET are placed on separate lines.</li>
          <li><strong>Statement types:</strong> common INSERT, UPDATE, DELETE and table-definition phrases have dedicated line-break rules.</li>
          <li><strong>Joins:</strong> common JOIN forms and ON conditions are given separate lines to make relationships easier to inspect.</li>
          <li><strong>Comma-separated items:</strong> a comma is followed by a line break, which helps lists of columns and values stand out.</li>
          <li><strong>Semicolons:</strong> a semicolon ends the current formatted line and separates statements visually.</li>
          <li><strong>Operators:</strong> common comparison, arithmetic and logical operators receive surrounding spaces.</li>
          <li><strong>Indentation:</strong> the formatter uses two spaces for the indentation it applies, including recognised subquery parentheses.</li>
        </ul>
        <p>
          The exact layout is rule-based. It does not offer controls for tabs versus spaces,
          indentation width, keyword case, comma placement, line length or a custom style
          profile.
        </p>
      </section>

      <section id="sql-format-keywords">
        <h2>6. SQL keyword capitalization</h2>
        <p>
          SQL keywords are commonly written in uppercase in formatted examples because that
          makes them visually distinct from table names, column names and values. The
          formatter uppercases words from its built-in keyword list, such as SELECT, FROM,
          WHERE, JOIN, AND, OR, INSERT, UPDATE, DELETE, CREATE, ALTER, DROP, GROUP BY and
          ORDER BY.
        </p>
        <p>
          This is a style choice, not a requirement imposed by every database. The tool does
          not provide a setting to keep keywords lowercase or to choose a different
          capitalization convention. It also does not change every possible keyword from
          every SQL dialect.
        </p>
      </section>

      <section id="sql-format-strings">
        <h2>7. Strings, quoted identifiers and comments</h2>
        <p>
          Text inside single quotes, double quotes and backticks is treated as a quoted
          token by the formatter. It also recognises common line comments that start with
          two hyphens and block comments enclosed by slash-star and star-slash. This helps
          prevent ordinary keywords inside those quoted sections from being uppercased as
          if they were SQL clauses.
        </p>
        <p>
          The formatter preserves the content of recognised quoted tokens and comments while
          changing surrounding whitespace and line layout. It is not a complete SQL
          string-literal parser. Vendor-specific quoting, escape rules, dollar-quoted strings,
          bracket-quoted identifiers, nested comments or unusual procedural syntax may not
          be handled as expected.
        </p>
        <p>
          When a query contains complex strings, dynamic SQL or comments that carry
          important alignment, compare the formatted output with the original before using it.
        </p>
      </section>

      <section id="sql-format-statements">
        <h2>8. Multiple statements, commas and parentheses</h2>
        <p>
          A semicolon is treated as a statement boundary for layout, so the next statement
          starts on a new line. Commas also create line breaks. This can make long SELECT
          lists easier to read, but it can also produce more lines than a style guide that
          keeps short lists together.
        </p>
        <p>
          Parentheses are tokenized. The formatter adds extra indentation when it recognises
          a SELECT or WITH subquery immediately after an opening parenthesis. Parentheses
          used for ordinary function calls, arithmetic expressions, type declarations or
          vendor-specific syntax do not receive a full syntax-aware indentation treatment.
        </p>
        <p>
          The tool does not sort columns, reorder conditions, remove unused fields, rewrite
          joins or simplify expressions. It is intended to lay out the text, not redesign
          the query.
        </p>
      </section>

      <section id="sql-format-limits">
        <h2>9. Important formatting limitations</h2>
        <p>
          The formatter is deliberately lightweight. It uses token and keyword rules rather
          than a full SQL grammar. Because SQL syntax differs between database products, a
          query that uses advanced or vendor-specific features may need manual cleanup.
        </p>
        <ul>
          <li>There is no database connection, schema inspection or query execution.</li>
          <li>There is no syntax-validation or error-location report.</li>
          <li>There is no SQL dialect selector for PostgreSQL, MySQL, SQL Server, SQLite, Oracle or other engines.</li>
          <li>There are no settings for indentation width, tabs, line length or keyword case.</li>
          <li>It does not guarantee a preferred style for nested expressions, window clauses, stored procedures or dynamic SQL.</li>
          <li>It does not optimise the query, change indexes, explain a query plan or check permissions.</li>
          <li>It does not import a .sql file directly; paste the query into the editor.</li>
        </ul>
        <p>
          If precise dialect-aware formatting is essential, use a formatter designed for the
          database and SQL features used by your project, then review its output.
        </p>
      </section>

      <section id="sql-format-not-validator">
        <h2>10. Formatting is not validation or query execution</h2>
        <p>
          A formatter can make an invalid query look tidy. This tool does not connect to
          PostgreSQL, MySQL, SQL Server, SQLite or another database to check whether a table,
          column, function or keyword exists. It does not verify permissions or whether the
          query is safe to run.
        </p>
        <p>
          A formatted query should still be tested in the correct database environment. For
          a query that changes data, check the WHERE clause and affected-row scope carefully.
          For production work, follow your team's review, backup, transaction and approval
          process. Never treat visual formatting as proof that a query is harmless.
        </p>
      </section>

      <section id="sql-format-dialects">
        <h2>11. SQL dialects and compatibility</h2>
        <p>
          Most relational databases share common SQL concepts, but they do not implement
          exactly the same grammar or functions. Identifier quoting, date arithmetic,
          pagination, JSON operators, procedural blocks, conflict handling and special
          clauses can vary between engines and versions.
        </p>
        <p>
          PicToSpec recognises a set of common SQL keywords and operators. It does not detect
          the database product automatically and does not promise a dialect-specific result.
          If a query uses syntax such as vendor-specific operators, special string quoting,
          stored procedures or extensions, review the output manually or use a dialect-aware
          formatter.
        </p>
      </section>

      <section id="sql-format-privacy">
        <h2>12. Privacy and browser processing</h2>
        <p>
          The SQL input and formatting routines are handled in the browser. The current
          formatter code does not send the SQL text to a PicToSpec processing endpoint and
          does not connect to your database. The Download .sql action creates a local
          browser download from the formatted text.
        </p>
        <p>
          Browser-local processing does not protect data from other people or software that
          can access your device. Avoid pasting passwords, production credentials, personal
          information or confidential business data into any tool unless you are authorised
          to do so. Keep sensitive SQL files in approved storage.
        </p>
      </section>

      <section id="sql-format-review">
        <h2>13. How to review a formatted query safely</h2>
        <ol>
          <li>Keep an untouched copy of the original query.</li>
          <li>Compare the original and formatted text, checking that operators, identifiers, literals and comments remain where expected.</li>
          <li>Check parentheses, commas, aliases, join conditions and semicolons, especially in nested or dialect-specific SQL.</li>
          <li>Run syntax checks using the database engine and version that the query is intended for.</li>
          <li>Use a test database or an approved read-only environment when possible.</li>
          <li>For UPDATE or DELETE statements, verify the target rows and WHERE condition before execution.</li>
          <li>Follow your normal code review and production change process.</li>
        </ol>
      </section>

      <section id="sql-format-troubleshooting">
        <h2>14. Troubleshooting common problems</h2>
        <ul>
          <li><strong>The output looks unchanged:</strong> the query may already be close to the formatter's style, or it may contain syntax that does not match its common formatting rules.</li>
          <li><strong>A vendor-specific query looks unusual:</strong> the formatter does not have a dialect selector. Review the result manually or use a dialect-aware formatter.</li>
          <li><strong>Every selected column appears on a new line:</strong> commas create line breaks by design. This is useful for long lists but may be more vertical than your preferred style.</li>
          <li><strong>A nested expression is not indented as expected:</strong> extra indentation is applied only to recognised SELECT or WITH subqueries after an opening parenthesis.</li>
          <li><strong>Quoted text looks different around it:</strong> inspect string escaping, identifier quoting and comment syntax. The tool is not a complete SQL parser.</li>
          <li><strong>The query does not run after formatting:</strong> formatting does not validate SQL. Compare it with the original and check it using the target database engine.</li>
          <li><strong>Copy does not work:</strong> allow clipboard access for the page or use the Download .sql option instead.</li>
          <li><strong>The download does not appear:</strong> check your browser's download permission and downloads list.</li>
        </ul>
      </section>

      <section id="sql-format-related">
        <h2>15. Related developer tools</h2>
        <ul>
          <li><a href="/json-formatter">JSON Formatter</a> — beautify, minify and check JSON syntax.</li>
          <li><a href="/sql-to-json-converter">SQL to JSON Converter</a> — convert supported SQL INSERT data into JSON.</li>
          <li><a href="/json-validator">JSON Validator</a> — check JSON syntax separately from formatting.</li>
          <li><a href="/json-diff">JSON Diff</a> — compare two JSON structures and inspect changes.</li>
          <li><a href="/csv-json-converter">CSV to JSON Converter</a> — convert tabular CSV data into JSON.</li>
          <li><a href="/xml-formatter">XML Formatter</a> — make XML markup easier to read.</li>
        </ul>
      </section>

      <section id="sql-format-faq">
        <h2>16. Frequently asked questions</h2>
        <div className="faq"><h3>1. What is a SQL formatter?</h3><p>A SQL formatter adjusts whitespace, capitalization and line breaks so a query is easier to read. It does not necessarily validate or execute the query.</p></div>
        <div className="faq"><h3>2. Is this SQL formatter free?</h3><p>Yes. You can format SQL text in the browser without creating an account.</p></div>
        <div className="faq"><h3>3. Does the formatter run my SQL query?</h3><p>No. It only formats the text. It does not connect to a database or run SQL commands.</p></div>
        <div className="faq"><h3>4. Does it validate SQL syntax?</h3><p>No. It is a lexical formatter, not a SQL parser or validator. Use the target database engine to check syntax.</p></div>
        <div className="faq"><h3>5. Which SQL clauses are formatted?</h3><p>Common clauses include SELECT, FROM, WHERE, GROUP BY, HAVING, ORDER BY, LIMIT, OFFSET, JOIN and several INSERT, UPDATE, DELETE and table-definition phrases.</p></div>
        <div className="faq"><h3>6. Does it convert SQL keywords to uppercase?</h3><p>Yes. It uppercases words that appear in its built-in SQL keyword list. There is no lowercase-keyword setting.</p></div>
        <div className="faq"><h3>7. Does it support MySQL and PostgreSQL?</h3><p>It formats common SQL patterns, but it does not have a MySQL or PostgreSQL dialect mode. Review vendor-specific syntax carefully.</p></div>
        <div className="faq"><h3>8. Does it support SQL Server or Oracle?</h3><p>There is no SQL Server or Oracle dialect selector. Common SQL may format acceptably, but advanced syntax is not guaranteed.</p></div>
        <div className="faq"><h3>9. Does it preserve quoted strings?</h3><p>The formatter treats common single-quoted, double-quoted and backtick-quoted sections as tokens. It is not a complete parser for every database's escaping rules.</p></div>
        <div className="faq"><h3>10. Are SQL comments supported?</h3><p>Common -- line comments and /* block comments */ are recognised and retained as comment tokens. Review unusual or nested comment syntax.</p></div>
        <div className="faq"><h3>11. Why does every comma create a new line?</h3><p>The current formatting rule places comma-separated items on separate lines. There is no option to keep short lists on one line.</p></div>
        <div className="faq"><h3>12. Does the formatter indent subqueries?</h3><p>It adds indentation for recognised SELECT or WITH subqueries immediately after an opening parenthesis. It is not a complete syntax-aware indentation engine.</p></div>
        <div className="faq"><h3>13. Can I upload a .sql file?</h3><p>The current page accepts SQL text pasted or typed into the editor. It does not include a direct .sql file-upload control.</p></div>
        <div className="faq"><h3>14. Can I download the formatted query?</h3><p>Yes. Choose Download .sql to save the formatted text as a SQL file.</p></div>
        <div className="faq"><h3>15. Can I copy the formatted SQL?</h3><p>Yes. Use Copy formatted SQL. Your browser may ask for clipboard permission.</p></div>
        <div className="faq"><h3>16. Is my query sent to a server?</h3><p>The formatter code processes the entered SQL in your browser and does not send it to a PicToSpec SQL-processing endpoint.</p></div>
        <div className="faq"><h3>17. Does formatting optimise query performance?</h3><p>No. Formatting changes presentation. Use database execution plans, indexes and performance tools to investigate query speed.</p></div>
        <div className="faq"><h3>18. Can formatting change query behaviour?</h3><p>The tool is intended to change layout, not query meaning, but it is not a full SQL parser. Always compare the result with the original and test it in the correct database.</p></div>
        <div className="faq"><h3>19. What should I do if the output looks wrong?</h3><p>Keep the original, compare the output and check quoting, comments, parentheses and vendor-specific syntax. Use a dialect-aware formatter when precise support is required.</p></div>
        <div className="faq"><h3>20. Can I use it on a phone?</h3><p>Yes. It runs in a modern browser. A long query may be easier to review on a larger screen.</p></div>
      </section>
    </article>
  );
}

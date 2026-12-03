type Faq = { question: string; answer: string };

const faqs: Faq[] = [
  { question: "How does an age calculator work?", answer: "It compares your date of birth with the current date, subtracts calendar years, months and days, and borrows days from the previous calendar month when the day difference is negative. PicToSpec uses your device's local calendar date." },
  { question: "Is the result completed age or the age I am about to turn?", answer: "The main result shows completed years. The remaining months and days show the time elapsed since your last completed birthday. It does not show the age you will turn on your next birthday." },
  { question: "Does the calculator include leap years?", answer: "Yes. It uses calendar dates and the number of days in the previous month when it needs to borrow days. Leap-day birthdays can therefore produce different month-and-day results in different years." },
  { question: "What happens if I was born on February 29?", answer: "The result follows this tool's calendar arithmetic. For example, it may show 25 years, 11 months and 30 days on February 28, 2026 for a February 29, 2000 birth date. Legal or official age rules for leap-day birthdays can vary, so check the authority's rule when eligibility matters." },
  { question: "Can I calculate age on a past date?", answer: "Not with the current calculator. It accepts your date of birth and compares it with today's date on your device. It does not currently provide a separate age-as-of date field." },
  { question: "Can I calculate a child's age in months and days?", answer: "Yes. Enter the child's date of birth. The calculator returns completed years plus remaining months and days. For a young infant, read the months-and-days portion rather than relying only on the years field." },
  { question: "Why does my result change at midnight?", answer: "The calculator uses the local calendar date supplied by your device. When the local date changes, the displayed age may change. Refresh the page if the date changed while it was open." },
  { question: "Why is my age one day different from another calculator?", answer: "Different tools may use UTC or local dates, handle leap-day birthdays differently, or calculate elapsed hours instead of calendar dates. Confirm that both tools use the same as-of date, time zone and age convention." },
  { question: "Why can't I select a future date of birth?", answer: "The current tool rejects dates later than today. It is intended to calculate an existing person's age, not time remaining until a future birth date." },
  { question: "Is my date of birth uploaded?", answer: "The age calculation is performed in the browser using the date you select. The calculator does not need to send your date of birth to a PicToSpec calculation server. Avoid entering personal information on a shared or untrusted device." },
  { question: "Can I use this result for school, job or government eligibility?", answer: "Use it as a general calendar-age estimate only. Authorities may define a particular cut-off date, inclusive or exclusive rule, age relaxation or document requirement. Follow the official notice and verify the date of birth on the accepted identity document." },
  { question: "Does the result include my time of birth?", answer: "No. The input is a calendar date, not a birth time. Hours, minutes, seconds and place of birth are not used." }
];

const schema = {
  "@context": "https://schema.org",
  "@type": "WebPage",
  "@id": "https://pictospec.com/age-calculator#webpage",
  url: "https://pictospec.com/age-calculator",
  name: "Age Calculator: Calculate Age in Years, Months and Days",
  description: "A detailed guide to calculating calendar age from a date of birth, including completed years, remaining months and days, leap years, date limits and common discrepancies.",
  inLanguage: "en",
  isPartOf: { "@id": "https://pictospec.com/#website" },
  breadcrumb: {
    "@type": "BreadcrumbList",
    itemListElement: [
      { "@type": "ListItem", position: 1, name: "Home", item: "https://pictospec.com/" },
      { "@type": "ListItem", position: 2, name: "Age Calculator", item: "https://pictospec.com/age-calculator" }
    ]
  }
};

export default function AgeCalculatorGuide() {
  return (
    <>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(schema) }} />
      <main className="seo-page">
        <nav aria-label="Breadcrumb">
          <a href="/">Home</a> <span aria-hidden="true">›</span> <span aria-current="page">Age Calculator</span>
        </nav>
        <p className="kicker">COMPLETE AGE CALCULATION GUIDE</p>
        <h2>Age Calculator: Calculate Your Exact Age in Years, Months and Days</h2>
        <p className="lead">
          Use the calculator above to find your calendar age from your date of birth. PicToSpec shows
          completed years as the main result and the remaining months and days since your last
          completed birthday. This guide explains the calculation, the date rules used by the tool,
          leap-year behaviour, examples, limitations and how to check a result before using it on a
          form or application.
        </p>

        <section>
          <h2>1. What is an age calculator?</h2>
          <p>
            An age calculator is a date-based utility that compares a person's date of birth with a
            second date, usually the current date. The difference can be expressed as completed
            years, months and days. It is more precise than subtracting only the birth year from the
            current year because a birthday may not have happened yet in the current calendar year.
          </p>
          <p>
            A person born in December has not completed the next year of age in January just because
            the calendar year changed. The calculator checks the month and day as well as the year.
            This is why the result can differ from a simple current-year minus birth-year calculation.
          </p>
          <p>
            PicToSpec's Age Calculator is designed for a general calendar-age calculation. It accepts
            a date of birth and uses the current local date on your device. The result has three
            parts: completed years, remaining months and remaining days. It is not a legal age
            certification service and it does not interpret the rules of a particular examination,
            employer or government authority.
          </p>
        </section>

        <section>
          <h2>2. How to use the PicToSpec Age Calculator</h2>
          <ol>
            <li>Open the date-of-birth field in the calculator above.</li>
            <li>Select the correct day, month and year. Check the year carefully before continuing.</li>
            <li>The calculator compares the selected date with today's local date on your device.</li>
            <li>Read the main result for completed years.</li>
            <li>Read the extra result for the remaining months and days.</li>
            <li>For an official form, compare the result with the exact age cut-off rule in the relevant notice.</li>
          </ol>
          <p>
            The input is a date field, not a free-form text box. This helps the browser provide a
            calendar picker and return a consistent date value. The current implementation does not
            ask for a birth time, place of birth, gender or account sign-in.
          </p>
        </section>

        <section>
          <h2>3. What the result means</h2>
          <h3>Completed years</h3>
          <p>
            Completed years are the number of full calendar years elapsed since the date of birth.
            If the birthday for the current year has not yet arrived, the completed-year count is
            one lower than the simple difference between the current year and birth year.
          </p>
          <h3>Remaining months</h3>
          <p>
            After completed years are accounted for, the calculator shows the remaining calendar
            months. These are not converted into a fixed number of days because months have
            different lengths.
          </p>
          <h3>Remaining days</h3>
          <p>
            The final part is the day difference after accounting for the month and year difference.
            When the current day number is lower than the birth day number, the implementation
            borrows the number of days in the previous calendar month and reduces the month
            difference by one.
          </p>
          <p className="note">
            A result such as “26 years, 10 months and 19 days” is a calendar breakdown, not a
            conversion into a fixed number of hours or seconds.
          </p>
        </section>

        <section>
          <h2>4. The calendar calculation explained</h2>
          <p>
            The current implementation first reads the year, month and day from the selected birth
            date and the current local date. It begins with the difference between the two years,
            months and day numbers. It then corrects a negative day difference by borrowing days
            from the previous month. If that makes the month difference negative, it borrows one
            year and adds twelve months.
          </p>
          <pre><code>{"years = current year - birth year\\nmonths = current month - birth month\\ndays = current day - birth day\\n\\nif days < 0:\\n  months = months - 1\\n  days = days + days in previous calendar month\\n\\nif months < 0:\\n  years = years - 1\\n  months = months + 12"}</code></pre>
          <p>
            This is calendar arithmetic. It does not assume that every month has 30 days or that
            every year has 365 days. The number of days used in the borrowing step comes from the
            actual preceding calendar month.
          </p>
          <p>
            The calculator also checks that the selected date is a real calendar date and is not in
            the future. An impossible date such as 30 February is rejected instead of being silently
            converted into a date in March.
          </p>
        </section>

        <section>
          <h2>5. Worked examples</h2>
          <h3>Example A: a birthday has already passed this year</h3>
          <p>
            Suppose the date of birth is 15 January 2000 and the calculation date is 4 December
            2026. The birthday in 2026 has already passed, so the completed-year count is 26. The
            calendar difference after the last birthday is 10 months and 19 days.
          </p>
          <h3>Example B: the birthday is still coming</h3>
          <p>
            Suppose the date of birth is 20 December 2000 and the calculation date is 4 December
            2026. The 2026 birthday has not happened yet. The completed age is 25 years, with the
            remaining calendar months and days calculated up to 4 December.
          </p>
          <h3>Example C: a young child</h3>
          <p>
            If a child was born on 10 September 2026 and the calculation date is 4 December 2026,
            the useful part of the result is the remaining months and days: 2 months and 24 days.
            The years field is zero because a full year has not elapsed.
          </p>
          <h3>Example D: a leap-day birth date</h3>
          <p>
            A person born on 29 February 2000 has a date that only appears in leap years. On
            28 February 2026, this calculator's calendar arithmetic returns 25 years, 11 months and
            30 days. On 1 March 2026, the calendar difference advances to 26 years. Other
            organisations may specify a different legal or eligibility convention for a leap-day
            birthday, so do not assume this general-purpose result decides an official case.
          </p>
        </section>

        <section>
          <h2>6. Leap years and February birthdays</h2>
          <p>
            A leap year has 29 days in February. This changes the number of days between dates and
            can affect an age calculation that crosses February. The calculator uses real calendar
            month lengths for the day-borrowing step, rather than treating every month as a
            30-day block.
          </p>
          <p>
            A February 29 birth date needs particular care. In a non-leap year there is no 29
            February on the calendar. Different laws, institutions and application rules may treat
            the relevant anniversary as 28 February or 1 March for a specific purpose. PicToSpec
            reports the result of its own calendar arithmetic; it does not choose a legal
            anniversary rule for every country or programme.
          </p>
        </section>

        <section>
          <h2>7. Local date, time zone and device clock</h2>
          <p>
            This calculator uses the current date from the browser's local device clock. The
            calendar date can therefore depend on the device's time zone. Two people opening the
            calculator at the same moment in different time zones may be on different local
            calendar dates near midnight, and their displayed day difference can differ by one day.
          </p>
          <p>
            If the result looks wrong, check the date and time settings on the phone or computer,
            confirm the selected birth date and refresh the page after the local date changes. The
            calculator does not use a server-side official time source.
          </p>
        </section>

        <section>
          <h2>8. Age on an official cut-off date</h2>
          <p>
            Many applications do not ask for age “today”. They ask whether a person has reached a
            minimum or maximum age on a specific cut-off date. That is a different question from
            the current PicToSpec calculation because the current tool has no separate “calculate
            as of” date input.
          </p>
          <p>For an exam, recruitment, scholarship, school admission, pension or immigration application, read the official notice and look for:</p>
          <ul>
            <li>The exact date on which age is calculated.</li>
            <li>Whether the minimum or maximum age limit is inclusive.</li>
            <li>Any relaxation or category-specific rule that applies.</li>
            <li>The identity or civil record accepted as proof of date of birth.</li>
            <li>Any special rule for a leap-day birth date or a date recorded in another calendar.</li>
          </ul>
          <p>
            Do not use a general-purpose age calculator as the final authority for eligibility.
            Verify the result against the authority's published rule and the exact cut-off date.
          </p>
        </section>

        <section>
          <h2>9. Common reasons an age result looks incorrect</h2>
          <ul>
            <li><strong>Wrong date of birth:</strong> the selected month and day may be reversed or the year may be mistyped.</li>
            <li><strong>Birthday has not arrived:</strong> subtracting only birth year from current year overstates completed age by one.</li>
            <li><strong>Different time zones:</strong> the device may be using a different local date near midnight.</li>
            <li><strong>Leap-day convention:</strong> another website or authority may use a different rule for 29 February.</li>
            <li><strong>Different calculation date:</strong> one calculator may use today while another uses a historical cut-off date.</li>
            <li><strong>Calendar age versus elapsed time:</strong> counting complete 24-hour periods is not always the same as comparing calendar dates.</li>
          </ul>
        </section>

        <section>
          <h2>10. Privacy and personal information</h2>
          <p>
            A date of birth is personal information. PicToSpec's age calculation runs in the
            browser and does not need an account or a server-side calculation request. Avoid
            entering personal data on a public computer, shared phone or device you do not trust.
            Close the page when you have finished if you are using a shared device.
          </p>
          <p>
            The tool does not verify that a date of birth belongs to a particular person. It does
            not read identity documents, store a birth certificate or issue an age certificate.
            The accuracy of the result depends on the date entered and the local date supplied by
            the device.
          </p>
        </section>

        <section>
          <h2>11. What this calculator can and cannot do</h2>
          <h3>It can</h3>
          <ul>
            <li>Calculate completed years from a selected date of birth.</li>
            <li>Show remaining calendar months and days.</li>
            <li>Use real month lengths when borrowing days.</li>
            <li>Handle leap-year calendar dates in its date arithmetic.</li>
            <li>Reject future and impossible dates.</li>
            <li>Run the calculation in the browser without a sign-in.</li>
          </ul>
          <h3>It does not currently</h3>
          <ul>
            <li>Calculate age on a user-selected historical or future cut-off date.</li>
            <li>Use hours, minutes, seconds or a time of birth.</li>
            <li>Calculate time remaining until the next birthday.</li>
            <li>Convert dates from non-Gregorian calendars.</li>
            <li>Decide legal age, exam eligibility or immigration eligibility.</li>
            <li>Verify a date of birth against an identity document.</li>
          </ul>
        </section>

        <section>
          <h2>12. Related PicToSpec tools</h2>
          <ul>
            <li><a href="/percentage-calculator">Percentage Calculator</a> — calculate a percentage from two numeric values.</li>
            <li><a href="/emi-calculator">EMI Calculator</a> — estimate a monthly loan payment from amount, rate and tenure.</li>
            <li><a href="/unit-converter">Unit Converter</a> — convert supported measurement units.</li>
            <li><a href="/date-calculator">Date Calculator</a> — check the site for a date-difference calculator if one is published.</li>
          </ul>
          <p className="note">
            Related links are for other calculations. They do not change the age result or replace
            the official rules of an organisation.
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
          Accuracy note: this page describes the current PicToSpec implementation. Always verify
          date-of-birth and age cut-off requirements with the organisation that will use the
          information.
        </p>
      </main>
    </>
  );
}

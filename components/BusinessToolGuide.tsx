type GuideSection = { heading: string; paragraphs?: string[]; bullets?: string[]; steps?: string[]; example?: string };
type Guide = { title: string; intro: string; sections: GuideSection[]; faqs: { question: string; answer: string }[]; related: { label: string; href: string }[] };

const guides: Record<string, Guide> = {
  sip: {
    title: "SIP Calculator Guide: Understand Monthly Investment Growth",
    intro: "A Systematic Investment Plan (SIP) lets an investor contribute a fixed amount at regular intervals, commonly every month, to a mutual fund. This calculator estimates how a series of monthly contributions could grow at an assumed annual return rate. It is a mathematical illustration, not a forecast or promise of market performance.",
    sections: [
      { heading: "What the SIP calculator tells you", paragraphs: [
        "Enter the monthly investment, an assumed annual return percentage and the investment duration in years. The result separates the total amount contributed from the estimated future value and the difference between them, labelled estimated returns. This separation helps you see how much comes from your own deposits versus assumed growth.",
        "The calculation uses a monthly rate derived by dividing the annual percentage by 12 and assumes each contribution is invested at the end of a month. It compounds the monthly contributions over the selected number of months. Actual mutual fund SIPs may have different transaction dates, NAVs, expenses and market returns."
      ]},
      { heading: "How to use the calculator", steps: [
        "Enter the amount you plan to invest every month. Use the amount you can consistently afford rather than choosing a figure only to reach a target.",
        "Enter an annual return assumption as a percentage. Try more than one assumption to understand how sensitive the estimate is; do not treat a past return as a guaranteed future rate.",
        "Enter the investment duration in years and calculate.",
        "Compare total invested, estimated value and estimated returns. Repeat with a lower return assumption and a shorter duration to understand downside sensitivity."
      ]},
      { heading: "Worked example and formula", example: "Monthly contribution = ₹2,000\nAnnual assumed rate = 10%\nDuration = 10 years (120 monthly contributions)\nTotal contributions = ₹2,000 × 120 = ₹2,40,000\nEstimated future value uses the monthly-compounding annuity formula; it is not a guaranteed maturity amount.", paragraphs: [
        "For a positive monthly rate r and n contributions, the estimate is P × (((1 + r)^n − 1) ÷ r), where P is the monthly contribution. The monthly rate is the annual percentage divided by 1,200. At a zero return assumption, estimated value equals the total amount contributed.",
        "The formula is a simplified fixed-rate model. Mutual fund returns are market-linked and fluctuate; real SIP instalments buy units at different NAVs, so the actual result will not follow one smooth fixed rate."
      ]},
      { heading: "How to choose assumptions responsibly", bullets: [
        "Use a range of assumptions instead of relying on one optimistic number.",
        "Keep inflation in mind: a future rupee may buy less than a rupee today.",
        "Account for fund expenses, taxes, exit loads and any platform or transaction charges separately where applicable.",
        "A longer duration increases the number of contributions and the period over which returns may compound, but it does not remove market risk.",
        "Keep an emergency fund and near-term expenses separate from money exposed to market fluctuations."
      ]},
      { heading: "Important limitations", paragraphs: [
        "This page does not compare mutual funds, recommend a scheme, assess your risk tolerance or calculate tax. It does not model changing returns, missed instalments, step-up SIPs, withdrawals, expense ratios or transaction-level NAV history.",
        "The result is sensitive to the assumed rate and duration. Use it for learning and rough planning, then review product documents and seek qualified advice before making an investment decision."
      ]}
    ],
    faqs: [
      { question: "Is the SIP calculator result guaranteed?", answer: "No. It is an illustration based on a constant assumed rate. Mutual fund returns are market-linked and can be higher or lower, including negative over some periods." },
      { question: "Does the calculator assume monthly deposits?", answer: "Yes. It treats the entered amount as a fixed monthly contribution and assumes contributions are made at each month-end for the estimate." },
      { question: "What happens if I enter 0% return?", answer: "The estimated value equals the total contributions because no investment growth is assumed." },
      { question: "Does this include mutual fund taxes and fees?", answer: "No. Fund expenses, applicable taxes, exit loads and other charges are not deducted from the estimate." },
      { question: "Can I use the result to select a mutual fund?", answer: "No. The tool does not analyse funds or suitability. Compare official scheme documents, risks, costs and your own financial circumstances separately." }
    ],
    related: [{ label: "Simple & Compound Interest Calculator", href: "/simple-compound-interest-calculator" }, { label: "FD & RD Calculator", href: "/fd-rd-calculator" }]
  },
  "fd-rd": {
    title: "FD & RD Calculator Guide: Estimate Deposit Maturity",
    intro: "A Fixed Deposit (FD) generally places a lump sum for a chosen tenure, while a Recurring Deposit (RD) builds savings through regular instalments. This calculator estimates interest and maturity values using simplified compounding assumptions. Bank-specific terms, payout options and tax treatment can change the actual amount.",
    sections: [
      { heading: "FD and RD: what is different?", paragraphs: [
        "With an FD, you invest a principal amount at the start. The calculator applies the selected annual rate and compounding frequency to that lump sum for the entered number of years.",
        "With an RD, you enter a monthly deposit. The calculator estimates a series of equal monthly deposits, using monthly compounding and assuming each instalment is made at the end of the month. Actual banks may use product-specific day counts, deposit dates, rounding and interest conventions."
      ]},
      { heading: "How to use the FD option", steps: [
        "Choose the FD mode in the calculator.",
        "Enter the one-time deposit principal, annual interest rate and tenure in years.",
        "Select the compounding frequency that best matches the product terms: annual, half-yearly, quarterly, monthly or daily.",
        "Calculate and review principal, estimated maturity value and estimated interest earned.",
        "Compare the result with the bank's official FD receipt or maturity quotation before relying on it."
      ]},
      { heading: "How to use the RD option", steps: [
        "Switch the calculator to RD mode.",
        "Enter the monthly instalment, annual interest rate and tenure in years.",
        "Calculate to see total deposits, estimated maturity value and estimated interest.",
        "Check the bank's RD rules for instalment due dates, missed-payment penalties, premature closure and the exact maturity date."
      ]},
      { heading: "Worked examples and calculation method", example: "FD illustration: ₹50,000 deposited for 3 years at an assumed 7% annual rate, compounded quarterly.\nRD illustration: ₹2,000 deposited each month for 3 years at an assumed 7% annual rate.\nThese are examples of inputs, not quoted bank rates or guaranteed payouts.", paragraphs: [
        "For an FD, the estimate uses A = P × (1 + R/(100 × n))^(n × t), where P is the initial principal, R is the annual percentage rate, n is compounding periods per year and t is years.",
        "For an RD, the estimate uses a monthly contribution series with a monthly rate R/1,200. Contributions are treated as month-end deposits. The model is intentionally simplified and may differ from a bank's exact RD calculation."
      ]},
      { heading: "What can change the actual maturity amount?", bullets: [
        "The bank's compounding convention, day-count method, deposit start date and maturity date.",
        "Whether the quoted rate is applicable to your customer category and selected tenure.",
        "Premature withdrawal, partial withdrawal, missed RD instalments or penalty rules.",
        "Tax deducted at source (TDS), income-tax treatment and any applicable surcharge or cess.",
        "Special deposit products, senior-citizen rates, callable or non-callable terms and payout options."
      ]},
      { heading: "Use the estimate carefully", paragraphs: [
        "The tool does not fetch live bank rates and does not know your bank's contract. It does not calculate TDS, income tax, premature closure proceeds or loan-against-deposit terms. A daily compounding selection is a mathematical assumption, not confirmation that a bank offers that exact option.",
        "For a final decision, use the bank's official rate card and product disclosure. Confirm the maturity value and tax details with the bank."
      ]}
    ],
    faqs: [
      { question: "Should I enter the FD amount once or monthly?", answer: "For FD mode, enter the one-time lump-sum principal. For regular monthly savings, switch to RD mode and enter the monthly instalment." },
      { question: "Why can my bank's RD maturity differ?", answer: "Banks can use different instalment timing, day-count rules, rounding and product conventions. This estimate assumes month-end deposits with monthly compounding." },
      { question: "Does the calculator use current bank interest rates?", answer: "No. Enter the rate shown in the bank's current official rate card or deposit quotation." },
      { question: "Are taxes and TDS included?", answer: "No. The displayed interest and maturity estimates are before tax and TDS." },
      { question: "Can I withdraw an FD early for the same amount?", answer: "Not necessarily. Premature closure may change the interest rate and may involve a penalty. Check the specific bank's terms." }
    ],
    related: [{ label: "Simple & Compound Interest Calculator", href: "/simple-compound-interest-calculator" }, { label: "SIP Calculator", href: "/sip-calculator" }]
  },
  profit: {
    title: "Profit Margin & Markup Guide for Product and Service Pricing",
    intro: "Profit and markup compare selling price with cost, but profit margin and markup use different denominators. This calculator uses cost price and selling price to show profit or loss, profit margin and markup. Understanding the distinction helps prevent underpricing and misleading percentage claims.",
    sections: [
      { heading: "Profit, margin and markup explained", paragraphs: [
        "Profit is the difference between selling price and cost. If the selling price is higher than cost, the result is a profit; if it is lower, the result is a loss.",
        "Profit margin measures profit as a share of selling price. Markup measures profit as a share of cost. Because the denominators differ, margin and markup percentages are not interchangeable even when they describe the same transaction."
      ]},
      { heading: "How to use this calculator", steps: [
        "Enter the full cost price for one unit or one job. Include the costs you want the calculation to cover.",
        "Enter the selling price for the same unit or job, using the same currency and tax basis.",
        "Calculate and review profit or loss, margin percentage and markup percentage.",
        "Repeat with alternative selling prices to see how a discount or price change affects profitability."
      ]},
      { heading: "Worked example and formulas", example: "Cost price = ₹800\nSelling price = ₹1,000\nProfit = ₹1,000 − ₹800 = ₹200\nProfit margin = ₹200 ÷ ₹1,000 × 100 = 20%\nMarkup = ₹200 ÷ ₹800 × 100 = 25%", paragraphs: [
        "Profit = Selling price − Cost price. Profit margin = (Profit ÷ Selling price) × 100. Markup = (Profit ÷ Cost price) × 100.",
        "If selling price is zero, the calculator cannot express margin as a percentage and displays no margin value. Cost must be greater than zero because markup uses cost as its denominator."
      ]},
      { heading: "What should count as cost?", bullets: [
        "Product purchase or manufacturing cost, including materials and direct labour where relevant.",
        "Packaging, shipping paid by the seller, marketplace commissions and payment processing fees.",
        "Returns, damaged stock, discounts, customer support and other variable costs.",
        "A reasonable share of fixed overhead such as rent, software, utilities and staff.",
        "Taxes should be treated consistently: do not compare a tax-inclusive selling price with a tax-exclusive cost unless that is intentional."
      ]},
      { heading: "Common pricing mistakes", bullets: [
        "Adding 20% to cost creates a 20% markup, not a 20% margin.",
        "Ignoring platform fees and delivery costs can make an apparently profitable sale lose money.",
        "Confusing gross profit with net profit: this tool does not subtract every business expense or income tax.",
        "Applying a discount to the selling price without recalculating the resulting margin.",
        "Comparing costs and selling prices that refer to different quantities, units or tax treatments."
      ]},
      { heading: "Limitations", paragraphs: [
        "The calculator accepts one cost figure and one selling price. It does not model multiple products, inventory valuation, returns, tax, overhead allocation or cash flow. Its output is a unit-level arithmetic result based only on the values entered.",
        "For business reporting, use consistent accounting definitions and include all relevant direct and indirect costs. A positive gross margin does not automatically mean the business is profitable overall."
      ]}
    ],
    faqs: [
      { question: "What is the difference between margin and markup?", answer: "Margin divides profit by selling price. Markup divides profit by cost price. They use different bases, so their percentages are different." },
      { question: "Can markup be higher than 100%?", answer: "Yes. If profit is greater than cost, markup exceeds 100%. The result is mathematically valid." },
      { question: "Why is my profit positive but my business still loses money?", answer: "This calculator compares only the cost and selling price you enter. Other overhead, salaries, marketing, taxes, returns and operating costs may still make the business unprofitable." },
      { question: "Should I include GST in cost and selling price?", answer: "Use a consistent tax basis. For a business that can claim input tax credit, accounting cost may differ from the amount paid including GST. Confirm the correct treatment for your situation." },
      { question: "What happens when selling price is lower than cost?", answer: "The calculator shows a negative profit, representing a loss. Margin and markup will also be negative when their denominators are valid." }
    ],
    related: [{ label: "Discount Calculator", href: "/discount-calculator" }, { label: "GST Calculator", href: "/gst-calculator" }, { label: "Freelance Hourly Rate Calculator", href: "/freelance-hourly-rate-calculator" }]
  },
  freelance: {
    title: "Freelance Hourly Rate Guide: Price Your Time and Business Costs",
    intro: "A freelance hourly rate should cover the income you want to earn, business expenses, realistic billable hours and a tax allowance. This calculator estimates a baseline rate from those inputs. It is a planning aid—not a market-rate survey, tax calculation or guarantee that clients will accept the price.",
    sections: [
      { heading: "Billable hours are not the same as working hours", paragraphs: [
        "Freelancers spend time on client delivery, but also on proposals, calls, revisions, invoicing, marketing, bookkeeping, learning and administration. Those non-billable hours still consume working time and must be funded by paid work.",
        "This calculator asks for billable hours per week and annualises them as 52 weeks. Enter the hours you realistically expect to invoice, not every hour you are awake or available. If you take leave or expect quiet periods, reduce the weekly average to reflect them."
      ]},
      { heading: "How to use the rate calculator", steps: [
        "Enter your target monthly income—the amount you want available for yourself before personal budgeting.",
        "Enter monthly business expenses such as software, internet, equipment provisions, workspace, subcontractors and professional services.",
        "Enter realistic billable hours per week. Exclude unpaid admin and sales time.",
        "Enter an estimated tax percentage below 100%. This is a simplified allowance, not a tax-bracket calculation.",
        "Calculate the suggested hourly rate, then compare it with your service scope, experience, client type and market positioning."
      ]},
      { heading: "Worked example and formula", example: "Target monthly income = ₹40,000\nMonthly business expenses = ₹10,000\nBillable hours per week = 20\nIllustrative tax allowance = 20%\nAnnual billable hours = 20 × 52 = 1,040\nRequired annual revenue = (₹40,000 + ₹10,000) × 12 ÷ (1 − 0.20)\nSuggested hourly rate = required annual revenue ÷ 1,040", paragraphs: [
        "The tool calculates annual billable hours as weekly billable hours multiplied by 52. Required annual revenue is (target monthly income + monthly expenses) × 12, divided by (1 − tax percentage/100). The suggested rate is required annual revenue divided by annual billable hours.",
        "This model treats expenses and target income as monthly amounts and assumes the entered billable hours can be maintained throughout the year. It does not include a separate profit reserve, bad-debt allowance or seasonal adjustment."
      ]},
      { heading: "Turn the baseline into a real quote", bullets: [
        "Define exactly what the client receives: deliverables, formats, number of revisions, deadlines and handover.",
        "Set a minimum project fee where setup, communication and admin make a tiny hourly job uneconomical.",
        "Add scope-change rules and a written process for extra revisions or urgent work.",
        "Consider deposits, milestone billing and payment terms to reduce cash-flow risk.",
        "Review your rate when software, equipment, subcontracting or other costs change.",
        "Use a separate quote for fixed-price work; estimate the hours and risk before converting the baseline into a project price."
      ]},
      { heading: "Important limitations", paragraphs: [
        "The tax input is a simple percentage applied to required revenue. It does not calculate Indian income tax, GST, deductions, advance tax, withholding or any other jurisdiction-specific obligation. Your actual tax depends on your circumstances and applicable law.",
        "The tool does not fetch competitor prices or assess your skills, demand, portfolio or client budget. A sustainable rate also depends on positioning, quality, sales conversion and how reliably you can find paid work."
      ]}
    ],
    faqs: [
      { question: "Should I enter all working hours as billable hours?", answer: "No. Enter only hours you realistically expect to invoice clients. Sales, admin, learning and unpaid revisions reduce the share of your week that is billable." },
      { question: "Why does fewer billable hours increase the rate?", answer: "The same annual income and expenses must be funded by fewer paid hours, so each billable hour needs to generate more revenue." },
      { question: "Is the tax percentage accurate for my country?", answer: "It is only a simplified planning input. It does not calculate tax brackets, deductions, GST, withholding or local tax rules." },
      { question: "Can I use this rate for fixed-price projects?", answer: "Use it as a starting point. Estimate delivery, meetings, revisions, risk and non-billable work, then quote a clear project fee and scope." },
      { question: "Does the suggested rate guarantee clients will pay it?", answer: "No. Client demand and willingness to pay depend on your service, results, experience, positioning and market. The calculator only estimates a cost-based baseline." }
    ],
    related: [{ label: "Profit Margin & Markup Calculator", href: "/profit-margin-calculator" }, { label: "Percentage Calculator", href: "/percentage-calculator" }]
  },
  interest: {
    title: "Simple vs Compound Interest: Formula, Examples and Differences",
    intro: "Simple interest is calculated on the original principal for the full period. Compound interest adds earned interest to the balance, so later interest can be earned on earlier interest. This calculator compares both methods using the same principal, annual rate and duration.",
    sections: [
      { heading: "Simple interest explained", paragraphs: [
        "Simple interest grows in a straight line when the principal, rate and time remain constant. The interest amount is calculated only on the original principal, not on previously earned interest.",
        "This makes simple interest useful for understanding certain loans, short-term calculations and basic comparisons. Real products may use different day-count conventions or fees, so the formula should not replace a contract or lender statement."
      ]},
      { heading: "Compound interest explained", paragraphs: [
        "Compound interest is calculated on the principal plus interest already added to the balance. More frequent compounding can produce a different result because interest is added to the balance more often.",
        "The calculator supports annual, half-yearly, quarterly, monthly and daily compounding selections. The selected frequency is a mathematical input; it does not confirm that a particular bank or investment product uses that convention."
      ]},
      { heading: "How to use the comparison", steps: [
        "Enter the initial principal amount.",
        "Enter the annual interest rate as a percentage.",
        "Enter the duration in years.",
        "Select the compounding frequency for the compound-interest side of the comparison.",
        "Calculate and compare simple interest, simple total, compound interest and compound total."
      ]},
      { heading: "Formulas and example", example: "Principal = ₹10,000\nAnnual rate = 8%\nTime = 2 years\nSimple interest = P × R × T ÷ 100 = ₹1,600\nSimple total = ₹11,600\nCompound total depends on the selected compounding frequency.", paragraphs: [
        "Simple interest: SI = P × R × T ÷ 100. Simple total = P + SI.",
        "Compound amount: A = P × (1 + R/(100 × n))^(n × T), where n is the number of compounding periods per year. Compound interest = A − P.",
        "The tool compares a single initial principal. It does not model recurring deposits, additional contributions, withdrawals, changing rates or tax."
      ]},
      { heading: "What affects the comparison?", bullets: [
        "A higher rate generally increases both simple and compound interest, all else equal.",
        "A longer duration increases the gap between simple and compound growth when the rate is positive.",
        "More frequent compounding can change the compound amount, even when the nominal annual rate is unchanged.",
        "Inflation reduces purchasing power; a larger nominal balance does not automatically mean a larger real return.",
        "Fees, tax, penalties and rate changes can reduce the amount actually received."
      ]},
      { heading: "Limitations and practical use", paragraphs: [
        "The calculator assumes a constant annual rate and a fixed compounding frequency for the entire duration. It does not include taxes, charges, irregular dates, leap-year day counts or product-specific rounding.",
        "Use the result to understand the mathematics. For a deposit or loan, compare it with the official terms and the provider's own repayment or maturity schedule."
      ]}
    ],
    faqs: [
      { question: "Which usually produces more: simple or compound interest?", answer: "For a positive rate over more than one compounding period, compound interest usually produces a higher amount because earned interest is added to the balance." },
      { question: "What does compounding frequency mean?", answer: "It is how often interest is added to the balance for the compound calculation—for example, monthly or quarterly." },
      { question: "Does daily compounding mean 365 days in every year?", answer: "The calculator uses 365 compounding periods per year as a simplified convention. It does not model leap years or a bank-specific day-count basis." },
      { question: "Does the calculator include taxes or fees?", answer: "No. The outputs are mathematical estimates before taxes, fees, penalties and other product charges." },
      { question: "Can I use this for a monthly savings plan?", answer: "This page models one initial principal. Use the SIP or RD calculator for recurring monthly contributions." }
    ],
    related: [{ label: "FD & RD Calculator", href: "/fd-rd-calculator" }, { label: "SIP Calculator", href: "/sip-calculator" }]
  },
  "gst-invoice": {
    title: "GST Invoice Generator Guide: Prepare and Review a Basic Invoice PDF",
    intro: "This tool creates a simple PDF invoice from seller, buyer, item, quantity, rate, GST rate and supply-type inputs. It is designed as a basic document helper. It is not a complete accounting system and does not establish that an invoice meets every legal requirement for a particular transaction.",
    sections: [
      { heading: "What the generated invoice contains", paragraphs: [
        "The form captures seller name, an optional seller GSTIN, buyer name, invoice number and date, item or service description, quantity, rate per unit, GST rate and whether the supply is treated as within-state or inter-state for this estimate.",
        "The PDF displays taxable value, the applicable tax split and total. For the within-state option it displays CGST and SGST as an equal split of the entered GST amount. For the inter-state option it displays IGST. The tool uses the values you enter and does not verify the legal place of supply."
      ]},
      { heading: "How to create a draft invoice", steps: [
        "Enter the seller's business name and review the optional GSTIN field.",
        "Enter the buyer name, invoice number and invoice date.",
        "Describe the goods or services clearly. Enter quantity and rate per unit.",
        "Choose the GST percentage only after confirming the correct classification and rate.",
        "Select the appropriate supply type for the transaction, then review taxable value, tax split and total.",
        "Generate the PDF, open it and verify every field before sharing or issuing it."
      ]},
      { heading: "Understand the calculation", example: "Quantity = 2 units\nRate per unit = ₹1,000\nTaxable value = 2 × ₹1,000 = ₹2,000\nIllustrative GST rate = 18%\nGST = ₹360\nWithin-state display: CGST ₹180 + SGST ₹180\nInter-state display: IGST ₹360\nTotal = ₹2,360", paragraphs: [
        "Taxable value is quantity multiplied by rate per unit. GST is taxable value multiplied by the selected percentage divided by 100. The total is taxable value plus the calculated GST.",
        "The tool's simple split is a calculation display. Real tax treatment depends on the nature of supply, registration, place-of-supply rules, exemptions, applicable notifications and other facts."
      ]},
      { heading: "Important invoice checks before issuing", bullets: [
        "Confirm whether the supplier is required and eligible to issue a tax invoice for the transaction.",
        "Check mandatory invoice particulars, serial-number rules, dates, supplier and recipient details, GSTINs and place of supply.",
        "Verify HSN or SAC details, description, unit, taxable value, tax rate and applicable CGST, SGST or IGST treatment.",
        "Check whether e-invoicing, e-way bill or other reporting requirements apply to the business and transaction.",
        "Confirm reverse charge, export, SEZ, exempt, zero-rated or special supply treatment where relevant.",
        "Keep invoice numbering, books of account and tax returns consistent with the business's accounting records."
      ]},
      { heading: "PDF compatibility and limitations", paragraphs: [
        "The PDF uses standard Helvetica fonts. Characters outside the supported Latin range may be replaced with a question mark, so review names and descriptions carefully and use English/Latin characters for best compatibility.",
        "The template is intentionally basic: it does not provide a full multi-line item table, HSN/SAC fields, discount lines, shipping charges, payment details, bank information, signature blocks, QR codes, e-invoice IRN or accounting integrations. Do not add unsupported assumptions to a legally required invoice."
      ]},
      { heading: "Privacy and record keeping", paragraphs: [
        "PDF generation occurs in the browser in this tool. Still, use a trusted device, avoid exposing customer information on shared screens and store the generated document securely.",
        "A downloaded PDF is not a substitute for proper accounting records or statutory retention. Keep source details and verify the final document against your accounting workflow."
      ]}
    ],
    faqs: [
      { question: "Is this a fully GST-compliant invoice generator?", answer: "No. It creates a basic invoice PDF. It does not cover every mandatory field or business-specific GST requirement. Have the format and tax treatment reviewed before issuing it." },
      { question: "Does it calculate CGST and SGST automatically?", answer: "For the within-state option, it divides the entered GST amount into equal CGST and SGST parts. Confirm that the within-state treatment is correct for the actual place of supply." },
      { question: "When should I select IGST?", answer: "The tool offers an inter-state option, but it cannot determine place of supply from your inputs. Confirm the applicable GST rules for the transaction before selecting it." },
      { question: "Why are some characters replaced with a question mark in the PDF?", answer: "The PDF uses standard Helvetica fonts and replaces unsupported characters. Use Latin characters for best compatibility and inspect the generated PDF." },
      { question: "Does the tool file returns or send invoices to GSTN?", answer: "No. It only creates a PDF in the browser. It does not file returns, validate GSTINs, submit data to GSTN or generate an e-invoice IRN." }
    ],
    related: [{ label: "GST Calculator", href: "/gst-calculator" }, { label: "Profit Margin & Markup Calculator", href: "/profit-margin-calculator" }]
  },
  "ats-resume": {
    title: "ATS Resume Checker Guide: Improve Clarity Without Keyword Stuffing",
    intro: "Applicant Tracking Systems (ATS) help employers collect and organise applications, but different products and employer configurations parse resumes differently. This checker reviews pasted text for a few visible signals—word count, common section headings, contact details, bullet points and overlap with a pasted job description. It is a basic self-review checklist, not a real ATS simulation.",
    sections: [
      { heading: "What this checker measures", paragraphs: [
        "The tool analyses the text you paste. It looks for common headings such as Experience, Education, Skills, Projects and Certifications; checks whether an email address and phone-like number appear; counts bullet-style lines; and optionally compares words in a job description with words in the resume.",
        "It then combines these signals into a heuristic score out of 100. The score is not calibrated against recruiter decisions, commercial ATS software or a hiring dataset. A high number does not mean your resume will pass an employer's screening."
      ]},
      { heading: "How to check a resume", steps: [
        "Open your resume in a document editor and copy its text. Paste the text into the resume field; do not include private information you do not want displayed on the device.",
        "Optionally paste the job description for a basic keyword-overlap check.",
        "Choose Check resume and review the checklist score, word count, bullet count, contact signals and detected headings.",
        "Read the potential keyword gaps and decide whether any genuinely describe your skills or experience.",
        "Edit the original resume, export it in the employer's requested format and inspect the final file by copying its text into a plain-text editor."
      ]},
      { heading: "Make your resume easier to scan", bullets: [
        "Use familiar headings and a clear reverse-chronological structure when it fits your experience.",
        "Put your most relevant experience and skills near the top, without hiding important context.",
        "Describe work with action, task and outcome. Add numbers only when you can support them.",
        "Use consistent dates, job titles, company names and location formatting.",
        "Prefer readable fonts and a simple layout; avoid placing essential information only in images, icons, headers, footers or complex text boxes.",
        "Use standard file formats requested by the employer and check that the exported document preserves selectable text."
      ]},
      { heading: "Tailor keywords honestly", paragraphs: [
        "A job description can reveal the terminology an employer uses for tools, methods, qualifications and responsibilities. Compare it with your actual experience and include relevant terms naturally where they accurately describe your work.",
        "Do not paste a long list of unrelated keywords, repeat phrases unnaturally or claim skills you do not have. Keyword overlap is only one small part of a strong application; evidence, clarity and relevance matter more."
      ]},
      { heading: "Understand the score and its limitations", paragraphs: [
        "The score is calculated from simple text checks and a keyword overlap signal. It does not parse a DOCX or PDF file directly, evaluate layout, detect every section variation, understand context, verify dates, judge writing quality or predict interview chances.",
        "A real ATS may parse file structure, fields, employer-specific questions, screening rules and integrations that this tool does not model. Treat the result as a prompt to review your text, not as an approval status."
      ]},
      { heading: "Privacy and safe handling", paragraphs: [
        "The pasted resume and job-description text are analysed in your browser by this tool and are not submitted to a PicToSpec processing server. If you are on a shared or public device, clear the text and close the page when finished.",
        "Remove unnecessary personal details before sharing a resume for feedback. Never add false qualifications, fabricated employers, invented metrics or confidential information from a previous employer."
      ]}
    ],
    faqs: [
      { question: "Does a score of 90 mean my resume will pass an ATS?", answer: "No. The score is a basic heuristic checklist and is not tested against employer ATS systems or hiring outcomes." },
      { question: "Does the tool read my PDF or Word file?", answer: "No. You paste resume text into the page. The checker analyses that text rather than parsing an uploaded document." },
      { question: "Why did it miss a section heading?", answer: "The checker looks for a limited set of common heading words. Different wording, spelling, language or formatting may not be detected." },
      { question: "Should I add every missing keyword?", answer: "No. Add a term only if it accurately represents your skills, experience or qualifications. Keyword stuffing can make a resume less clear and misleading." },
      { question: "Is my resume sent to a server?", answer: "The checker performs its analysis in your browser and does not submit the pasted text to a PicToSpec processing server." }
    ],
    related: [{ label: "Word Counter", href: "/word-counter" }, { label: "Case Converter", href: "/case-converter" }]
  }
};

export default function BusinessToolGuide({ tool }: { tool: keyof typeof guides }) {
  const guide = guides[tool];
  if (!guide) return null;
  return (
    <section className="seo-page tool-content" aria-label={guide.title} style={{ maxWidth: 980, margin: "32px auto 76px", padding: "28px 22px", border: "1px solid #e3ebe5", borderRadius: 16, background: "#fff", color: "#26382e" }}>
      <p className="kicker">DETAILED TOOL GUIDE</p>
      <h2>{guide.title}</h2>
      <p className="lead">{guide.intro}</p>
      {guide.sections.map((section) => (
        <section key={section.heading} style={{ marginTop: 26 }}>
          <h3>{section.heading}</h3>
          {section.paragraphs?.map((paragraph, index) => <p key={index}>{paragraph}</p>)}
          {section.steps ? <ol>{section.steps.map((step) => <li key={step}>{step}</li>)}</ol> : null}
          {section.bullets ? <ul>{section.bullets.map((bullet) => <li key={bullet}>{bullet}</li>)}</ul> : null}
          {section.example ? <pre style={{ maxWidth: "100%", overflowX: "auto", padding: 16, borderRadius: 10, background: "#f4f8f5", color: "#173b2d", fontSize: 13, lineHeight: 1.65, whiteSpace: "pre-wrap", overflowWrap: "anywhere" }}><code>{section.example}</code></pre> : null}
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
      {guide.related.length ? <section style={{ marginTop: 28 }}>
        <h3>Related PicToSpec tools</h3>
        <ul>{guide.related.map((item) => <li key={item.href}><a href={item.href}>{item.label}</a></li>)}</ul>
      </section> : null}
    </section>
  );
}

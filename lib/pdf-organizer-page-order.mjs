export function parsePdfPageOrder(value, pageCount, maxOutputPages = 500) {
  if (!Number.isInteger(pageCount) || pageCount < 1) {
    return { valid: false, pages: null, error: "Load a valid PDF before setting its page order." };
  }

  if (typeof value !== "string" || value.trim() === "") {
    return { valid: false, pages: null, error: "Enter at least one page number." };
  }

  const tokens = value.split(",").map((token) => token.trim());
  if (tokens.length > maxOutputPages) {
    return { valid: false, pages: null, error: `The output is limited to ${maxOutputPages} pages.` };
  }

  const pages = [];
  const seen = new Set();

  for (const token of tokens) {
    if (!/^\\d+$/.test(token)) {
      return {
        valid: false,
        pages: null,
        error: "Use whole page numbers separated by commas. Page ranges such as 2-5 are not supported.",
      };
    }

    const pageNumber = Number(token);
    if (!Number.isSafeInteger(pageNumber) || pageNumber < 1 || pageNumber > pageCount) {
      return {
        valid: false,
        pages: null,
        error: `Enter page numbers between 1 and ${pageCount}.`,
      };
    }

    if (seen.has(pageNumber)) {
      return { valid: false, pages: null, error: "Duplicate page numbers are not allowed." };
    }

    seen.add(pageNumber);
    pages.push(pageNumber);
  }

  if (pages.length === 0) {
    return { valid: false, pages: null, error: "Enter at least one page number." };
  }

  return { valid: true, pages, error: null };
}

export type PdfPageOrderResult =
  | { valid: true; pages: number[]; error: null }
  | { valid: false; pages: null; error: string };

export function parsePdfPageOrder(
  value: string,
  pageCount: number,
  maxOutputPages?: number
): PdfPageOrderResult;

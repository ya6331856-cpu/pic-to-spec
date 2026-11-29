import test from "node:test";
import assert from "node:assert/strict";
import { parsePdfPageOrder } from "../lib/pdf-organizer-page-order.mjs";

test("accepts page order and selected-page extraction", () => {
  assert.deepEqual(parsePdfPageOrder("3, 1, 2, 5", 5), {
    valid: true,
    pages: [3, 1, 2, 5],
    error: null,
  });
});

test("rejects empty lists, missing entries, ranges, and non-integer tokens", () => {
  for (const value of ["", "   ", "1,,2", "1,", "2-5", "1.5,2", "one,2", "1e0,2"]) {
    assert.equal(parsePdfPageOrder(value, 5).valid, false, value);
  }
});

test("rejects page numbers outside the source PDF", () => {
  assert.match(parsePdfPageOrder("0,1", 5).error, /between 1 and 5/i);
  assert.match(parsePdfPageOrder("1,6", 5).error, /between 1 and 5/i);
});

test("rejects duplicate page numbers", () => {
  assert.match(parsePdfPageOrder("1, 2, 1", 5).error, /duplicate/i);
});

test("enforces output cap and source page count validity", () => {
  assert.match(parsePdfPageOrder("1,2,3", 5, 2).error, /limited to 2 pages/i);
  assert.equal(parsePdfPageOrder("1", 0).valid, false);
  assert.equal(parsePdfPageOrder("1", 1.5).valid, false);
});

test("trims whitespace around valid page numbers", () => {
  assert.deepEqual(parsePdfPageOrder(" 2 , 1 ", 2), {
    valid: true,
    pages: [2, 1],
    error: null,
  });
});

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { BOOK_ROTATION, bookForIssue } from "./book-rotation";

const label = (week: number) =>
  new Date(Date.parse("2026-12-28") + week * 7 * 86_400_000).toISOString().slice(0, 10);

describe("bookForIssue", () => {
  test("opens with Nobody Answers and gives Sales Team of One the issue after its Jan 14 letter", () => {
    assert.equal(bookForIssue("2026-12-28").key, "na-74-dials");
    assert.equal(bookForIssue("2027-01-18").title, "Sales Team of One");
  });

  test("six consecutive issues never repeat a blurb, then the cycle restarts", () => {
    const keys = Array.from({ length: 6 }, (_, w) => bookForIssue(label(w)).key);
    assert.equal(new Set(keys).size, 6);
    assert.equal(bookForIssue(label(6)).key, keys[0]);
  });

  test("a replayed older label still resolves, and a bad one throws", () => {
    assert.ok(BOOK_ROTATION.includes(bookForIssue("2026-09-07")));
    assert.throws(() => bookForIssue("next week"), /Bad issue label/);
  });
});

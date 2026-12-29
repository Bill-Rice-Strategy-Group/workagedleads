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

  test("on sale: seven consecutive issues never repeat a blurb, then the cycle restarts", () => {
    const keys = Array.from({ length: 7 }, (_, w) => bookForIssue(label(w), true).key);
    assert.equal(new Set(keys).size, 7);
    assert.equal(bookForIssue(label(7), true).key, keys[0]);
    assert.equal(bookForIssue("2027-01-11", true).title, "Nobody Reads");
  });

  test("not on sale: Nobody Reads never appears, and no two issues in a row match", () => {
    const picks = Array.from({ length: 21 }, (_, w) => bookForIssue(label(w), false));
    assert.ok(picks.every((b) => b.title !== "Nobody Reads"));
    picks.slice(1).forEach((b, i) => assert.notEqual(b.key, picks[i].key));
  });

  test("every stand-in names a real blurb that has none of its own", () => {
    for (const b of BOOK_ROTATION.filter((x) => x.standIn)) {
      const s = BOOK_ROTATION.find((x) => x.key === b.standIn);
      assert.ok(s && !s.standIn, b.key);
    }
  });

  test("a replayed older label still resolves, and a bad one throws", () => {
    assert.ok(BOOK_ROTATION.includes(bookForIssue("2026-09-07")));
    assert.throws(() => bookForIssue("next week"), /Bad issue label/);
  });
});

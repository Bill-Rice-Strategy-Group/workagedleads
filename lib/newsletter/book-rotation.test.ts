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

  test("on sale: eight consecutive issues never repeat a blurb, then the cycle restarts", () => {
    const keys = Array.from({ length: 8 }, (_, w) => bookForIssue(label(w), true, true).key);
    assert.equal(new Set(keys).size, 8);
    assert.equal(bookForIssue(label(8), true, true).key, keys[0]);
    assert.equal(bookForIssue("2027-01-11", true, true).title, "Broke at a Million");
    assert.equal(bookForIssue("2027-01-25", true, true).title, "Nobody Reads");
  });

  test("Amazon is late: Nobody Reads takes Broke at a Million's slot", () => {
    assert.equal(bookForIssue("2027-01-11", true, false).title, "Nobody Reads");
  });

  test("not on sale: neither book appears, and no two issues in a row match", () => {
    const picks = Array.from({ length: 24 }, (_, w) => bookForIssue(label(w), false, false));
    assert.ok(picks.every((b) => b.title !== "Nobody Reads" && b.title !== "Broke at a Million"));
    picks.slice(1).forEach((b, i) => assert.notEqual(b.key, picks[i].key));
  });

  test("every chain of stand-ins ends at a blurb that has none", () => {
    for (const b of BOOK_ROTATION) {
      let x = b;
      for (let i = 0; x.standIn; i++) {
        assert.ok(i < BOOK_ROTATION.length, b.key);
        const next = BOOK_ROTATION.find((y) => y.key === x.standIn);
        assert.ok(next, b.key);
        x = next;
      }
    }
  });

  test("a replayed older label still resolves, and a bad one throws", () => {
    assert.ok(BOOK_ROTATION.includes(bookForIssue("2026-09-07")));
    assert.throws(() => bookForIssue("next week"), /Bad issue label/);
  });
});

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { buildNewsletterHtml } from "@/lib/cron/newsletter-email";
import type { NewsletterContent } from "@/lib/cron/newsletter-ai";
import { checkIssueHtml } from "./issue-gate";
import { countContacts } from "./list-count";
import { BOOK_ROTATION } from "./book-rotation";
import { STORY_ISSUES, bookForStory, storyForIssue, storyNotReady, type StoryIssue } from "./story-issue";

const SITE = "https://workagedleads.com";
const content = {
  subject: "AI subject",
  previewText: "AI preview",
  personalIntro: "AI para one.\n\nAI para two.",
  featuredArticle: { title: "Post", slug: "post", spotlight: "Spot." },
  quickTips: [{ title: "Tip", body: "Body." }],
  weeklyDigest: [],
  industryInsight: { headline: "Headline", body: "Body." },
  closingNote: "Closing.",
} as NewsletterContent;

const ready: StoryIssue = { ...STORY_ISSUES[0], approved: true, poster: "https://billricestrategy.com/p.jpg" };

describe("story issues", () => {
  test("a story runs only when it is approved and has its picture", () => {
    assert.equal(storyForIssue(ready.weekLabel, [ready])?.slug, ready.slug);
    for (const waiting of [{ ...ready, approved: false }, { ...ready, poster: null }]) {
      assert.equal(storyForIssue(ready.weekLabel, [waiting]), null);
      assert.equal(storyNotReady(ready.weekLabel, [waiting])?.slug, ready.slug);
    }
    assert.equal(storyForIssue("2027-02-15", [ready]), null);
    assert.equal(storyNotReady("2027-02-15", [ready]), null);
  });

  test("every entry has a Monday label, a real book and a subject that fits", () => {
    for (const s of STORY_ISSUES) {
      assert.equal(new Date(`${s.weekLabel}T00:00:00Z`).getUTCDay(), 1, s.slug);
      assert.ok(BOOK_ROTATION.includes(bookForStory(s)), s.slug);
      assert.ok(s.subject.length < 60, s.subject);
      assert.ok(s.previewText.length < 90, s.previewText);
    }
  });

  test("the story replaces the AI intro and leaves the leads box first", () => {
    const html = buildNewsletterHtml(content, SITE, ready.weekLabel, ready);
    assert.ok(!html.includes("AI para one"));
    const order = [ready.opening, "Shop Leads", ready.title + "</p>", "Would you like more", "Get it on Amazon", "Featured This Week"];
    const at = order.map((s) => html.indexOf(s));
    assert.ok(at.every((n) => n > 0), JSON.stringify(at));
    assert.deepEqual(at, [...at].sort((a, b) => a - b));
    assert.ok(html.includes(bookForStory(ready).hook));
  });

  test("the story link is tagged, both answers open an email, and the gate has no complaints", () => {
    const html = buildNewsletterHtml(content, SITE, ready.weekLabel, ready);
    assert.match(html, /href="https:\/\/billricestrategy\.com\/stories\/mailbox-full\?[^"]*utm_content=2027-02-22-wal-story-mailbox-full"/);
    assert.equal(html.match(/href="mailto:/g)?.length, 2);
    const gate = checkIssueHtml(html);
    assert.deepEqual([gate.ok, gate.warnings], [true, []]);
  });

  test("a normal issue is unchanged", () => {
    const html = buildNewsletterHtml(content, SITE, "2027-02-15");
    assert.ok(html.includes("AI para one") && !html.includes("Would you like more"));
  });

  test("list count separates subscribed from unsubscribed", () => {
    assert.deepEqual(countContacts("2027-01-04", [{ unsubscribed: true }, { unsubscribed: false }, { unsubscribed: false }]), {
      weekLabel: "2027-01-04",
      subscribed: 2,
      unsubscribed: 1,
    });
  });
});

import { test, describe } from "node:test";
import assert from "node:assert/strict";
import { buildNewsletterHtml } from "./newsletter-email";
import type { NewsletterContent } from "./newsletter-ai";
import { SENDER_POSTAL_ADDRESS } from "@/lib/sender";

const SITE = "https://workagedleads.com";
const WEEK = "2026-09-08";

const content: NewsletterContent = {
  subject: "Test issue",
  previewText: "Preview",
  personalIntro: "Para one.\n\nPara two.",
  featuredArticle: {
    title: "How to work aged leads",
    slug: "how-to-work-aged-leads",
    spotlight: "A spotlight.",
  },
  quickTips: [
    { title: "Tip one", body: "Body one." },
    { title: "Tip two", body: "Body two." },
  ],
  weeklyDigest: [
    { title: "Post A", slug: "post-a", oneLiner: "One." },
    { title: "Post B", slug: "post-b", oneLiner: "Two." },
  ],
  industryInsight: { headline: "Headline", body: "Body." },
  closingNote: "Closing.",
} as NewsletterContent;

function links(html: string): URL[] {
  return [...html.matchAll(/href="(https:\/\/[^"]+)"/g)].map(
    (m) => new URL(m[1].replace(/&amp;/g, "&")),
  );
}

describe("newsletter site-link tagging", () => {
  test("no link back to our own site is untagged", () => {
    // Fifteen of twenty-seven links used to point home with no UTMs, so blog
    // traffic the newsletter drove arrived as direct/organic and the weekly
    // report's sessionMedium=email filter could never see it. Doing work with
    // no credit looks exactly like doing none.
    const html = buildNewsletterHtml(content, SITE, WEEK);
    const own = links(html).filter((u) => u.origin === SITE);
    assert.ok(own.length > 0, "expected site links in the issue");
    for (const u of own) {
      assert.equal(
        u.searchParams.get("utm_medium"),
        "email",
        `untagged site link: ${u.pathname}`,
      );
      assert.equal(u.searchParams.get("utm_campaign"), "weekly-newsletter", u.pathname);
      assert.ok(u.searchParams.get("utm_content"), `no utm_content: ${u.pathname}`);
    }
  });

  test("every site link carries the issue label in utm_content", () => {
    const html = buildNewsletterHtml(content, SITE, WEEK);
    for (const u of links(html).filter((x) => x.origin === SITE)) {
      assert.ok(
        (u.searchParams.get("utm_content") ?? "").startsWith(`${WEEK}-`),
        `${u.pathname}: ${u.searchParams.get("utm_content")}`,
      );
    }
  });

  test("distinct placements are distinguishable, not collapsed into one row", () => {
    // The footer and the featured button both point at the site; if they shared
    // a utm_content the report could not tell a skim from a click-through.
    const html = buildNewsletterHtml(content, SITE, WEEK);
    const contents = links(html)
      .filter((u) => u.origin === SITE)
      .map((u) => `${u.pathname}|${u.searchParams.get("utm_content")}`);
    assert.equal(new Set(contents).size, contents.length, contents.join("\n"));
  });

  test("store links keep their own campaign, unchanged", () => {
    // Site links must not be mistaken for store links. They answer different
    // questions and only one of them earns.
    const html = buildNewsletterHtml(content, SITE, WEEK);
    const store = links(html).filter((u) => u.hostname.endsWith("agedleadstore.com"));
    assert.ok(store.length > 0, "expected store links");
    for (const u of store) {
      assert.equal(u.searchParams.get("utm_source"), "workagedleads", u.href);
      assert.equal(u.searchParams.get("utm_medium"), "email", u.href);
    }
  });

  test("site links are not tagged as the affiliate source", () => {
    const html = buildNewsletterHtml(content, SITE, WEEK);
    for (const u of links(html).filter((x) => x.origin === SITE)) {
      assert.notEqual(u.searchParams.get("utm_medium"), "affiliate", u.pathname);
    }
  });

  test("carries the sender's physical postal address", () => {
    // CAN-SPAM, 15 U.S.C. § 7704(a)(5)(A)(iii): a commercial email must include a
    // valid physical postal address of the sender. This template shipped without
    // one until 2026-09-15 — the lifecycle mailer had it, the broadcasts did not.
    const html = buildNewsletterHtml(content, SITE, WEEK);
    assert.ok(html.includes(SENDER_POSTAL_ADDRESS), "postal address missing from the newsletter footer");
  });
});

describe("newsletter CTA order (Bill, 2026-12-28)", () => {
  const full: NewsletterContent = {
    ...content,
    personalIntro: "Para one.\n\nPara two.\n\nPara three.",
    weeklyDigest: [
      { title: "Featured again", slug: content.featuredArticle.slug, oneLiner: "Dup." },
      ...["a", "b", "c", "d"].map((x) => ({ title: `Post ${x}`, slug: `post-${x}`, oneLiner: x })),
    ],
  };
  const html = buildNewsletterHtml(full, SITE, "2026-12-28");

  test("paragraph, leads, two paragraphs, book, then the article", () => {
    const order = ["Para one.", "Shop Leads", "Para two.", "Para three.", "Get it on Amazon", "Featured This Week"];
    const at = order.map((s) => html.indexOf(s));
    assert.ok(at.every((i) => i > 0), at.join(","));
    assert.deepEqual(at, [...at].sort((a, b) => a - b));
  });

  test("no store link and no book below the featured article", () => {
    const rest = html.slice(html.indexOf("Featured This Week"));
    assert.doesNotMatch(rest, /agedleadstore\.com|Get it on Amazon/i);
  });

  test("the affiliate disclosure sits with the store links", () => {
    const disclosure = html.indexOf("may earn a commission");
    assert.ok(disclosure > html.indexOf("Shop Leads") && disclosure < html.indexOf("Para two."));
  });

  test("three blog links, never the featured article twice", () => {
    const digest = links(html).filter((u) => (u.searchParams.get("utm_content") ?? "").includes("-digest-"));
    assert.deepEqual(digest.map((u) => u.pathname), ["/blog/post-a", "/blog/post-b", "/blog/post-c"]);
  });

  test("a one-paragraph intro still carries both CTAs", () => {
    const short = buildNewsletterHtml({ ...full, personalIntro: "Only one." }, SITE, WEEK);
    assert.ok(short.includes("Shop Leads") && short.includes("Get it on Amazon"));
  });
});

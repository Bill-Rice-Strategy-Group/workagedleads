/**
 * Schedule "Spam Likely: Why Your Sales Number Gets Flagged and How to Get
 * Answered Again" to go live Mon 2026-12-14, 8am Eastern.
 *
 * WHY (2026-12-10)
 *
 * Bill approved the draft on 2026-12-10 for Monday. The site shows any
 * published post at once whatever its publishedAt, and this project's plan
 * allows no scheduled Content Releases ("active release count exceeds the
 * limit of 0", 2026-12-10). So the post is saved now as a Sanity DRAFT, which
 * the site and the token-based crons (apiVersion 2026-03-14, published
 * perspective) never read, and a scheduled session task publishes it Monday
 * 13:00 UTC with --publish. Bill can also press Publish in Studio.
 *
 * DRY RUN BY DEFAULT.
 *   npx tsx --env-file=.env.local scripts/publish-spam-likely-2026-12-14.ts            dry run
 *   npx tsx --env-file=.env.local scripts/publish-spam-likely-2026-12-14.ts --apply    save the draft
 *   npx tsx --env-file=.env.local scripts/publish-spam-likely-2026-12-14.ts --publish  publish the saved draft
 */

import { createClient } from "@sanity/client";
import { readFileSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";
import { markdownToPortableText } from "../lib/markdown-to-portabletext.js";

const __dirname = dirname(fileURLToPath(import.meta.url));
const DRAFT = join(__dirname, "..", "content", "drafts-2026-12-10", "01-spam-likely", "draft.md");

const SLUG = "spam-likely-label-fix-sales-number";
const DOC_ID = `post-${SLUG}`;
const PUBLISH_AT = "2026-12-14T13:00:00.000Z"; // 8am Eastern
const APPLY = process.argv.includes("--apply");
const PUBLISH = process.argv.includes("--publish");

const META_TITLE = "Spam Likely? Why Your Number Is Flagged and How to Fix It";
const META_DESCRIPTION =
  "Calls showing Spam Likely, Scam Likely or Spam Risk? Who flags your number, how to check and dispute it on each carrier, and how to keep it from coming back.";

function parseFrontmatter(src: string): { data: Record<string, string>; body: string } {
  const m = src.match(/^---\n([\s\S]*?)\n---\n?([\s\S]*)$/);
  if (!m) return { data: {}, body: src };
  const data: Record<string, string> = {};
  for (const line of m[1].split("\n")) {
    const kv = line.match(/^([A-Za-z_][\w]*):\s*(.*)$/);
    if (!kv) continue;
    let val = kv[2].trim();
    if (val.startsWith('"') && val.endsWith('"')) val = val.slice(1, -1);
    data[kv[1]] = val;
  }
  return { data, body: m[2] };
}

const key = () => Math.random().toString(36).slice(2, 10);
const ref = (id: string) => ({ _type: "reference", _ref: id, _key: key() });

async function main() {
  console.log(PUBLISH ? "=== PUBLISH ===" : APPLY ? "=== APPLY ===" : "=== DRY RUN (--apply to write) ===");
  const token = (process.env.SANITY_API_TOKEN || "").trim();
  if (!token) throw new Error("Missing SANITY_API_TOKEN");
  const client = createClient({
    projectId: process.env.NEXT_PUBLIC_SANITY_PROJECT_ID || "p7rbtajg",
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: "2025-02-19",
    token,
    useCdn: false,
  });

  if (PUBLISH) {
    const draft = await client.fetch(`*[_id == $id][0]{_id, title}`, { id: `drafts.${DOC_ID}` }, { perspective: "raw" });
    if (!draft) throw new Error(`drafts.${DOC_ID} not found — nothing to publish.`);
    await client.action({ actionType: "sanity.action.document.publish", draftId: `drafts.${DOC_ID}`, publishedId: DOC_ID } as never);
    const live = await client.fetch(`*[_id == $id][0]{_id, title, publishedAt}`, { id: DOC_ID });
    console.log("published ", JSON.stringify(live));
    return;
  }

  const { data, body: raw } = parseFrontmatter(readFileSync(DRAFT, "utf8"));
  if (data.slug !== SLUG) throw new Error(`Draft slug "${data.slug}" != ${SLUG}`);
  if (META_TITLE.length > 60) throw new Error(`metaTitle is ${META_TITLE.length} chars`);
  if (META_DESCRIPTION.length > 160) throw new Error(`metaDescription is ${META_DESCRIPTION.length} chars`);

  // Editor notes live in an HTML comment at the top; they must not ship.
  const body = raw.replace(/<!--[\s\S]*?-->\s*/g, "");
  for (const banned of ["Editor notes", "DataForSEO", "DRAFT for Bill"]) {
    if (body.includes(banned)) throw new Error(`Body still contains "${banned}"`);
  }
  for (const needle of ["freecallerregistry.com", "voicespamfeedback.com", "callreporting.t-mobile.com", "ecfr.gov", "/book"]) {
    if (!body.includes(needle)) throw new Error(`Body is missing "${needle}"`);
  }

  const blocks = markdownToPortableText(body);
  if (blocks.length < 30) throw new Error(`Only ${blocks.length} blocks — looks wrong`);
  const tables = blocks.filter((b: { _type: string }) => b._type === "table").length;

  const existing = await client.fetch(`*[_id in [$id, "drafts." + $id]][0]._id`, { id: DOC_ID }, { perspective: "raw" });
  if (existing) throw new Error(`${existing} already exists — refusing to schedule a duplicate.`);

  const doc = {
    _id: `drafts.${DOC_ID}`,
    _type: "post" as const,
    title: data.title,
    slug: { _type: "slug" as const, current: SLUG },
    excerpt: data.excerpt,
    publishedAt: PUBLISH_AT,
    contentType: "cluster" as const,
    isFeatured: false,
    author: ref("author-bill-rice"),
    categories: [ref("cat-strategies")],
    leadTypes: [ref("lt-final-expense"), ref("lt-insurance")],
    seo: { metaTitle: META_TITLE, metaDescription: META_DESCRIPTION },
    body: blocks,
  };

  console.log(`post       ${DOC_ID}`);
  console.log(`title      ${doc.title}`);
  console.log(`body       ${blocks.length} blocks, ${tables} table(s)`);
  console.log(`meta       ${META_TITLE.length}-char title, ${META_DESCRIPTION.length}-char description`);
  console.log(`saves as   drafts.${DOC_ID} (publish Monday with --publish)`);
  if (!APPLY) {
    console.log("\nnothing written.");
    return;
  }

  await client.create(doc);
  const saved = await client.fetch(`*[_id == $id][0]{_id, title, publishedAt}`, { id: doc._id }, { perspective: "raw" });
  const live = await client.fetch(`*[_id == $id][0]._id`, { id: DOC_ID });
  console.log("draft     ", JSON.stringify(saved));
  console.log("published now?", live ? "YES (unexpected)" : "no — waits for --publish");
}

main()
  .then(() => process.exit(0))
  .catch((e) => {
    console.error("FAILED:", e instanceof Error ? e.message : e);
    process.exit(1);
  });

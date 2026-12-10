import { NextResponse } from "next/server";
import { createClient } from "@sanity/client";
import { generateAndAttachFeaturedImage } from "@/lib/cron/featured-image";
import { recordCronRun } from "@/lib/cron/heartbeat";

/**
 * Re-source and credit featured images (Bill, 2026-12-09).
 *
 * Audit that day: 156 published posts, 10 with no featured image and 146 with
 * one but no record of where it came from. 74 were pulled from Unsplash by the
 * weekly-content cron, which never stored the photo or photographer; 69 came in
 * with the WordPress migration with no source at all. None could be credited.
 *
 * Each run takes the newest published posts that have no `mainImage.credit`,
 * picks a fresh Unsplash photo with the same picker the weekly cron uses, and
 * stores the credit next to it; the post page shows "Photo by X on Unsplash".
 * When every post is credited the query comes back empty and a run costs one
 * Sanity read, so the cron can stay scheduled as a safety net.
 *
 * BATCH is sized for Unsplash's demo-tier limit (50 requests/hour): usually two
 * requests per post (one search, one download ping), up to five when the first
 * results are all photos other posts already use. A rate-limit response ends the run early; the next hour
 * picks up where it stopped.
 */
export const maxDuration = 300;
export const dynamic = "force-dynamic";

const BATCH = 10;

export async function GET(request: Request) {
  const started = Date.now();
  if (request.headers.get("authorization") !== `Bearer ${process.env.CRON_SECRET}`) {
    return NextResponse.json({ error: "unauthorized" }, { status: 401 });
  }
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const token = (process.env.SANITY_API_TOKEN || "").trim();
  if (!projectId || !token) {
    return NextResponse.json({ error: "missing Sanity config" }, { status: 500 });
  }
  const client = createClient({
    projectId,
    dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
    apiVersion: "2026-03-14",
    token,
    useCdn: false,
  });

  const remainingBefore: number = await client.fetch(
    `count(*[_type == "post" && !(_id in path("drafts.**")) && !defined(mainImage.credit.photographer)])`
  );
  const posts: { _id: string; title: string }[] = await client.fetch(
    `*[_type == "post" && !(_id in path("drafts.**")) && !defined(mainImage.credit.photographer)]
      | order(publishedAt desc)[0...$n]{ _id, title }`,
    { n: BATCH }
  );

  const exclude = new Set<string>();
  const results = [];
  for (const p of posts) {
    const out = await generateAndAttachFeaturedImage(p._id, p.title, { excludePhotoIds: exclude });
    results.push({ id: p._id, ...out });
    if (out.status === "created") exclude.add(out.photoId);
    if (out.status === "skipped" && (out.reason === "rate-limited" || out.reason === "no-key")) break;
  }

  const created = results.filter((r) => r.status === "created").length;
  const limited = results.some((r) => r.status === "skipped" && (r.reason === "rate-limited" || r.reason === "no-key"));
  await recordCronRun({
    name: "featured-image-credits",
    status: posts.length === 0 || created === posts.length ? "ok" : created > 0 || limited ? "partial" : "failed",
    detail: `${created} of ${posts.length} credited; ${remainingBefore - created} left`,
    durationMs: Date.now() - started,
  });
  return NextResponse.json({
    remainingBefore,
    attempted: results.length,
    created,
    remainingAfter: remainingBefore - created,
    results,
  });
}

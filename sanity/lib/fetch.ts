import { unstable_cache } from "next/cache";
import { client, fallbackClient } from "../client";
import { SANITY_RETRY, withRetry, type RetryOptions } from "./retry";

/**
 * Every Sanity-backed route in this app is prerendered at build time. Without a
 * cache directive Next treats that prerender as permanent, so publishing in the
 * Studio changed nothing on the live site until the next deploy — the dynamic
 * `/lead-types/[slug]` route picked a new document up immediately while the
 * static `/lead-types` index and `/sitemap.xml` kept serving build-time HTML,
 * which reads as "the CMS is broken" rather than "the page is cached".
 *
 * Tagging each query fixes both halves: `revalidateTag(SANITY_CACHE_TAG)` from
 * the Studio webhook (see app/api/revalidate/route.ts) flushes every Sanity page
 * at once, and the time window below bounds the staleness even when no webhook
 * is configured. The webhook is the fast path; the window is the guarantee.
 */
export const SANITY_CACHE_TAG = "sanity";

/**
 * Fallback staleness bound, in seconds. Only reached when the webhook is not
 * configured or did not fire. Publishing here runs a few times a week and these
 * are cheap static pages, so a short window costs little — regeneration is
 * request-driven, not scheduled.
 */
export const SANITY_REVALIDATE_SECONDS = 300;

export interface SanityFetchOptions {
  /** Extra cache tags, on top of the global one. Enables narrower purges later. */
  tags?: string[];
  /** Override the staleness bound for a single query. */
  revalidate?: number;
}

type SanityParams = Record<string, unknown>;

interface QueryClient {
  fetch<T>(query: string, params: SanityParams, options: { signal: AbortSignal }): Promise<T>;
}

/**
 * One Sanity read with timeout and retry (./retry.ts). The last attempt goes
 * to the uncached API host instead of the CDN; see `fallbackClient`.
 * Exported for tests: the clients and retry options are injectable.
 */
export function readWithRetry<T>(
  query: string,
  params: SanityParams,
  primary: QueryClient,
  fallback: QueryClient | null,
  retry: RetryOptions = SANITY_RETRY
): Promise<T> {
  return withRetry((signal, _attempt, isLast) => {
    const target = isLast && fallback ? fallback : primary;
    return target.fetch<T>(query, params, { signal });
  }, retry);
}

/**
 * Cached through unstable_cache rather than the `next` tags and revalidate
 * options on fetch.
 *
 * Why: with the fetch data cache, a stale entry is served at once and Next
 * refetches it in the background with the raw request, outside withRetry.
 * When that refetch hit a Sanity CDN blip, Next console.error'd a bare
 * `TypeError: fetch failed` (12 to 40 a day in Nov and Dec 2026) and the retry
 * never ran. unstable_cache's background refresh calls the function below, so
 * the refresh gets the full retry and host fallback. If even that fails, Next
 * logs it once and keeps serving the stale value.
 *
 * Fetches inside unstable_cache are treated as no-store, so the result is
 * cached once, here, under the same tag and window as before. The webhook's
 * revalidateTag(SANITY_CACHE_TAG) purges it the same way.
 */
// eslint-disable-next-line @typescript-eslint/no-explicit-any
export async function sanityFetch<T = any>(
  query: string,
  // GROQ accepts strings, numbers, booleans, and arrays as params; widen to any.
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  params?: Record<string, any>,
  options?: SanityFetchOptions
): Promise<T | null> {
  const sanity = client;
  if (!sanity) return null;
  const tags = [SANITY_CACHE_TAG, ...(options?.tags ?? [])];
  const revalidate = options?.revalidate ?? SANITY_REVALIDATE_SECONDS;
  // The query and params are the call's arguments, so they are part of the
  // cache key; the key parts below only separate different cache settings.
  const cached = unstable_cache(
    (q: string, p: SanityParams) =>
      readWithRetry<T>(q, p, sanity, fallbackClient),
    ["sanityFetch", String(revalidate), ...tags],
    { tags, revalidate }
  );
  return cached(query, params ?? {});
}

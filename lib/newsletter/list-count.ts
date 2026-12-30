/**
 * How many people had unsubscribed when each issue went out.
 *
 * Bill, 2026-12-30: keep the short stories in this newsletter if readers like
 * them or unsubscribes don't change. Resend keeps an unsubscribed flag on each
 * contact and no date, so the only way to compare two weeks is to write the
 * total down every Tuesday. An issue's unsubscribes are the next Tuesday's
 * total minus its own. Other mail that week and the daily opt-out sync are in
 * that number too, so compare a week with several normal weeks, not with zero.
 *
 * Kept in Sanity, not in the archive: this repo is public. The dot in the id
 * keeps the document private even in a public dataset.
 */
import { createClient } from "next-sanity";

export interface ListCount {
  weekLabel: string;
  subscribed: number;
  unsubscribed: number;
}

export function countContacts(weekLabel: string, contacts: { unsubscribed: boolean }[]): ListCount {
  const unsubscribed = contacts.filter((c) => c.unsubscribed).length;
  return { weekLabel, subscribed: contacts.length - unsubscribed, unsubscribed };
}

/** Never throws: a missed count must not look like a missed send. */
export async function recordListCount(count: ListCount): Promise<void> {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const token = (process.env.SANITY_API_TOKEN || "").trim();
  if (!projectId || !token) return;
  try {
    await createClient({
      projectId,
      dataset: process.env.NEXT_PUBLIC_SANITY_DATASET || "production",
      apiVersion: "2026-03-14",
      token,
      useCdn: false,
    }).createOrReplace({
      _id: `newsletterListCount.${count.weekLabel}`,
      _type: "newsletterListCount",
      ...count,
      countedAt: new Date().toISOString(),
    });
  } catch (err) {
    console.error(`[ListCount] Could not record ${count.weekLabel}:`, err);
  }
}

/**
 * Which blog posts end with the Nobody Answers box (Bill, 2026-12-09: "get the
 * links to the books in relevant blog posts").
 *
 * Nobody Answers is written for agents who work aged leads; its story is an
 * insurance agent. So the box goes on:
 *   - posts tagged with an insurance lead type (insurance, final expense, life,
 *     IUL, health, Medicare, auto), and
 *   - Strategies and Scripts & Outreach posts, which are about working leads
 *     in general,
 * and NOT on posts whose only lead types are ones the book doesn't speak to:
 * legal / MVA / SSDI (attorneys; and the partner doesn't sell them) and solar /
 * home improvement (contractors). The two posts the book grew out of always
 * show it. On 2026-12-09 this matched 96 of 156 published posts.
 */
const ALWAYS = new Set([
  "70-dials-nobody-answers-email-decides-who-you-call",
  "aged-leads-customer-database-ai-assistant",
]);
const INSURANCE = /insurance|final expense|life|iul|medicare/i;
const NOT_FOR_BOOK = /legal|mva|ssdi|solar|home improvement/i;
const GENERAL_CATEGORIES = /strateg|scripts/i;

interface Named {
  title?: string | null;
}

export function showNobodyAnswersBox(post: {
  slug?: { current?: string } | null;
  leadTypes?: Named[] | null;
  categories?: Named[] | null;
}): boolean {
  const slug = post.slug?.current ?? "";
  if (ALWAYS.has(slug)) return true;
  const lts = (post.leadTypes ?? []).map((l) => l.title ?? "").filter(Boolean);
  const cats = (post.categories ?? []).map((c) => c.title ?? "").filter(Boolean);
  if (lts.length > 0 && lts.every((t) => NOT_FOR_BOOK.test(t))) return false;
  if (lts.some((t) => INSURANCE.test(t))) return true;
  return cats.some((c) => GENERAL_CATEGORIES.test(c));
}

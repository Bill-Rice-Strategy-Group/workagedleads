/**
 * Facts about Bill's book "Sales Team of One", shared by the /book page and the
 * launch email so the two can't drift.
 *
 * Source: the Amazon product page, read 2026-11-27. Price and reviews are left
 * out on purpose — Amazon sets the price, and the book had no reviews yet.
 */
export const BOOK = {
  title: "Sales Team of One",
  subtitle: "How to Stay Irreplaceable When AI Comes for the Sales Team",
  tagline:
    "The story of a founder who has to become his company's entire revenue engine, and the method underneath it: expertise, fed by curiosity, that compounds into an audience, a pipeline and a moat.",
  asin: "B0HMFQ2C9G",
  /** Clean product URL. No Associates tag: add a disclosure if one is added. */
  amazonUrl: "https://www.amazon.com/dp/B0HMFQ2C9G",
  /** Paperback (ISBN 979-8982139610, 124 pages), from its Amazon page 2026-12-09. Bill wants the paperback pushed first. */
  paperbackUrl: "https://www.amazon.com/dp/B0HMMFG56M",
  /** Cover on Sanity's image CDN, for emails (see lib/newsletter/book-cover-block.ts). */
  coverCdnUrl: "https://cdn.sanity.io/images/p7rbtajg/production/9e0d79fddb78160c63a720338a95c797fda0c7e3-600x959.jpg",
  isbn13: "9798982139603",
  publisher: "Bill Rice Strategy Group",
  datePublished: "2026-10-20",
  datePublishedLabel: "October 2026",
  printLength: 130,
  coverPath: "/images/book/sales-team-of-one-cover.jpg",
  coverAlt: "Cover of Sales Team of One by Bill Rice",
} as const;

/**
 * Nobody Answers (Bill Rice), the aged-lead book. Kindle release 2026-12-10.
 *
 * Source: the Amazon product page, read 2026-12-09 (title, subtitle, 168 pages,
 * publication date), and the KDP emails of 2026-11-29 (ASIN, release date). The
 * print ISBN 9798982139634 is from KDP; the paperback went live 2026-12-10. Price and
 * reviews are left out on purpose, as for BOOK above.
 *
 * Cover: the Amazon listing image, resized to 600px wide.
 */
export const NOBODY_ANSWERS = {
  title: "Nobody Answers",
  subtitle: "A Story About Aged Leads, AI, and the Agents Who Still Get the Yes",
  kicker: "For agents who work aged leads",
  asin: "B0HN2WTTFQ",
  amazonUrl: "https://www.amazon.com/dp/B0HN2WTTFQ",
  /**
   * Paperback product page. Bill prefers readers buy the paperback (2026-12-09),
   * so the main buy button uses this and the Kindle link becomes secondary.
   * ISBN 9798982139634; KDP reported it live 2026-12-10, and Amazon showed it
   * in stock (sold by Amazon.com) at B0HT7KF7TX the same day.
   */
  paperbackUrl: "https://www.amazon.com/dp/B0HT7KF7TX" as string | null,
  printIsbn13: "9798982139634",
  publisher: "Bill Rice Strategy Group",
  datePublished: "2026-12-10",
  datePublishedLabel: "December 2026",
  printLength: 168,
  coverPath: "/images/book/nobody-answers-cover.jpg",
  /** Cover on Sanity's image CDN, for emails (see lib/newsletter/book-cover-block.ts). */
  coverCdnUrl: "https://cdn.sanity.io/images/p7rbtajg/production/a4d79bbd954888d09ea236b4bad445c0e3cca3eb-600x959.jpg",
  coverAlt: "Cover of Nobody Answers by Bill Rice",
} as const;

/**
 * Nobody Reads (Bill Rice), Team of One book 3, for fintech founders. It isn't
 * for this site's agents, so it gets a card on the /book hub and no page here.
 * Title, subtitle, kicker and cover are from the published files (2026-12-29).
 */
export const NOBODY_READS = {
  title: "Nobody Reads",
  subtitle:
    "A Story About Content Strategy, AI, and the Executives Who Become the Center of Their Market",
  kicker: "For founders of lean fintech companies",
  /** Its home page. */
  aboutUrl: "https://billricestrategy.com/books#nobody-reads",
  /** Kindle edition, on sale 2026-12-29. */
  amazonUrl: "https://www.amazon.com/dp/B0HY9LBD4B",
  /**
   * Paperback product page. Null until Amazon can sell it: the listing is
   * B0HY9PF63J, but it had no buy button on 2026-12-29.
   */
  paperbackUrl: null as string | null,
  coverPath: "/images/book/nobody-reads-cover.jpg",
  coverAlt: "Cover of Nobody Reads by Bill Rice",
} as const;

/** Where the main "Get it on Amazon" button goes: paperback when listed, else Kindle. */
export function nobodyAnswersBuyUrl(): string {
  return NOBODY_ANSWERS.paperbackUrl ?? NOBODY_ANSWERS.amazonUrl;
}

/** Nobody Reads' buy link: paperback when it can be bought, else Kindle. */
export function nobodyReadsBuyUrl(): string {
  return NOBODY_READS.paperbackUrl ?? NOBODY_READS.amazonUrl;
}

/** Sales Team of One's main buy link: the paperback (Bill, 2026-12-09). */
export function salesTeamBuyUrl(): string {
  return BOOK.paperbackUrl;
}

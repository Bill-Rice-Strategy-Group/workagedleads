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
 * print ISBN 9798982139634 is from KDP; the paperback had not linked to the
 * Kindle page when this was written, so only the Kindle link is used. Price and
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
  printIsbn13: "9798982139634",
  publisher: "Bill Rice Strategy Group",
  datePublished: "2026-12-10",
  datePublishedLabel: "December 2026",
  printLength: 168,
  coverPath: "/images/book/nobody-answers-cover.jpg",
  coverAlt: "Cover of Nobody Answers by Bill Rice",
} as const;

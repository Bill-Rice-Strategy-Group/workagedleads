/**
 * The one book each weekly newsletter carries, below the leads CTA.
 *
 * Bill, 2026-12-28: two CTAs near the top of the issue (leads first, then one
 * rotating book with its cover) and none at the bottom.
 *
 * Eight blurbs, one per issue, then the cycle repeats. Nobody Answers takes
 * four because it was written for this list, Sales Team of One takes two,
 * Nobody Reads takes one because it is for people who market a company, and
 * Broke at a Million takes one because it is for people who run a shop.
 *
 * COPY SOURCE: only facts already in the two approved launch letters
 * (nobody-answers-launch-email.ts, book-launch-email.ts), or for Nobody Reads
 * the book itself. Broke at a Million's blurb is Bill's approved copy
 * (2026-12-31). No price, no review count, no deadline.
 *
 * Links go to our own book pages, like every other book email, so the visit
 * shows in GA4. The Amazon button is on the page. Nobody Reads and Broke at a
 * Million have no page on this site, so they link to billricestrategy.com/books.
 */
import { BOOK, NOBODY_ANSWERS } from "@/lib/book";

export interface BookFeature {
  /** Rides in utm_content. Renaming one breaks its trend line. */
  key: string;
  title: string;
  coverUrl: string;
  coverAlt: string;
  /** A path on this site, or an absolute URL. May end in a #fragment. */
  path: string;
  hook: string;
  /** May contain <em>. */
  blurb: string;
  /** Key of the blurb to run instead while this one's book is not on sale. */
  standIn?: string;
}

/**
 * Turn on only when Amazon lists Nobody Reads AND billricestrategy.com/books
 * shows it. Until then its slot runs the stand-in, so no email sends a reader
 * to a book they can't buy.
 */
export const NOBODY_READS_ON_SALE = true;

/**
 * Broke at a Million goes on sale Sunday 2027-01-10 and first runs in the
 * issue labeled 2027-01-11. Set this to false BEFORE Sunday's draft if Amazon
 * is late: the issue sends itself on Tuesday, and Nobody Reads takes the slot.
 */
export const BROKE_AT_A_MILLION_ON_SALE = true;

const NA = { title: NOBODY_ANSWERS.title, coverUrl: NOBODY_ANSWERS.coverCdnUrl, coverAlt: NOBODY_ANSWERS.coverAlt, path: "/book" };
const STO = { title: BOOK.title, coverUrl: BOOK.coverCdnUrl, coverAlt: BOOK.coverAlt, path: "/book/sales-team-of-one" };
// Confirm this image loads without a bot challenge before turning it on.
const NR = {
  title: "Nobody Reads",
  coverUrl: "https://billricestrategy.com/books/nobody-reads.jpg",
  coverAlt: "Cover of Nobody Reads by Bill Rice",
  path: "https://billricestrategy.com/books#nobody-reads",
};
const BAM = {
  title: "Broke at a Million",
  coverUrl: "https://billricestrategy.com/books/broke-at-a-million.jpg",
  coverAlt: "Cover of Broke at a Million by Bill Rice",
  path: "https://billricestrategy.com/books#broke-at-a-million",
};

export const BOOK_ROTATION: BookFeature[] = [
  {
    ...NA,
    key: "na-74-dials",
    hook: "Seventy-four dials. Two voicemails. No conversations.",
    blurb:
      "<em>Nobody Answers</em> is a story about working aged leads when the phone stops working. Every chapter ends with something you can do Monday.",
  },
  {
    ...NA,
    key: "na-do-this-monday",
    hook: "A story you can use on Monday.",
    blurb:
      "Every chapter of <em>Nobody Answers</em> ends with Do This Monday: a no-tech way and an AI assistant way to work your aged leads.",
  },
  {
    ...BAM,
    key: "bam-leads-now",
    hook: "You pay for the leads now. The loans close months later.",
    blurb:
      "My new book, <em>Broke at a Million</em>, is a story about a mortgage broker having her best year with eleven days of cash. It's for anyone who runs a shop and buys leads to grow it.",
    standIn: "nr-no-customers",
  },
  {
    ...STO,
    key: "sto-one-person",
    hook: "One person, one number, no team.",
    blurb:
      "<em>Sales Team of One</em> follows a software founder who has to become his company's whole sales team. If you sell on your own, you'll know the problem.",
  },
  {
    ...NR,
    key: "nr-no-customers",
    hook: "What if you post every week and nobody reads it?",
    blurb:
      "<em>Nobody Reads</em> is a story about a founder whose blog brings in no customers, and what she does about it. It's for people who run or market a small financial company.",
    standIn: "na-spam-likely",
  },
  {
    ...NA,
    key: "na-hank-and-jess",
    hook: "He has sold since 1990. She has never sold anything.",
    blurb:
      "In <em>Nobody Answers</em>, Hank and his daughter Jess build a practice where AI does the paperwork and he does the part no machine can.",
  },
  {
    ...STO,
    key: "sto-where-ai-helps",
    hook: "Where does AI help when you sell alone?",
    blurb:
      "<em>Sales Team of One</em> covers where AI really helps a solo seller, and the places where leaning on it costs you the deal.",
  },
  {
    ...NA,
    key: "na-spam-likely",
    hook: "His number shows up as \"Spam Likely.\" Now what?",
    blurb:
      "In <em>Nobody Answers</em>, an agent who has sold life insurance since 1990 learns to let email decide who he calls.",
  },
];

/** The Monday label of the first issue that carried a book. */
const FIRST_ISSUE = "2026-12-28";
const WEEK_MS = 7 * 86_400_000;

/**
 * The book for an issue label (`YYYY-MM-DD`). Same label, same book, for as
 * long as the on-sale switches don't change.
 */
export function bookForIssue(
  weekLabel: string,
  nobodyReadsOnSale: boolean = NOBODY_READS_ON_SALE,
  brokeOnSale: boolean = BROKE_AT_A_MILLION_ON_SALE,
): BookFeature {
  const weeks = Math.floor((Date.parse(weekLabel) - Date.parse(FIRST_ISSUE)) / WEEK_MS);
  if (Number.isNaN(weeks)) throw new Error(`Bad issue label: ${weekLabel}`);
  const offSale = (b: BookFeature) =>
    (b.title === NR.title && !nobodyReadsOnSale) || (b.title === BAM.title && !brokeOnSale);
  const n = BOOK_ROTATION.length;
  let pick = BOOK_ROTATION[((weeks % n) + n) % n];
  // A stand-in can have its own: Broke at a Million, then Nobody Reads, then Nobody Answers.
  while (offSale(pick)) pick = BOOK_ROTATION.find((b) => b.key === pick.standIn)!;
  return pick;
}

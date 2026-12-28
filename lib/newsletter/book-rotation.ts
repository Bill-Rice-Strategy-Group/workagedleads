/**
 * The one book each weekly newsletter carries, below the leads CTA.
 *
 * Bill, 2026-12-28: two CTAs near the top of the issue (leads first, then one
 * rotating book with its cover) and none at the bottom.
 *
 * Six blurbs, one per issue, then the cycle repeats, so a reader never sees
 * the same blurb twice in six weeks. Nobody Answers takes four of the six
 * because it was written for this list. To add a book, add its blurbs here.
 *
 * COPY SOURCE: only facts already in the two approved launch letters
 * (nobody-answers-launch-email.ts, book-launch-email.ts). No price, no review
 * count, no deadline.
 *
 * Links go to our own book pages, like every other book email, so the visit
 * shows in GA4. The Amazon button is on the page.
 */
import { BOOK, NOBODY_ANSWERS } from "@/lib/book";

export interface BookFeature {
  /** Rides in utm_content. Renaming one breaks its trend line. */
  key: string;
  title: string;
  coverUrl: string;
  coverAlt: string;
  path: string;
  hook: string;
  /** May contain <em>. */
  blurb: string;
}

const NA = { title: NOBODY_ANSWERS.title, coverUrl: NOBODY_ANSWERS.coverCdnUrl, coverAlt: NOBODY_ANSWERS.coverAlt, path: "/book" };
const STO = { title: BOOK.title, coverUrl: BOOK.coverCdnUrl, coverAlt: BOOK.coverAlt, path: "/book/sales-team-of-one" };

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
    ...NA,
    key: "na-spam-likely",
    hook: "His number shows up as \"Spam Likely.\" Now what?",
    blurb:
      "In <em>Nobody Answers</em>, an agent who has sold life insurance since 1990 learns to let email decide who he calls.",
  },
  {
    ...STO,
    key: "sto-one-person",
    hook: "One person, one number, no team.",
    blurb:
      "<em>Sales Team of One</em> follows a software founder who has to become his company's whole sales team. If you sell on your own, you'll know the problem.",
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
];

/** The Monday label of the first issue that carried a book. */
const FIRST_ISSUE = "2026-12-28";
const WEEK_MS = 7 * 86_400_000;

/** The book for an issue label (`YYYY-MM-DD`). Same label, same book, always. */
export function bookForIssue(weekLabel: string): BookFeature {
  const weeks = Math.floor((Date.parse(weekLabel) - Date.parse(FIRST_ISSUE)) / WEEK_MS);
  if (Number.isNaN(weeks)) throw new Error(`Bad issue label: ${weekLabel}`);
  const n = BOOK_ROTATION.length;
  return BOOK_ROTATION[((weeks % n) + n) % n];
}

/**
 * Issues that open with one of Bill's original short stories.
 *
 * Bill, 2026-12-30: try the stories in this newsletter once, ask readers
 * whether they want more, and keep them if people like it or unsubscribes
 * don't change.
 *
 * The story's own words replace the AI intro. The leads box, the book and the
 * rest of the issue stay where they are.
 *
 * THIS LIST SENDS ITSELF, so nothing here runs until Bill has read it:
 * - `approved` stays false until Bill OKs the exact copy below. While it is
 *   false the week runs as a normal issue and Sunday's preview says so.
 * - The link goes to billricestrategy.com/stories/<slug>, which is a 404 until
 *   that site's own entry (src/lib/stories.ts) is approved and deployed.
 *   Approve there first. That page opens at midnight ET on the entry's `date`,
 *   which has to be this issue's Tuesday or earlier.
 *
 * This repo is public. Keep the story's full text out of it.
 */
import { REPLY_TO_EMAIL } from "@/lib/resend";
import { BOOK_ROTATION, type BookFeature } from "./book-rotation";
import { coverHref } from "./book-cover-block";

export interface StoryIssue {
  /** Monday label of the issue, like every archive. The send is the next day. */
  weekLabel: string;
  approved: boolean;
  slug: string;
  title: string;
  /** Absolute URL of the 16:9 picture. An approved story must have one. */
  poster: string | null;
  posterAlt: string;
  summary: string;
  subject: string;
  previewText: string;
  /** Runs above the leads box. */
  opening: string;
  /** Run below the leads box, above the story card. */
  beforeCard: string[];
  /** Runs below the story card. */
  afterCard: string[];
  /** Key in BOOK_ROTATION for the book the characters come from. */
  bookKey: string;
}

export const STORY_ISSUES: StoryIssue[] = [
  {
    weekLabel: "2027-01-04",
    approved: true,
    slug: "mailbox-full",
    title: "Mailbox Full",
    poster: "https://billricestrategy.com/stories/mailbox-full/poster.jpg",
    posterAlt: "30 messages, 0 checked. Mailbox Full, a short story by Bill Rice",
    summary: "Hank says nobody calls him back. His daughter calls his office line to see what happens.",
    subject: "He left nine messages. Nobody called back.",
    previewText: "A short story about a life insurance agent and a small red light.",
    opening:
      "Hank Mercer sells life insurance in a small town in Ohio. He has left nine messages this week, and at supper on Friday he says that nobody returns a phone call anymore. His daughter puts down her fork, takes out her phone and calls his office line.",
    beforeCard: [
      "That's how my new short story starts. It takes about five minutes to read. If you've read <em>Nobody Answers</em>, you already know Hank and Jess.",
    ],
    afterCard: [
      "Before you work another list, call your own number from somebody else's phone and leave a message. Then find out who hears it, and how long it takes.",
    ],
    bookKey: "na-hank-and-jess",
  },
];

/** The approved story for an issue label, or null for a normal issue. */
export function storyForIssue(weekLabel: string, stories: StoryIssue[] = STORY_ISSUES): StoryIssue | null {
  return stories.find((s) => s.weekLabel === weekLabel && s.approved && s.poster !== null) ?? null;
}

/** A story due this week that can't run yet, so the preview can tell Bill. */
export function storyNotReady(weekLabel: string, stories: StoryIssue[] = STORY_ISSUES): StoryIssue | null {
  const due = stories.find((s) => s.weekLabel === weekLabel) ?? null;
  return due && !storyForIssue(weekLabel, stories) ? due : null;
}

export function bookForStory(story: StoryIssue): BookFeature {
  const book = BOOK_ROTATION.find((b) => b.key === story.bookKey);
  if (!book) throw new Error(`No book blurb called ${story.bookKey}`);
  return book;
}

/**
 * A reply with the answer already in the subject. Email instead of a click
 * counter, because security scanners open every link in a message and would
 * vote both ways.
 */
export function feedbackHref(story: StoryIssue, answer: "yes" | "no"): string {
  const subject = answer === "yes" ? `Yes, more stories (${story.title})` : `No more stories (${story.title})`;
  return `mailto:${REPLY_TO_EMAIL}?subject=${encodeURIComponent(subject)}`;
}

/** The story card and the question under it. `href` is already tagged. */
export function storyCardHtml(story: StoryIssue, href: string): string {
  const p = (text: string) => `<p style="margin: 0 0 16px 0; line-height: 1.7;">${text}</p>`;
  const picture = story.poster
    ? `<a href="${coverHref(href)}"><img src="${story.poster}" width="534" alt="${story.posterAlt}" style="display: block; width: 100%; max-width: 534px; height: auto; border: 0; border-radius: 8px 8px 0 0;"></a>`
    : "";
  const answer = (which: "yes" | "no", label: string) =>
    `<a href="${feedbackHref(story, which)}" style="display: inline-block; margin: 0 8px 8px 0; background-color: #ffffff; color: #1e40af; border: 1px solid #1e40af; padding: 9px 16px; border-radius: 6px; text-decoration: none; font-weight: 700; font-size: 14px; white-space: nowrap;">${label}</a>`;
  return `
          <!-- Short story -->
          <tr>
            <td class="cta" style="padding: 0 32px 8px;">
              ${story.beforeCard.map(p).join("")}
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e5e7eb; border-radius: 8px; margin: 0 0 20px 0;">
                <tr><td>${picture}</td></tr>
                <tr>
                  <td style="padding: 18px 20px 20px;">
                    <p style="margin: 0 0 6px 0; color: #111827; font-size: 19px; font-weight: 700; line-height: 1.35;">${story.title}</p>
                    <p style="margin: 0 0 14px 0; color: #374151; font-size: 15px; line-height: 1.55;">${story.summary}</p>
                    <a href="${href}" style="display: inline-block; background-color: #1e40af; color: #ffffff; padding: 11px 20px; border-radius: 6px; text-decoration: none; font-weight: 700; font-size: 15px; white-space: nowrap;">Read the story &rarr;</a>
                  </td>
                </tr>
              </table>
              ${story.afterCard.map(p).join("")}
              <p style="margin: 0 0 10px 0; line-height: 1.7; font-weight: 700; color: #111827;">Would you like more stories like this one?</p>
              <p style="margin: 0 0 4px 0;">${answer("yes", "Yes, send me more")}${answer("no", "No, stick to lead tips")}</p>
              <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 13px; line-height: 1.5;">Each one opens an email to me with the answer filled in. Add a line if you'd like.</p>
            </td>
          </tr>`;
}

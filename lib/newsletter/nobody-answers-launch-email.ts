/**
 * One-off list email: launch of Bill's book "Nobody Answers" (Kindle, out
 * 2026-12-10, ASIN B0HN2WTTFQ).
 *
 * WHY (Bill, 2026-12-09)
 *
 * Nobody Answers is the aged-lead book, written for exactly this list. Its
 * release day (12-10) carries only a P.S. in the aged-leads-database email, so
 * this is the dedicated announcement. It takes the Thu 2026-12-17 slot that was
 * Sales Team of One's; that email moves to January (see book-launch-email.ts),
 * so the list never gets two book emails in one week.
 *
 * COPY SOURCE. Every story fact is from the back cover Bill approved on
 * 2026-11-28 (aged-lead-book repo, cover/back-cover.md) and its KDP listing:
 * the 74 dials, Hank since 1990, "Spam Likely", Jess, Thanksgiving to spring,
 * Do This Monday. The page count (168) is from the Amazon page, 2026-12-09.
 *
 * NOT APPROVED YET: NA_LAUNCH_APPROVED_AT is null, so
 * scripts/nobody-answers-launch-schedule.ts --apply refuses. Bill reviews the
 * --test copy first.
 *
 * Same shape and rules as book-launch-email.ts: plain personal letter, ONE
 * link, to /book on our site with UTMs (by 12-17 /book carries the Kindle
 * link), no store link, no price, no review count, honest-review-only ask with
 * no incentive, no deadline.
 */
import { rebrandNoticeHtml } from "@/lib/rebrand-notice";
import { NOBODY_ANSWERS } from "@/lib/book";
import { bookCoverBlockHtml } from "./book-cover-block";
import { senderAddressHtml } from "@/lib/sender";

export const NA_LAUNCH_CAMPAIGN = "book-nobody-answers";

/** Set to the ISO date Bill approves the copy and send date. */
export const NA_LAUNCH_APPROVED_AT: string | null = "2026-12-09";

export const NA_LAUNCH_EMAIL = {
  label: "2026-12-17",
  subject: "I wrote a book for people who work aged leads",
  /** Alternates for Bill to choose from; not used in code. */
  subjectAlternates: [
    "Seventy-four dials. Two voicemails. No conversations.",
    "Nobody Answers (my new book)",
  ],
  previewText: "Seventy-four dials, two voicemails, no conversations. A story about what to do instead.",
  body: [
    "Seventy-four dials. Two voicemails. No conversations.",
    "If you work aged leads, you know that day. I've been writing about it in these emails for a while: why aged leads aren't really leads, why email should decide who you call, how to work the people who say \"not yet.\" Now it's all in one place, in order.",
    "It's a book called <em>Nobody Answers: A Story About Aged Leads, AI, and the Agents Who Still Get the Yes</em>.",
    "It's told as a story. Hank Mercer has sold life insurance in small-town Ohio since 1990. Sitting at a kitchen table with a widow who wants to leave her kids a little something, he's as good as anyone alive. But the phone stopped working. His number shows up as \"Spam Likely,\" the people on his aged leads let it ring, and dialing harder only makes it worse.",
    "Then his daughter Jess moves home for the winter. Her marketing job just went to AI. She can build a back office in an afternoon, and she has never sold anything to anyone face to face. Between Thanksgiving and spring, they build a two-person practice where an AI assistant does the paperwork and Hank does the part no machine can.",
    "Every chapter ends with Do This Monday: a no-tech way and an assistant way, so you can use it whether or not you ever touch AI.",
    // Paperback first (Bill, 2026-12-09). Until Amazon lists it the copy says
    // "on Amazon"; re-running the schedule script after paperbackUrl is set
    // picks up the paperback wording.
    NOBODY_ANSWERS.paperbackUrl
      ? "It's about 168 pages, and the paperback is on Amazon now:"
      : "It's about 168 pages, and it's on Amazon now:",
  ],
  linkText: NOBODY_ANSWERS.paperbackUrl ? "Get the paperback on Amazon" : "Get it on Amazon",
  ps: "P.S. If you read it, an honest review on Amazon helps a new book more than you'd think. And if you'd rather just tell me what you thought, hit reply. I read every one.",
} as const;

export function naBookPageUrl(siteUrl: string): string {
  const p = new URLSearchParams({
    utm_source: "newsletter",
    utm_medium: "email",
    utm_campaign: NA_LAUNCH_CAMPAIGN,
    utm_content: `${NA_LAUNCH_EMAIL.label}-book`,
  });
  return `${siteUrl}/book?${p.toString()}`;
}

const P = `margin: 0 0 16px 0; color: #374151; font-size: 16px; line-height: 1.7;`;

export function buildNaLaunchHtml(siteUrl: string): string {
  const e = NA_LAUNCH_EMAIL;
  const paragraphs = e.body.map((t) => `<p style="${P}">${t}</p>`).join("\n              ");
  return `<!DOCTYPE html>
<html lang="en">
<head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"><title>${e.subject}</title></head>
<body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, Arial, sans-serif;">
  <div style="display: none; max-height: 0; overflow: hidden; opacity: 0;">${e.previewText}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6;">
    <tr>
      <td align="center" style="padding: 24px 16px;">
        <table role="presentation" width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden;">
          <tr>
            <td style="padding: 32px 32px 8px;">
              ${paragraphs}
              ${bookCoverBlockHtml({
                coverUrl: NOBODY_ANSWERS.coverCdnUrl,
                alt: "Nobody Answers by Bill Rice",
                href: naBookPageUrl(siteUrl),
                text: "<em>Nobody Answers</em>, by Bill Rice.",
                linkText: e.linkText,
              })}
              <p style="margin: 8px 0 16px 0; color: #111827; font-size: 16px; line-height: 1.7;">Talk soon,<br>Bill</p>
              <p style="margin: 0 0 24px 0; color: #374151; font-size: 15px; line-height: 1.7;">${e.ps}</p>
            </td>
          </tr>
          <tr>
            <td style="background-color: #f9fafb; padding: 24px 32px; border-top: 1px solid #e5e7eb; text-align: center;">
              <p style="margin: 0 0 8px 0; color: #9ca3af; font-size: 12px;">
                You're receiving Aged Leads Insights — practical coaching on working aged leads — published by Bill Rice. Nobody Answers is Bill's own book; the link is not an affiliate link.
              </p>
              ${senderAddressHtml()}
              ${rebrandNoticeHtml()}
              <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color: #9ca3af; text-decoration: underline;">Unsubscribe</a>
              </p>
              <p style="margin: 12px 0 0 0; color: #d1d5db; font-size: 11px;">${e.label}</p>
            </td>
          </tr>
        </table>
      </td>
    </tr>
  </table>
</body>
</html>`;
}

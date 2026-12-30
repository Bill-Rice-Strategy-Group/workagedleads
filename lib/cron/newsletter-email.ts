import type { NewsletterContent } from "./newsletter-ai";
import { SITE_HOST } from "@/lib/site-url";
import { rebrandNoticeHtml } from "@/lib/rebrand-notice";
import { senderAddressHtml } from "@/lib/sender";
import { STORE_VERTICALS, storeUrl, catalogueUrl } from "@/lib/newsletter/store-links";
import { bookForIssue } from "@/lib/newsletter/book-rotation";
import { coverHref } from "@/lib/newsletter/book-cover-block";
import { bookForStory, storyCardHtml, type StoryIssue } from "@/lib/newsletter/story-issue";

/** Blog links per issue. Ten buried the closing note and split the clicks. */
const DIGEST_LIMIT = 3;

/**
 * Tag a link back to our own site so the newsletter's traffic is attributable.
 *
 * The store links have carried UTMs all along; the site links did not. Fifteen
 * of the issue's twenty-seven links pointed home untagged, so every blog read
 * the newsletter drove landed in GA4 as direct or organic and the weekly
 * report's `sessionMedium=email` filter could never see it. The newsletter was
 * doing work it got no credit for, which is indistinguishable from doing none.
 *
 * `utm_content` carries issue AND placement, the same convention the store
 * links use (`lib/newsletter/store-links.ts`), so a footer click is separable
 * from a featured-article click rather than both collapsing into one row.
 */
function siteLink(
  siteUrl: string,
  path: string,
  weekLabel: string,
  placement: string,
): string {
  const params = new URLSearchParams({
    utm_source: "newsletter",
    utm_medium: "email",
    utm_campaign: "weekly-newsletter",
    utm_content: `${weekLabel}-${placement}`,
  });
  // A book can live on another of our sites, and the query must precede any #.
  const [base, fragment] = (/^https:/.test(path) ? path : `${siteUrl}${path}`).split("#");
  return `${base}?${params.toString()}${fragment ? `#${fragment}` : ""}`;
}

export function buildNewsletterHtml(
  content: NewsletterContent,
  siteUrl: string,
  weekLabel: string,
  /** Set on a story issue: its copy replaces the AI intro. */
  story: StoryIssue | null = null
): string {
  // Two CTAs, both near the top, none at the bottom (Bill, 2026-12-28).
  // The box after the intro has always far outsold the vertical strip and the
  // closing block below the article. So leads go straight after the opening
  // paragraph, the vertical links move into that box, and one rotating book
  // follows the rest of the intro.
  const verticalLinksHtml = STORE_VERTICALS.map(
    (v) =>
      `<a href="${storeUrl(weekLabel, `vertical-${v.key}`, v.segment)}" style="color: #047857; font-weight: 600; text-decoration: underline; white-space: nowrap;">${v.label}</a>`,
  ).join(" &nbsp;&middot;&nbsp; ");

  const book = story ? bookForStory(story) : bookForIssue(weekLabel);
  const bookHref = siteLink(siteUrl, book.path, weekLabel, `book-${book.key}`);

  const storyHtml = story
    ? storyCardHtml(
        story,
        siteLink(siteUrl, `https://billricestrategy.com/stories/${story.slug}`, weekLabel, `wal-story-${story.slug}`),
      )
    : "";

  const [opening, ...restOfIntro] = (story ? story.opening : content.personalIntro)
    .split(/\n\s*\n/)
    .map((p) => p.trim())
    .filter(Boolean)
    .map((p) => `<p style="margin: 0 0 16px 0; line-height: 1.7;">${p}</p>`);

  const tipsHtml = content.quickTips
    .map(
      (tip, i) => `
        <tr>
          <td style="padding: 16px 20px; ${i < content.quickTips.length - 1 ? "border-bottom: 1px solid #e5e7eb;" : ""}">
            <p style="margin: 0 0 6px 0; font-weight: 700; color: #1e40af; font-size: 15px;">${tip.title}</p>
            <p style="margin: 0; color: #374151; line-height: 1.6; font-size: 15px;">${tip.body}</p>
          </td>
        </tr>`
    )
    .join("");

  // Every digest row used to share the placement "digest", so the gate flagged
  // duplicate utm_content on every multi-post issue. That warning was correct —
  // GA4 really does merge them, and we could not tell which post was read — but
  // because it fired every single week, `errors` was never empty, the heartbeat
  // was permanently `partial`, and a genuinely fatal error had nowhere louder to
  // go. Numbering the rows fixes the attribution AND restores the signal.
  const digest = content.weeklyDigest
    .filter((post) => post.slug !== content.featuredArticle.slug)
    .slice(0, DIGEST_LIMIT);
  const digestHtml = digest
    .map(
      (post, i) => `
        <tr>
          <td style="padding: 12px 0; border-bottom: 1px solid #f3f4f6;">
            <a href="${siteLink(siteUrl, `/blog/${post.slug}`, weekLabel, `digest-${i + 1}`)}" style="color: #1e40af; font-weight: 600; text-decoration: none; font-size: 15px;">${post.title}</a>
            <p style="margin: 4px 0 0 0; color: #6b7280; font-size: 14px; line-height: 1.5;">${post.oneLiner}</p>
          </td>
        </tr>`
    )
    .join("");

  return `<!DOCTYPE html>
<html lang="en" xmlns="http://www.w3.org/1999/xhtml" xmlns:v="urn:schemas-microsoft-com:vml" xmlns:o="urn:schemas-microsoft-com:office:office">
<head>
  <meta charset="utf-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <meta http-equiv="X-UA-Compatible" content="IE=edge">
  <meta name="color-scheme" content="light">
  <meta name="supported-color-schemes" content="light">
  <title>${content.subject}</title>
  <!--[if mso]>
  <noscript>
    <xml>
      <o:OfficeDocumentSettings>
        <o:PixelsPerInch>96</o:PixelsPerInch>
      </o:OfficeDocumentSettings>
    </xml>
  </noscript>
  <![endif]-->
  <style>
    @media only screen and (max-width: 620px) {
      .container { width: 100% !important; padding: 12px !important; }
      .content { padding: 20px 8px 8px !important; }
      .header { padding: 24px 20px !important; }
      .featured-img { height: 180px !important; }
      .cta { padding-left: 8px !important; padding-right: 8px !important; }
    }
  </style>
</head>
<body style="margin: 0; padding: 0; background-color: #f3f4f6; font-family: -apple-system, BlinkMacSystemFont, 'Segoe UI', Roboto, 'Helvetica Neue', Arial, sans-serif; -webkit-font-smoothing: antialiased; -moz-osx-font-smoothing: grayscale;">

  <!-- Preheader text (hidden) -->
  <div style="display: none; max-height: 0; overflow: hidden; mso-hide: all;">
    ${content.previewText}
    ${"&zwnj;&nbsp;".repeat(20)}
  </div>

  <!-- Outer wrapper -->
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f3f4f6;">
    <tr>
      <td align="center" style="padding: 24px 16px;">

        <!-- Main container -->
        <table role="presentation" class="container" width="600" cellpadding="0" cellspacing="0" style="background-color: #ffffff; border-radius: 12px; overflow: hidden; box-shadow: 0 1px 3px rgba(0,0,0,0.1);">

          <!-- Header -->
          <tr>
            <td class="header" style="background: linear-gradient(135deg, #1e3a5f 0%, #2563eb 100%); padding: 32px; text-align: center;">
              <h1 style="margin: 0; color: #ffffff; font-size: 26px; font-weight: 800; letter-spacing: -0.5px;">Work Aged Leads</h1>
              <p style="margin: 6px 0 0 0; color: rgba(255,255,255,0.85); font-size: 14px; font-weight: 400;">Weekly strategies for sales professionals — by Bill Rice</p>
            </td>
          </tr>

          <!-- Opening paragraph -->
          <tr>
            <td class="content" style="padding: 32px 32px 8px;">
              ${opening ?? ""}
            </td>
          </tr>

          <!-- CTA 1 of 2: leads -->
          <tr>
            <td class="cta" style="padding: 0 32px 24px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #a7f3d0; background-color: #ecfdf5; border-radius: 8px;">
                <tr>
                  <td style="padding: 18px 20px;">
                    <p style="margin: 0 0 12px 0; color: #065f46; font-size: 15px; line-height: 1.5;"><strong style="color: #064e3b;">Need leads this week?</strong> Browse current aged inventory and pricing.</p>
                    <a href="${catalogueUrl(weekLabel, "hero")}" style="display: inline-block; background-color: #059669; color: #ffffff; padding: 11px 22px; border-radius: 6px; text-decoration: none; font-weight: 700; font-size: 15px; white-space: nowrap;">Shop Leads &rarr;</a>
                    <p style="margin: 14px 0 0 0; color: #065f46; font-size: 14px; line-height: 2;">Or go straight to: ${verticalLinksHtml}</p>
                    <p style="margin: 8px 0 0 0; color: #4b7a69; font-size: 12px; line-height: 1.5;">Affiliate links. We may earn a commission at no cost to you.</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>
          ${
            restOfIntro.length > 0
              ? `
          <!-- Rest of the intro -->
          <tr>
            <td class="cta" style="padding: 0 32px 8px;">
              ${restOfIntro.join("")}
            </td>
          </tr>`
              : ""
          }
${storyHtml}

          <!-- CTA 2 of 2: this issue's book -->
          <tr>
            <td class="cta" style="padding: 0 32px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border: 1px solid #e5e7eb; background-color: #f9fafb; border-radius: 8px;">
                <tr>
                  <td valign="top" width="96" style="padding: 18px 0 18px 18px; width: 96px;"><a href="${coverHref(bookHref)}"><img src="${book.coverUrl}" width="96" height="153" alt="${book.coverAlt}" style="display: block; width: 96px; height: 153px; border: 0; border-radius: 4px;"></a></td>
                  <td valign="middle" style="padding: 18px;">
                    <p style="margin: 0 0 6px 0; color: #111827; font-size: 17px; font-weight: 700; line-height: 1.35;">${book.hook}</p>
                    <p style="margin: 0 0 14px 0; color: #374151; font-size: 15px; line-height: 1.55;">${book.blurb}</p>
                    <a href="${bookHref}" style="display: inline-block; background-color: #1e40af; color: #ffffff; padding: 10px 16px; border-radius: 6px; text-decoration: none; font-weight: 700; font-size: 14px; white-space: nowrap;">Get it on Amazon &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Featured Article -->
          <tr>
            <td class="cta" style="padding: 0 32px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #eff6ff; border-radius: 10px; overflow: hidden; border: 1px solid #bfdbfe;">
                <tr>
                  <td style="background-color: #1e40af; padding: 14px 20px;">
                    <p style="margin: 0; color: #ffffff; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px;">Featured This Week</p>
                  </td>
                </tr>
                <tr>
                  <td style="padding: 20px;">
                    <h2 style="margin: 0 0 10px 0; font-size: 20px; color: #111827; line-height: 1.3;">
                      <a href="${siteLink(siteUrl, `/blog/${content.featuredArticle.slug}`, weekLabel, "featured-title")}" style="color: #111827; text-decoration: none;">${content.featuredArticle.title}</a>
                    </h2>
                    <p style="margin: 0 0 16px 0; color: #374151; font-size: 15px; line-height: 1.6;">${content.featuredArticle.spotlight}</p>
                    <a href="${siteLink(siteUrl, `/blog/${content.featuredArticle.slug}`, weekLabel, "featured-button")}" style="display: inline-block; background-color: #1e40af; color: #ffffff; padding: 10px 24px; border-radius: 6px; text-decoration: none; font-weight: 600; font-size: 14px;">Read the Full Article &rarr;</a>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- Quick Tips -->
          <tr>
            <td class="cta" style="padding: 0 32px 32px;">
              <h2 style="margin: 0 0 4px 0; font-size: 18px; color: #111827;">Quick Tips From the Trenches</h2>
              <p style="margin: 0 0 16px 0; color: #6b7280; font-size: 13px;">Exclusive insights — only in the newsletter</p>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background-color: #f9fafb; border-radius: 10px; border: 1px solid #e5e7eb;">
                ${tipsHtml}
              </table>
            </td>
          </tr>

          <!-- Industry Insight -->
          <tr>
            <td class="cta" style="padding: 0 32px 32px;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border-left: 4px solid #f59e0b; padding-left: 0;">
                <tr>
                  <td style="padding: 16px 20px; background-color: #fffbeb; border-radius: 0 8px 8px 0;">
                    <p style="margin: 0 0 4px 0; font-size: 11px; font-weight: 700; text-transform: uppercase; letter-spacing: 1.5px; color: #92400e;">Industry Insight</p>
                    <p style="margin: 0 0 6px 0; font-weight: 700; color: #111827; font-size: 16px;">${content.industryInsight.headline}</p>
                    <p style="margin: 0; color: #374151; font-size: 15px; line-height: 1.6;">${content.industryInsight.body}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

          <!-- This Week on the Blog -->
          ${
            digest.length > 0
              ? `
          <tr>
            <td class="cta" style="padding: 0 32px 32px;">
              <!-- "From the Blog", not "This Week on the Blog". The digest is
                   the ten most recent Sanity posts, whatever their age — on
                   2026-08-31 the newest was 2026-08-01 and the oldest listed
                   was 2026-07-11, so a "this week" header was simply false and
                   would have been false in every issue during any publishing
                   gap. The header must stay true without anyone remembering to
                   check the publish dates. -->
              <h2 style="margin: 0 0 12px 0; font-size: 18px; color: #111827;">From the Blog</h2>
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                ${digestHtml}
              </table>
            </td>
          </tr>`
              : ""
          }

          <!-- Closing -->
          <tr>
            <td class="cta" style="padding: 0 32px 24px;">
              <p style="margin: 0 0 6px 0; color: #374151; font-size: 15px; line-height: 1.6;">${content.closingNote}</p>
              <p style="margin: 0; color: #111827; font-weight: 600; font-size: 15px;">— Bill Rice</p>
            </td>
          </tr>

          <!-- Footer -->
          <tr>
            <td style="background-color: #f9fafb; padding: 24px 32px; border-top: 1px solid #e5e7eb;">
              <table role="presentation" width="100%" cellpadding="0" cellspacing="0">
                <tr>
                  <td style="text-align: center;">
                    <p style="margin: 0 0 8px 0; color: #6b7280; font-size: 13px;">
                      <a href="${siteLink(siteUrl, "", weekLabel, "footer-home")}" style="color: #1e40af; text-decoration: none; font-weight: 600;">Work Aged Leads</a> &nbsp;|&nbsp;
                      <a href="${siteLink(siteUrl, "/blog", weekLabel, "footer-blog")}" style="color: #6b7280; text-decoration: none;">Blog</a> &nbsp;|&nbsp;
                      <a href="${siteLink(siteUrl, "/playbook", weekLabel, "footer-playbook")}" style="color: #6b7280; text-decoration: none;">Playbook</a> &nbsp;|&nbsp;
                      <a href="${siteLink(siteUrl, "/glossary", weekLabel, "footer-glossary")}" style="color: #6b7280; text-decoration: none;">Glossary</a> &nbsp;|&nbsp;
                      <a href="${siteLink(siteUrl, "/calculators", weekLabel, "footer-calculators")}" style="color: #6b7280; text-decoration: none;">Calculators</a>
                    </p>
                    <p style="margin: 0 0 8px 0; color: #9ca3af; font-size: 12px;">
                      You're receiving this because you signed up at ${SITE_HOST}.
                    </p>
                    ${senderAddressHtml()}
                    ${rebrandNoticeHtml()}
                    <p style="margin: 0; color: #9ca3af; font-size: 12px;">
                      <a href="{{{RESEND_UNSUBSCRIBE_URL}}}" style="color: #9ca3af; text-decoration: underline;">Unsubscribe</a>
                    </p>
                    <p style="margin: 12px 0 0 0; color: #d1d5db; font-size: 11px;">Week of ${weekLabel}</p>
                  </td>
                </tr>
              </table>
            </td>
          </tr>

        </table>
        <!-- /Main container -->

      </td>
    </tr>
  </table>

</body>
</html>`;
}

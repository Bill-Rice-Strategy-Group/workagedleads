/**
 * Book pitch block for list emails: the cover thumbnail beside the pitch line
 * and the link, both pointing at the same place (Bill, 2026-12-09: "when we
 * pitch a book we should show the cover thumbnail to give it a sense of
 * realness and quality").
 *
 * The cover is served from Sanity's image CDN, not workagedleads.com, because
 * Vercel's bot checkpoint challenges some automated fetchers and an email
 * client's image proxy must never get a challenge page instead of the cover.
 *
 * Table layout with inline styles only, so it renders in Outlook as well as
 * Gmail and Apple Mail. The image has explicit width and height, an alt text
 * and display:block, so a blocked image still leaves a clean, labelled box.
 */
export interface BookCoverBlock {
  coverUrl: string;
  alt: string;
  href: string;
  /** Pitch text before the link; may contain <em>. */
  text: string;
  linkText: string;
}

/** Thumbnail size in the email: 2:3.2 like the 600x959 source. */
const W = 96;
const H = 153;

/**
 * The cover's own link: same destination, `-cover` on utm_content, so the
 * issue gate's duplicate-UTM check passes and GA4 can tell a cover click from
 * a text click.
 */
export function coverHref(href: string): string {
  return href.replace(/(utm_content=[^&#]+)/, "$1-cover");
}

export function bookCoverBlockHtml(b: BookCoverBlock, fontSize = 16): string {
  return `<table role="presentation" cellpadding="0" cellspacing="0" style="margin: 8px 0 20px 0;"><tr>
                <td valign="top" style="padding: 0 18px 0 0; width: ${W}px;"><a href="${coverHref(b.href)}"><img src="${b.coverUrl}" width="${W}" height="${H}" alt="${b.alt}" style="display: block; width: ${W}px; height: ${H}px; border: 0; border-radius: 4px;"></a></td>
                <td valign="middle" style="color: #374151; font-size: ${fontSize}px; line-height: 1.6;">${b.text} <a href="${b.href}" style="color: #2563eb; font-weight: 600; text-decoration: underline;">${b.linkText}</a></td>
              </tr></table>`;
}

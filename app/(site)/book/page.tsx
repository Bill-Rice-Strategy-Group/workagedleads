import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Breadcrumbs } from "@/components/breadcrumbs";
import { JsonLd, breadcrumbJsonLd } from "@/components/json-ld";
import { TrackedOutboundLink } from "@/components/tracked-outbound-link";
import { GuideAnchorForward } from "@/components/book/guide-anchor-forward";
import { BOOK_SECTIONS } from "@/data/book-guide";
import { BOOK, NOBODY_ANSWERS, NOBODY_READS, nobodyAnswersBuyUrl, nobodyReadsBuyUrl } from "@/lib/book";
import { SITE_URL } from "@/lib/site-url";

/*
 * /book — the hub for Bill's books (Bill, 2026-11-28).
 *
 * TWO THINGS DEPEND ON THIS URL, SO IT MUST ALWAYS RESOLVE:
 * 1. Nobody Answers prints workagedleads.com/book, and a QR code to it, as the
 *    home of its back-office guide. Readers holding the book land here.
 * 2. The Nobody Answers launch email (2026-12-17) and the Sales Team of One
 *    launch email (moved to 2027-01-14) both link /book
 *    with campaign UTMs.
 *
 * Each book has its own page under it. Never delete or repurpose /book; if
 * the books' pages move, keep this hub pointing at them.
 */

const url = `${SITE_URL}/book`;

export const metadata: Metadata = {
  title: "Books by Bill Rice: Nobody Answers, Sales Team of One and Nobody Reads",
  description:
    "Bill Rice's books. Reading Nobody Answers? The free back-office guide it points to is here. Plus Sales Team of One, on staying irreplaceable when AI comes for the sales team, and Nobody Reads, for fintech founders.",
  alternates: { canonical: url },
};

export default function BooksHubPage() {
  return (
    <div className="mx-auto max-w-4xl px-4 py-12 sm:px-6 sm:py-16">
      <GuideAnchorForward ids={BOOK_SECTIONS.map((s) => s.id)} />
      <JsonLd
        data={breadcrumbJsonLd([
          { name: "Home", url: SITE_URL },
          { name: "Books", url },
        ])}
      />
      <Breadcrumbs items={[{ label: "Books" }]} />

      <h1 className="mb-3 text-4xl font-bold tracking-tight text-zinc-900 dark:text-white">
        Books by Bill Rice
      </h1>
      <p className="mb-10 text-lg leading-relaxed text-zinc-700 dark:text-zinc-300">
        Three stories from the Team of One series, about doing the human part of the work well
        while the machines do the rest.
      </p>

      <div className="grid gap-6 md:grid-cols-2">
        <section className="flex flex-col rounded-2xl border-2 border-blue-600 p-6 dark:border-blue-500">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            New · For agents who work aged leads
          </p>
          <div className="flex gap-4">
            <Image
              src={NOBODY_ANSWERS.coverPath}
              alt={NOBODY_ANSWERS.coverAlt}
              width={96}
              height={153}
              className="h-auto w-24 shrink-0 rounded shadow"
            />
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                <em>{NOBODY_ANSWERS.title}</em>
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{NOBODY_ANSWERS.subtitle}</p>
            </div>
          </div>
          {/* Story copy is the approved back cover (aged-lead-book repo,
              cover/back-cover.md, 2026-11-28). */}
          <p className="mt-4 flex-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
            Hank Mercer has sold life insurance since 1990, and the phone stopped working. His
            daughter Jess builds him a back office with an AI assistant, and he keeps the part no
            machine can do. Every chapter ends with <em>Do This Monday</em>.
          </p>
          {/* Buy first (Bill, 2026-12-09): Amazon is the primary button and the
              free guide is a secondary link. Readers holding the book still see
              the guide link right here, since the printed URL lands on this page. */}
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <TrackedOutboundLink
              href={nobodyAnswersBuyUrl()}
              ctaId="nobody-answers-amazon-hub"
              ctaLocation="book-hub"
              className="rounded-lg bg-red-700 px-5 py-3 font-semibold text-white hover:bg-red-800"
            >
              Get it on Amazon
            </TrackedOutboundLink>
            {NOBODY_ANSWERS.paperbackUrl && (
              <TrackedOutboundLink
                href={NOBODY_ANSWERS.amazonUrl}
                ctaId="nobody-answers-kindle-hub"
                ctaLocation="book-hub"
                className="text-sm font-semibold text-blue-700 underline dark:text-blue-400"
              >
                Kindle edition
              </TrackedOutboundLink>
            )}
          </div>
          <p className="mt-4 text-sm text-zinc-600 dark:text-zinc-400">
            Already have it?{" "}
            <Link href="/book/nobody-answers" className="font-semibold text-blue-700 underline dark:text-blue-400">
              Open the free back-office guide
            </Link>{" "}
            from the appendix: house rules, the <em>Today</em> page, call briefs and a free list
            template.
          </p>
        </section>

        <section className="flex flex-col rounded-2xl border border-zinc-200 p-6 dark:border-zinc-800">
          <div className="flex gap-4">
            <Image
              src={BOOK.coverPath}
              alt={BOOK.coverAlt}
              width={96}
              height={153}
              className="h-auto w-24 shrink-0 rounded shadow"
            />
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                <em>{BOOK.title}</em>
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{BOOK.subtitle}</p>
            </div>
          </div>
          <p className="mt-4 flex-1 leading-relaxed text-zinc-700 dark:text-zinc-300">
            {BOOK.tagline}
          </p>
          <div className="mt-6 flex flex-wrap items-center gap-4">
            <TrackedOutboundLink
              href={BOOK.paperbackUrl}
              ctaId="book-amazon-hub"
              ctaLocation="book-hub"
              className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
            >
              Get it on Amazon
            </TrackedOutboundLink>
            <Link
              href="/book/sales-team-of-one"
              className="text-sm font-semibold text-blue-700 underline dark:text-blue-400"
            >
              About the book
            </Link>
          </div>
        </section>

        <section className="flex flex-col rounded-2xl border border-zinc-200 p-6 md:col-span-2 dark:border-zinc-800">
          <p className="mb-2 text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
            New · {NOBODY_READS.kicker}
          </p>
          <div className="flex gap-4">
            <Image
              src={NOBODY_READS.coverPath}
              alt={NOBODY_READS.coverAlt}
              width={96}
              height={154}
              className="h-auto w-24 shrink-0 self-start rounded shadow"
            />
            <div>
              <h2 className="text-2xl font-bold text-zinc-900 dark:text-white">
                <em>{NOBODY_READS.title}</em>
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{NOBODY_READS.subtitle}</p>
              <p className="mt-4 leading-relaxed text-zinc-700 dark:text-zinc-300">
                Claire Vandermeer runs a sixteen-person fintech company with a blog full of posts and
                no customers from any of them. She has ninety days to win the credit union that could
                make her company.
              </p>
              <div className="mt-6 flex flex-wrap items-center gap-4">
                <TrackedOutboundLink
                  href={nobodyReadsBuyUrl()}
                  ctaId="nobody-reads-amazon-hub"
                  ctaLocation="book-hub"
                  className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
                >
                  Get it on Amazon
                </TrackedOutboundLink>
                {NOBODY_READS.paperbackUrl && (
                  <TrackedOutboundLink
                    href={NOBODY_READS.amazonUrl}
                    ctaId="nobody-reads-kindle-hub"
                    ctaLocation="book-hub"
                    className="text-sm font-semibold text-blue-700 underline dark:text-blue-400"
                  >
                    Kindle edition
                  </TrackedOutboundLink>
                )}
                <TrackedOutboundLink
                  href={NOBODY_READS.aboutUrl}
                  ctaId="nobody-reads-about-hub"
                  ctaLocation="book-hub"
                  className="text-sm font-semibold text-blue-700 underline dark:text-blue-400"
                >
                  About the book
                </TrackedOutboundLink>
              </div>
            </div>
          </div>
        </section>
      </div>
    </div>
  );
}

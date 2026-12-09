import Image from "next/image";
import Link from "next/link";
import { TrackedOutboundLink } from "@/components/tracked-outbound-link";
import { BOOK, NOBODY_ANSWERS, nobodyAnswersBuyUrl } from "@/lib/book";

/**
 * Both of Bill's books, high on the homepage (Bill, 2026-12-09: "get the two
 * books higher on the home page"). Sits right after the hero and the "what are
 * aged leads" definition, which stays first for the "aged leads" query.
 *
 * Buying comes first: each card's main button goes to Amazon, the paperback
 * where Amazon lists one (Bill: this audience reads paper, not Kindle).
 * Nobody Answers leads because it is the book for this site's readers.
 */
export function BooksBand() {
  return (
    <section className="border-b border-zinc-200 bg-zinc-50 py-14 dark:border-zinc-800 dark:bg-zinc-900">
      <div className="mx-auto max-w-6xl px-4 sm:px-6 lg:px-8">
        <p className="mb-6 text-center text-xs font-semibold uppercase tracking-wider text-zinc-500 dark:text-zinc-400">
          Books by Bill Rice
        </p>
        <div className="grid gap-6 md:grid-cols-2">
          <div className="flex gap-5 rounded-2xl border-2 border-red-700 bg-white p-6 dark:bg-zinc-950">
            <Image
              src={NOBODY_ANSWERS.coverPath}
              alt={NOBODY_ANSWERS.coverAlt}
              width={112}
              height={179}
              className="h-auto w-24 shrink-0 self-start rounded shadow-lg sm:w-28"
            />
            <div className="flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-red-700 dark:text-red-400">
                New · {NOBODY_ANSWERS.kicker}
              </p>
              <h2 className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">
                <em>{NOBODY_ANSWERS.title}</em>
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{NOBODY_ANSWERS.subtitle}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
                <TrackedOutboundLink
                  href={nobodyAnswersBuyUrl()}
                  ctaId="nobody-answers-amazon-homepage-band"
                  ctaLocation="homepage-books"
                  className="rounded-lg bg-red-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-red-800"
                >
                  {NOBODY_ANSWERS.paperbackUrl ? "Get the paperback on Amazon" : "Get it on Amazon"}
                </TrackedOutboundLink>
                <Link href="/book/nobody-answers" className="text-sm font-semibold text-blue-700 underline dark:text-blue-400">
                  Free bonus guide
                </Link>
              </div>
            </div>
          </div>

          <div className="flex gap-5 rounded-2xl border border-zinc-200 bg-white p-6 dark:border-zinc-800 dark:bg-zinc-950">
            <Image
              src={BOOK.coverPath}
              alt={BOOK.coverAlt}
              width={112}
              height={179}
              className="h-auto w-24 shrink-0 self-start rounded shadow-lg sm:w-28"
            />
            <div className="flex flex-col">
              <p className="text-xs font-semibold uppercase tracking-wider text-blue-700 dark:text-blue-400">
                For anyone selling on their own
              </p>
              <h2 className="mt-1 text-2xl font-bold text-zinc-900 dark:text-white">
                <em>{BOOK.title}</em>
              </h2>
              <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{BOOK.subtitle}</p>
              <div className="mt-auto flex flex-wrap items-center gap-x-4 gap-y-2 pt-4">
                <TrackedOutboundLink
                  href={BOOK.paperbackUrl}
                  ctaId="sales-team-of-one-amazon-homepage-band"
                  ctaLocation="homepage-books"
                  className="rounded-lg bg-blue-700 px-4 py-2.5 text-sm font-semibold text-white hover:bg-blue-800"
                >
                  Get the paperback on Amazon
                </TrackedOutboundLink>
                <Link href="/book/sales-team-of-one" className="text-sm font-semibold text-blue-700 underline dark:text-blue-400">
                  About the book
                </Link>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

import Image from "next/image";
import Link from "next/link";
import { TrackedOutboundLink } from "@/components/tracked-outbound-link";
import { NOBODY_ANSWERS as NA, nobodyAnswersBuyUrl } from "@/lib/book";

/**
 * Launch callout for Nobody Answers (2026-12-10).
 *
 * Supporting role, never the main CTA: it sits below the page's own content
 * and store doors, as decided for the books on 2026-11-27. The Amazon link is
 * not an affiliate link (Bill is the author), so it is tracked as a plain
 * outbound click. "post" is the end-of-article box; "home" is a homepage band.
 */
export function NobodyAnswersCallout({
  variant,
  placement,
}: {
  variant: "post" | "home";
  /** ctaLocation for the outbound tracker, e.g. "blog-post-end". */
  placement: string;
}) {
  const isHome = variant === "home";
  const body = (
    <div className="flex flex-col items-start gap-6 sm:flex-row sm:items-center">
      <Image
        src={NA.coverPath}
        alt={NA.coverAlt}
        width={isHome ? 140 : 96}
        height={isHome ? 224 : 153}
        className={`h-auto shrink-0 rounded shadow-lg ${isHome ? "w-32 sm:w-36" : "w-20 sm:w-24"}`}
      />
      <div>
        <p className="text-xs font-semibold uppercase tracking-wider text-red-700 dark:text-red-400">
          New book · {NA.kicker}
        </p>
        <h2 className={`mt-1 font-bold text-zinc-900 dark:text-white ${isHome ? "text-3xl" : "text-xl"}`}>
          <em>{NA.title}</em>
        </h2>
        <p className="mt-1 text-zinc-700 dark:text-zinc-300">{NA.subtitle}</p>
        <div className="mt-4 flex flex-wrap items-center gap-4">
          <TrackedOutboundLink
            href={nobodyAnswersBuyUrl()}
            ctaId={`nobody-answers-amazon-${placement}`}
            ctaLocation={placement}
            className="rounded-lg bg-red-700 px-5 py-2.5 font-semibold text-white hover:bg-red-800"
          >
            Get it on Amazon
          </TrackedOutboundLink>
          {NA.paperbackUrl && (
            <TrackedOutboundLink
              href={NA.amazonUrl}
              ctaId={`nobody-answers-kindle-${placement}`}
              ctaLocation={placement}
              className="text-sm font-semibold text-blue-700 underline dark:text-blue-400"
            >
              Kindle edition
            </TrackedOutboundLink>
          )}
          <Link href="/book/nobody-answers" className="text-sm font-semibold text-blue-700 underline dark:text-blue-400">
            Free bonus: the back-office guide
          </Link>
        </div>
      </div>
    </div>
  );

  if (isHome) {
    return (
      <section className="border-y border-zinc-200 bg-zinc-50 py-14 dark:border-zinc-800 dark:bg-zinc-900">
        <div className="mx-auto max-w-4xl px-4 sm:px-6 lg:px-8">{body}</div>
      </section>
    );
  }
  return (
    <aside className="my-10 rounded-2xl border border-zinc-200 bg-zinc-50 p-6 dark:border-zinc-800 dark:bg-zinc-900">
      {body}
    </aside>
  );
}

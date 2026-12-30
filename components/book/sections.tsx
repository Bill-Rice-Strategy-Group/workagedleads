import Link from "next/link";
import type { ReactNode } from "react";
import { CopyBlock } from "@/components/book/copy-block";
import {
  ASSISTANT_INSTRUCTION_LOCATIONS,
  ASSISTANT_PLANS,
  CALENDAR_CONNECTIONS,
  PERSONAL_PLAN_TRAINING_SETTINGS,
  LONG_LIST_TOPICS,
  NEVER_LIST,
  NEVER_LIST_STATUS_TABLE_REVIEWED,
  SPREADSHEET_TEMPLATE,
} from "@/data/book-guide";

/*
 * Content for each `ready` section of /book/nobody-answers, keyed by section id.
 *
 * Write everything here in new words. The Kindle edition is in KDP Select, which
 * bars any digital copy of the book's text outside Amazon, this site included
 * (https://kdp.amazon.com/en_US/select). Same jobs and same names as the book, so
 * a reader can match a section to its step, but never paste its sentences, its
 * scenes or its sample messages. The one exception is the short never list.
 */

const P = ({ children }: { children: ReactNode }) => (
  <p className="mb-4 leading-relaxed text-zinc-700 dark:text-zinc-300">{children}</p>
);
const H3 = ({ children }: { children: ReactNode }) => (
  <h3 className="mb-2 mt-8 text-lg font-semibold text-zinc-900 dark:text-white">{children}</h3>
);
const A = ({ href, children }: { href: string; children: ReactNode }) => (
  <Link href={href} className="font-medium text-blue-700 underline hover:text-blue-800 dark:text-blue-400">
    {children}
  </Link>
);
const Check = ({ children }: { children: ReactNode }) => (
  <div className="my-5 rounded-xl border-l-4 border-amber-500 bg-amber-50 p-4 dark:bg-amber-950/30">
    <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-amber-800 dark:text-amber-400">
      What you check
    </p>
    <div className="leading-relaxed text-zinc-800 dark:text-zinc-200">{children}</div>
  </div>
);
const NoTech = ({ children }: { children: ReactNode }) => (
  <P>
    <strong>No-tech:</strong> {children}
  </P>
);

const HOUSE_RULES = `You work for [your name], a licensed life insurance agent based in [your town]. My clients are families looking at final expense and life coverage. Most of the names I give you filled out a form a while ago and never got a proper answer.

Style: write like a neighbor, not an ad. Keep it brief and friendly, use first names, and skip the hype and the exclamation points.

Your job is drafts. Mine is reading them and pressing send, so nothing goes out from you directly. If I haven't talked to someone yet, the draft shouldn't sound as though I have. Only include a commitment if I made it.

Texting is off the table for anyone whose row doesn't show a yes. So are automated calls, computer voices and bulk messages.

Unsure of a name, a date or a detail? Ask me. Don't fill the gap.

Once I've fixed something, keep doing it the fixed way.`;

const STEP1_COLUMNS: [string, string][] = [
  ["Name", "Full name, spelled the way they wrote it"],
  ["Email", ""],
  ["Phone", ""],
  ["Town", "Add the drive time. A long one is a reason to suggest video"],
  ["Date they asked", "When they filled out the form, not when you bought the lead"],
  ["What they asked about", "Copy their own wording when you have it"],
  ["Batch and cost", "The order it arrived in and the price for each name"],
  ["Status", "Pick one from the drop-down: never called, tried, talked, wrote a policy, long list, do not contact"],
  ["Last contact", "When, and whether it was a call, an email or a visit"],
  ["Next step", "The thing you owe them, with a date"],
  ["Text permission", "Empty until they agree. Then: when, how, and where you kept the proof"],
  ["Notes", "A line or two. Longer notes belong in the after-call note"],
];

function NeverList() {
  return (
    <>
      <P>
        Start here. Print this list and keep it by the phone, because every other section on this
        page assumes you&apos;re following it. The wording is the book&apos;s.
      </P>
      <blockquote className="my-6 rounded-xl border-2 border-zinc-900 p-6 dark:border-zinc-200">
        <p className="mb-3 font-bold text-zinc-900 dark:text-white">{NEVER_LIST.lead}</p>
        <ol className="list-decimal space-y-2 pl-6 text-zinc-800 dark:text-zinc-200">
          {NEVER_LIST.lines.map((l) => (
            <li key={l.bold}>
              <strong>{l.bold}</strong>
              {l.rest}
            </li>
          ))}
        </ol>
        <p className="mt-3 italic text-zinc-800 dark:text-zinc-200">{NEVER_LIST.sixth}</p>
      </blockquote>
      <P>Two more, from the email rules in Chapter 4:</P>
      <ul className="mb-4 list-disc space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
        <li>
          <strong>{NEVER_LIST.fromChapter4[0]}</strong> and write it down.
        </li>
        <li>
          <strong>{NEVER_LIST.fromChapter4[1]}</strong>
        </li>
      </ul>
      {!NEVER_LIST_STATUS_TABLE_REVIEWED && (
        <div className="rounded-xl border border-zinc-200 bg-zinc-50 p-4 text-sm text-zinc-700 dark:border-zinc-800 dark:bg-zinc-900 dark:text-zinc-300">
          <strong>Coming:</strong> the current legal status of each line, with dates. It goes up
          once our lawyers have reviewed it. Until then, talk to a lawyer who knows calling and
          texting law before you start a campaign. State rules differ, and they keep moving.
        </div>
      )}
    </>
  );
}

function BuildTheList() {
  return (
    <>
      <P>
        Every lead you&apos;ve bought goes in one spreadsheet, one person per row. Start from the
        template: it has the twelve columns from the book, the six status values as a drop-down, a{" "}
        <em>Today</em> tab and a monthly numbers tab.
      </P>
      <div className="my-6 flex flex-wrap gap-3 print:hidden">
        <a
          href={SPREADSHEET_TEMPLATE.href}
          download
          className="rounded-lg bg-blue-700 px-5 py-3 font-semibold text-white hover:bg-blue-800"
        >
          Download the template (.xlsx)
        </a>
        <a
          href={SPREADSHEET_TEMPLATE.csvHref}
          download
          className="rounded-lg border border-zinc-300 px-5 py-3 font-semibold text-zinc-800 hover:bg-zinc-50 dark:border-zinc-700 dark:text-zinc-200 dark:hover:bg-zinc-900"
        >
          Just the columns (.csv)
        </a>
      </div>
      <P>
        The .xlsx opens in Excel, and in Google Sheets or Numbers if you upload or open it there.
        Free, no sign-up.
      </P>
      <div className="my-6 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="border-b border-zinc-300 dark:border-zinc-700">
              <th className="py-2 pr-4 font-semibold text-zinc-900 dark:text-white">Column</th>
              <th className="py-2 font-semibold text-zinc-900 dark:text-white">What goes in it</th>
            </tr>
          </thead>
          <tbody>
            {STEP1_COLUMNS.map(([c, d]) => (
              <tr key={c} className="border-b border-zinc-100 align-top dark:border-zinc-800">
                <td className="py-2 pr-4 font-medium text-zinc-900 dark:text-white">{c}</td>
                <td className="py-2 text-zinc-700 dark:text-zinc-300">{d}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <NoTech>
        write each person on an index card, using the column names above as headings.
      </NoTech>
      <H3>With the assistant</H3>
      <CopyBlock
        label="Ask for this"
        text="Merge these lead files into one sheet with these columns: Name, Email, Phone, Town, Date they asked, What they asked about, Batch and cost, Status, Last contact, Next step, Text permission, Notes. Find the duplicates, and flag anyone who appears in more than one batch. Don't delete anything; show me what you'd merge."
      />
      <Check>
        Open the original files and compare twelve or so rows with the merged sheet. If those are
        right, the rest probably are. And never put Social Security numbers, bank account or card numbers, or policy
        numbers in any assistant.
      </Check>
      <H3>Your five numbers</H3>
      <P>
        These are the five from Chapter 2: what a lead costs, how many you reach, how many of those
        buy, what a sale brings in, and what a sale costs you. The template&apos;s <em>Monthly numbers</em>{" "}
        tab works them out for you; its first row is Hank&apos;s numbers from the book, so you can
        see it give the same answers (about $1.05 a name and $143 a policy).
      </P>
      <P>
        Or use the calculators on this site: <A href="/calculators/know-your-cpl">Know your cost
        per lead</A> and the <A href="/calculators/roi-calculator">ROI calculator</A>.
      </P>
    </>
  );
}

function HouseRules() {
  return (
    <>
      <P>
        Write your standing instructions once and the assistant follows them in every
        conversation. The book has one version. Here&apos;s another you can copy. Edit it until it
        sounds like you.
      </P>
      <CopyBlock label="House rules: copy, then fill in the brackets" text={HOUSE_RULES} />
      <P>
        <strong>Turn corrections into rules</strong> (Chapter 6). If the assistant gets the same
        thing wrong twice, add a line to your house rules that would have prevented it, such as{" "}
        <em>&ldquo;Copy names from my list letter for letter.&rdquo;</em> The drafts need less
        fixing each month.
      </P>
      <H3>Where to put them</H3>
      <P>
        These steps come from each company&apos;s own help pages. Menus move, so if yours looks
        different, follow the link to the current help page.
      </P>
      <div className="space-y-4">
        {ASSISTANT_INSTRUCTION_LOCATIONS.map((a) => (
          <div key={a.assistant} className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <p className="font-semibold text-zinc-900 dark:text-white">
              {a.assistant}{" "}
              <span className="font-normal text-zinc-500">· called &ldquo;{a.featureName}&rdquo;</span>
            </p>
            <ol className="mt-2 list-decimal space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
              {a.steps.map((s) => (
                <li key={s}>{s}</li>
              ))}
            </ol>
            {a.perProject && <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{a.perProject}</p>}
            {a.note && <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{a.note}</p>}
            <p className="mt-2 text-xs text-zinc-500">
              Source:{" "}
              <a href={a.sourceUrl} className="underline" rel="noopener" target="_blank">
                {a.assistant} help page
              </a>
              , checked{" "}
              {new Date(a.checkedOn + "T12:00:00Z").toLocaleDateString("en-US", {
                month: "long",
                year: "numeric",
                timeZone: "UTC",
              })}
            </p>
          </div>
        ))}
      </div>
      <P>
        <span className="mt-4 block text-sm text-zinc-600 dark:text-zinc-400">
          Using a different assistant? Look in its settings for &ldquo;instructions,&rdquo;
          &ldquo;personalization&rdquo; or &ldquo;preferences.&rdquo; If it has nowhere to save
          them, keep the house rules in a document and paste them at the start of each
          conversation.
        </span>
      </P>
    </>
  );
}

function TodayPage() {
  return (
    <>
      <P>
        You want a single spot that collects anything waiting on you, whether that&apos;s a draft,
        a callback, a reply or a problem with an application. There are three easy ways to build
        one. Pick the one you&apos;ll really open every morning.
      </P>
      <H3>1. A tab in your spreadsheet</H3>
      <P>
        The template already has one, called <em>Today</em>, with five columns: date, who, what,
        kind (draft to read, promise due, reply to answer, flag), and done. Best if you live in
        your list anyway. Clear it by deleting the rows you&apos;ve finished, or filter out the
        ones marked done.
      </P>
      <H3>2. A folder in your email</H3>
      <P>
        Make one folder (some email programs call it a label) named <em>Today</em>. Anything that
        needs you goes in it; anything you&apos;ve dealt with comes out. Best if your drafts and
        replies already live in your email. Drafts stay in your drafts folder until you&apos;ve
        read them; put a note in <em>Today</em> that they&apos;re waiting.
      </P>
      <H3>3. A page in your notes</H3>
      <P>
        One page named <em>Today</em>, a checklist, one line per item. Best if you carry your phone
        more than you sit at a desk. Start each week with a fresh page.
      </P>
      <H3>With the assistant</H3>
      <P>Tell it to send everything to your Today page. Add this to your house rules:</P>
      <CopyBlock
        label="Add to your house rules"
        text="Whenever you draft something for me, set a reminder, or find a problem, also give me a line for my Today page: the date, the person, what it is, and what I need to do. If you can't add it yourself, list the lines at the end of your answer so I can paste them in."
      />
      <Check>
        That everything that needed you actually landed there. If you find a promise or a draft
        somewhere else, it isn&apos;t handed off yet.
      </Check>
      <NoTech>sort the index cards by date and go through that day&apos;s stack first thing.</NoTech>
    </>
  );
}

function CallBrief() {
  return (
    <>
      <P>
        Two short notes around every call: one you read beforehand, one you make right after
        (Chapter 6).
      </P>
      <H3>The call brief</H3>
      <CopyBlock
        label="Ask for this"
        text={`I'm about to call [name]. Using their row, the form they filled out and my notes, give me one page: name, town and drive time; the request and its date; direct quotes from any replies; your best guess at what they care about most; a suggested opening line; topics to stay away from; and anything I still owe them.`}
      />
      <P>A finished one looks something like this (a made-up client, not one from the book):</P>
      <div className="my-5 rounded-xl border border-zinc-300 bg-white p-5 text-sm leading-relaxed text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
        <p>
          <strong>Ray Example</strong> · 50 minutes away · suggest video · October order
        </p>
        <p className="mt-2">
          <strong>Request:</strong> life coverage, form dated June. Left the amount blank.
        </p>
        <p className="mt-2">
          <strong>His reply last week:</strong>{" "}
          <em>&ldquo;Still interested. I drive nights, so mornings are bad.&rdquo;</em>
        </p>
        <p className="mt-2">
          <strong>Likely cares about:</strong> a call that fits his shifts, and a clear price.
        </p>
        <p className="mt-2">
          <strong>Opening line:</strong> ask how the night driving is going.
        </p>
        <p className="mt-2">
          <strong>Stay away from:</strong> calling before noon.
        </p>
        <p className="mt-2">
          <strong>I owe him:</strong> nothing yet.
        </p>
      </div>
      <Check>
        Compare it with your own notes, names first. Strike anything you can&apos;t trace back to
        something the person wrote or said.
      </Check>

      <H3>The after-call note</H3>
      <P>
        Do it while the call is fresh. Dictate a minute or so into your phone, in whatever order it
        comes out, and finish with anything you agreed to do. Then:
      </P>
      <CopyBlock
        label="Ask for this"
        text="Turn this into a short note for [name]'s file. Below it, list each thing I agreed to do and when."
      />
      <Check>
        Read the names once more, then move everything you agreed to do onto your calendar or your{" "}
        <em>Today</em> page.
      </Check>

      <H3>The card</H3>
      <P>
        Prefer paper? <A href="/book/call-brief-card">Print the call-brief card</A>: brief on the
        front, after-call note on the back, four to a sheet.
      </P>
      <NoTech>use one card per call, with the brief on one side and your note on the other.</NoTech>
    </>
  );
}

function LongList() {
  return (
    <>
      <P>
        This is for people who never answered the two-week series and never asked you to stop
        (Chapter 10). Change their status to <em>long list</em> and send each of them one helpful
        note a month. Leave the selling out of it.
      </P>
      <H3>Twelve months of topics</H3>
      <P>
        Use them in any order. When something real changes that affects your people, send that
        instead.
      </P>
      <div className="my-5 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <tbody>
            {LONG_LIST_TOPICS.map((t) => (
              <tr key={t.month} className="border-b border-zinc-100 align-top dark:border-zinc-800">
                <td className="w-28 py-2 pr-4 font-semibold text-zinc-900 dark:text-white">{t.month}</td>
                <td className="py-2 text-zinc-700 dark:text-zinc-300">{t.topic}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <CopyBlock
        label="Ask for this, once a month"
        text={`This month's long-list topic is [topic]. For everyone whose status is long list, write a few friendly sentences on it, and mention something from my notes about them if it fits. Sign as me, include my postal address, and end by saying they can write back or ask me to stop.`}
      />
      <Check>
        Read all of them before they go. If one brings a reply, make that call the same day or the
        next. Few leads are better than someone who waited months and still wrote back.
      </Check>
      <H3>Your monthly numbers</H3>
      <P>
        Pick a day of the month and bring your five numbers up to date, along with your calls,
        conversations, video sales and hours. The <em>Monthly numbers</em> tab in the{" "}
        <a href={SPREADSHEET_TEMPLATE.href} download className="font-medium text-blue-700 underline dark:text-blue-400">
          list template
        </a>{" "}
        has a row for each month. Then look at what moved since last month, and why.
      </P>
      <CopyBlock
        label="Ask for this, once a month"
        text="Update my monthly numbers from my list: cost per lead, contact rate, contact-to-close rate, average revenue per close and cost per close, plus dials, real conversations, sales on video and hours worked this month. Put them next to last month's, and show your working so I can check it."
      />
      <NoTech>write a few notes by hand each workday until you&apos;ve reached everyone, then start over.</NoTech>
    </>
  );
}

const checkedLabel = (d: string) =>
  new Date(d + "T12:00:00Z").toLocaleDateString("en-US", {
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  });

function StartHere() {
  return (
    <>
      <P>
        This is the <strong>$20 back office</strong> from Chapter 4. Here&apos;s what goes into it:
      </P>
      <ol className="mb-6 list-decimal space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
        <li>
          <strong>A list.</strong> All your leads, in one spreadsheet.{" "}
          <A href="#build-the-list">Get the template</A>.
        </li>
        <li>
          <strong>Your own email account.</strong> Not a shared inbox: you&apos;re the one who
          answers.
        </li>
        <li>
          <strong>An AI assistant.</strong> It prepares drafts and holds them for you.
        </li>
        <li>
          <strong>A calendar.</strong> Anything you agree to do goes on it.
        </li>
        <li>
          <strong>A mailing address.</strong> The law requires one in marketing email.
        </li>
      </ol>

      <H3>Pay for the business version</H3>
      <P>
        You&apos;ll be typing in clients&apos; health and money details, and a free account is the
        wrong place for them. A paid business plan costs more than the cheapest option and is worth
        it for the privacy terms alone.
      </P>
      <P>
        <strong>The simplest way to pick:</strong> if your business email already runs on Google
        or Microsoft, use the assistant that comes with it. You&apos;re already paying for most of
        it, and it&apos;s one less account to keep. If not, pick either of the other two. All four
        draft, summarize and sort, which is what the book asks of an assistant.
      </P>

      <div className="my-6 space-y-4">
        {ASSISTANT_PLANS.map((a) => (
          <div key={a.assistant} className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <p className="text-lg font-semibold text-zinc-900 dark:text-white">{a.assistant}</p>
            <p className="text-sm text-zinc-500">{a.plan}</p>
            <dl className="mt-3 grid gap-x-4 gap-y-2 text-sm sm:grid-cols-[8rem_1fr]">
              <dt className="font-medium text-zinc-900 dark:text-white">Good fit if</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{a.bestFit}</dd>
              <dt className="font-medium text-zinc-900 dark:text-white">Cost</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{a.price}</dd>
              <dt className="font-medium text-zinc-900 dark:text-white">Who can buy it</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">{a.seats}</dd>
              <dt className="font-medium text-zinc-900 dark:text-white">Training</dt>
              <dd className="text-zinc-700 dark:text-zinc-300">
                In {a.company}&apos;s words: <em>&ldquo;{a.trainingQuote}&rdquo;</em>{" "}
                <a href={a.trainingSourceUrl} className="text-xs underline" rel="noopener" target="_blank">
                  source
                </a>
              </dd>
              {a.mustDo && (
                <>
                  <dt className="font-medium text-zinc-900 dark:text-white">Watch for</dt>
                  <dd className="text-zinc-700 dark:text-zinc-300">{a.mustDo}</dd>
                </>
              )}
            </dl>
            <p className="mt-3 text-xs text-zinc-500">
              Prices checked {checkedLabel(a.checkedOn)} on the{" "}
              <a href={a.pricingUrl} className="underline" rel="noopener" target="_blank">
                {a.assistant} pricing page
              </a>
              . Prices change; that page is the final word. Not an affiliate link.
            </p>
          </div>
        ))}
      </div>

      <H3>The training setting</H3>
      <P>
        The book tells you to keep your conversations from being used for training. On the four business plans above, the companies say your
        conversations aren&apos;t used for training to begin with, as quoted. If you&apos;re on a
        personal plan for now, the setting is here:
      </P>
      <ul className="mb-4 space-y-2 text-zinc-700 dark:text-zinc-300">
        {PERSONAL_PLAN_TRAINING_SETTINGS.map((t) => (
          <li key={t.assistant} className="rounded-lg border border-zinc-200 p-3 text-sm dark:border-zinc-800">
            <strong>{t.assistant}:</strong> {t.path}{" "}
            <a href={t.sourceUrl} className="text-xs underline" rel="noopener" target="_blank">
              source
            </a>
          </li>
        ))}
      </ul>
      <P>A personal plan is a stopgap. Move to a business plan before client notes go in.</P>

      <H3>What never goes in</H3>
      <div className="my-5 rounded-xl border-2 border-red-600 p-5 dark:border-red-500">
        <p className="leading-relaxed text-zinc-900 dark:text-white">
          <strong>Keep these out of every assistant:</strong> Social Security numbers, bank and
          card numbers, policy numbers, and whatever else your carriers tell you to protect.
        </p>
      </div>
      <P>
        Lead files sometimes carry more than you need. Before you hand one to the assistant, delete
        any column that holds those things. The twelve columns in{" "}
        <A href="#build-the-list">the template</A> are all the assistant ever needs.
      </P>
    </>
  );
}

function Promises() {
  return (
    <>
      <P>
        Let the assistant remember what you owe people so you can concentrate on doing it (Chapter
        7). Anything you agree to on a call should be written down with a date before you start the
        next one.
      </P>

      <H3>From the after-call note to the calendar</H3>
      <P>
        Mention each one in your <A href="#call-brief">after-call note</A>, with a day and a time.
        Then:
      </P>
      <CopyBlock
        label="Ask for this, after the note"
        text={`Put every promise from this note on my calendar: one event for each, at the day and time I said, titled with the person's name and what I promised. If I didn't give a time, ask me instead of guessing. Then list what you added.`}
      />
      <Check>
        That it did, and that the day and time match what you promised. A Thursday-at-ten call
        that lands on Tuesday is a broken promise with your name on it.
      </Check>

      <H3>Connecting the assistant to your calendar</H3>
      <P>
        These steps come from each company&apos;s own help pages. Menus move, so if yours looks
        different, follow the link to the current page.
      </P>
      <div className="space-y-4">
        {CALENDAR_CONNECTIONS.map((c) => (
          <div key={c.assistant} className="rounded-xl border border-zinc-200 p-5 dark:border-zinc-800">
            <p className="font-semibold text-zinc-900 dark:text-white">{c.assistant}</p>
            <p className="mt-1 text-sm text-zinc-700 dark:text-zinc-300">{c.canDo}</p>
            {c.steps.length > 0 && (
              <ol className="mt-2 list-decimal space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
                {c.steps.map((s) => (
                  <li key={s}>{s}</li>
                ))}
              </ol>
            )}
            {c.note && <p className="mt-2 text-sm text-zinc-600 dark:text-zinc-400">{c.note}</p>}
            <p className="mt-2 text-xs text-zinc-500">
              Source:{" "}
              <a href={c.sourceUrl} className="underline" rel="noopener" target="_blank">
                {c.assistant} help page
              </a>
              , checked {checkedLabel(c.checkedOn)}
            </p>
          </div>
        ))}
      </div>
      <P>
        <span className="mt-4 block">
          <strong>If yours can&apos;t reach your calendar,</strong> the request above still works:
          it lists the promises, and you add them yourself. It takes a minute. Either way, they go
          in before you dial the next call.
        </span>
      </P>

      <H3>The &ldquo;later&rdquo; series</H3>
      <P>
        For someone you&apos;ve talked to who said <em>later</em>: <em>send me something,</em>{" "}
        <em>I need to talk to my kids,</em> <em>call me after the holidays.</em> Give them the space
        they asked for, and tie it to a next step. Then follow up, kindly, in a series. Mode A, no
        texting (Chapter 7):
      </P>
      <ol className="mb-4 list-decimal space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
        <li>
          <strong>Day 1:</strong> get them whatever they wanted to see, and agree on when
          you&apos;ll talk about it.
        </li>
        <li>
          <strong>Day 3 or 4:</strong> make that call on time. No answer? Leave a brief voicemail
          and follow it with an email.
        </li>
        <li>
          <strong>Day 7:</strong> share one helpful thing related to their situation.
        </li>
        <li>
          <strong>Day 10:</strong> try the phone again, morning if you tried afternoon last time.
        </li>
        <li>
          <strong>Day 14:</strong> a kind goodbye that leaves the door open.
        </li>
      </ol>
      <CopyBlock
        label={`Ask for this, right after a "later" call`}
        text={`[Name] said "later." Set up the later series, starting today: a reminder to send what they asked for today; the call I promised on [day] at [time]; a reminder to draft something useful on day 7, tied to what my note says matters to them; one more call on day 10 at a different time of day than the last one; and a reminder to draft a friendly last note on day 14. Put each on my calendar and list them back to me.`}
      />
      <P>
        The day 7 and day 14 reminders are your cue to ask for the draft. The assistant
        doesn&apos;t write or send anything on its own when a reminder comes up. You ask, you read
        every draft, and you send it yourself.
      </P>
      <div className="my-5 rounded-xl border border-zinc-300 bg-zinc-50 p-4 text-zinc-800 dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
        <p>
          <strong>If they answer, end the series</strong> and talk to them. Delete the reminders
          you don&apos;t need.
        </p>
        <p className="mt-2">
          <strong>If they ask you to stop, however they put it, stop.</strong> Delete
          their reminders and mark them <em>do not contact</em> in your list.
        </p>
        <p className="mt-2">
          If two weeks pass in silence, move them to the{" "}
          <A href="#long-list">long list</A>.
        </p>
      </div>
      <NoTech>
        file a card under the date each thing is due, and pull that day&apos;s cards every morning.
      </NoTech>
    </>
  );
}

const FORWARD_NOTE_TEMPLATE = `Hello [friend's first name],

[Client's first name] thought you might like to have my name. I'm [your name], a life insurance agent in [your town], and [client's first name] and I recently worked on [what you helped with, in a few plain words].

If that would be useful to you too, reply to this email or ring me at [your number]. If not, no need to do anything.

[Your first name]`;

function ReferralMoments() {
  return (
    <>
      <P>
        Ask for referrals after any call that went well, whether or not it ended in a sale
        (Chapter 9). Good signs: a thank-you, a laugh, a compliment on how you listened, or a worry
        about someone else.
      </P>
      <P>One plain question is enough. Put it in your own words. For example:</P>
      <blockquote className="my-4 border-l-4 border-blue-400 pl-4 italic text-zinc-800 dark:text-zinc-200">
        &ldquo;Who else in your family has been asking about this?&rdquo;
      </blockquote>

      <H3>The weekly read</H3>
      <P>Once a week, let the assistant find the moments you missed:</P>
      <CopyBlock
        label="Ask for this, once a week"
        text="Go through my after-call notes from the past week. Give me the name of anyone who sounded pleased with the call or brought up a friend or relative who might need help, and quote the part that made you pick them."
      />
      <P>
        You can also have it suggest a line for each person. Add this to the request if you want
        it:
      </P>
      <CopyBlock
        label="Optional, add to the weekly read"
        text="Next to each name, suggest one line I could say to ask, in my words. Don't write a script."
      />
      <Check>
        That each moment is real. Read the note it came from before you ask, skip the ones that
        feel wrong, and do the asking yourself.
      </Check>

      <H3>The note to forward</H3>
      <P>
        Rather than collecting a friend&apos;s phone number, give your client something to pass
        along (Chapter 9). Keep it to a few lines: your name, what you did for the client, and how to
        reach you. The friend gets in touch if they want to.
      </P>
      <CopyBlock label="The note, to fill in" text={FORWARD_NOTE_TEMPLATE} />
      <CopyBlock
        label="Or ask for a personal one"
        text="[Client] offered to pass my name to [the person they mentioned]. Write a few plain sentences they can forward: my name and town, what I did for [client], and how to reach me."
      />
      <Check>
        Read it, fix it, and send it to your client, not to the friend. Your client decides whether
        to pass it on.
      </Check>
      <P>
        Sometimes you&apos;ll make the call instead. Get your client&apos;s okay, look the number up
        in the Do Not Call registry, and dial it yourself.
      </P>

      <H3>The client-list call, once a month</H3>
      <P>
        Call a few of the clients you&apos;ve had longest, just to check in. Something like:
      </P>
      <blockquote className="my-4 border-l-4 border-blue-400 pl-4 italic text-zinc-800 dark:text-zinc-200">
        &ldquo;It&apos;s been a while, so I thought I&apos;d call. How are you doing? Has anything
        changed that I should know about?&rdquo;
      </blockquote>
      <P>The assistant can choose the names for you:</P>
      <CopyBlock
        label="Ask for this, once a month"
        text="From my list, pick the [five] clients I wrote a policy for longest ago and haven't talked to in the last six months. Leave out anyone marked do not contact. Give me their names, towns and what my notes say about them, so I can call."
      />
      <CopyBlock
        label="Ask for this once, to set the habit"
        text={`Put a reminder on my calendar for the first Friday of every month: "Client list calls: next five."`}
      />
      <NoTech>
        save one good version of the note and reuse it. For the client-list call,
        start at the front of the card box and work back, a handful each month.
      </NoTech>
    </>
  );
}

export const SECTION_CONTENT: Record<string, () => ReactNode> = {
  "start-here": StartHere,
  "promises": Promises,
  "referral-moments": ReferralMoments,
  "never-list": NeverList,
  "build-the-list": BuildTheList,
  "house-rules": HouseRules,
  "today-page": TodayPage,
  "call-brief": CallBrief,
  "long-list": LongList,
};

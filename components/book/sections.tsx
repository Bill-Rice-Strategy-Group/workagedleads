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
 * Text in a CopyBlock that the appendix also prints is copied from it word for
 * word (chapters/14-appendix-back-office-setup.md in the aged-lead-book repo).
 * Change it here only if the book changes.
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

const HOUSE_RULES = `I'm [your name], an independent life insurance agent in [your town]. I help families with final expense and life coverage. I work aged leads: people who asked for information weeks or months ago.

When you write for me, write the way I talk: short sentences, plain words, warm and direct. No sales language, no exclamation points, no pressure. Use the person's first name.

You draft. I read and send. Never send anything yourself. Never write as if I've already spoken to someone when I haven't, and never promise anything I didn't promise.

Never suggest texting someone unless my list shows they gave me permission. Never suggest robocalls, AI voices or mass messages.

If you're not sure about a name, a date or a fact, say so instead of guessing.

When I correct you, treat the correction as a rule from then on.`;

const STEP1_COLUMNS: [string, string][] = [
  ["Name", "First and last"],
  ["Email", ""],
  ["Phone", ""],
  ["Town", "And roughly how far from you, so you know whether to offer video"],
  ["Date they asked", "The date on the lead form"],
  ["What they asked about", "In their words, if the form has them"],
  ["Batch and cost", "Which purchase they came from, and what you paid per name"],
  ["Status", "One of: never called, tried, talked, wrote a policy, long list, do not contact"],
  ["Last contact", "Date and how"],
  ["Next step", "What you promised, and when"],
  ["Text permission", "Blank, or the date, how they said yes, and where the proof is saved"],
  ["Notes", "Short. The after-call notes (Step 5) hold the detail"],
];

function NeverList() {
  return (
    <>
      <P>
        Before you set up anything, write the never list down and hang it where you can see it.
        Everything else on this page sits inside it. This is the list exactly as the book prints
        it.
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
          once our lawyers have reviewed it. Until then, the book&apos;s advice stands: the rules on
          calls, texts and AI change often and differ by state, so spend thirty minutes with a
          lawyer who does this for a living before you build a campaign.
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
        a recipe box of index cards, one card per person, with the same headings.
      </NoTech>
      <H3>With the assistant</H3>
      <CopyBlock
        label="Ask for this"
        text="Merge these lead files into one sheet with these columns: Name, Email, Phone, Town, Date they asked, What they asked about, Batch and cost, Status, Last contact, Next step, Text permission, Notes. Find the duplicates, and flag anyone who appears in more than one batch. Don't delete anything; show me what you'd merge."
      />
      <Check>
        Look at what it did. Check a dozen rows against the original files before you trust the
        rest. And never put Social Security numbers, bank account or card numbers, or policy
        numbers in any assistant.
      </Check>
      <H3>Your five numbers</H3>
      <P>
        From Chapter 2: cost per lead, contact rate, contact-to-close rate, average revenue per
        close, and cost per close. A pencil is fine. The template&apos;s <em>Monthly numbers</em>{" "}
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
        The most useful ten minutes in the whole setup. Write your standing instructions once and
        the assistant follows them in every conversation. Here&apos;s the book&apos;s version to
        start from. Change it until it sounds like you.
      </P>
      <CopyBlock label="House rules: copy, then fill in the brackets" text={HOUSE_RULES} />
      <P>
        <strong>Every mistake you fix becomes a rule</strong> (Chapter 6). When it calls Walt
        &ldquo;Walter,&rdquo; tell it, and if it happens twice, add the fix to the end of your house
        rules: <em>&ldquo;Use the name exactly as it appears in my list. Never lengthen a
        nickname.&rdquo;</em> After a month, the drafts need far less fixing.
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
        One place where everything that needs you lands: drafts to read, promises due, replies to
        answer, flags on applications. What matters is that there&apos;s one, and you clear it.
        When it&apos;s empty, the week is done. Pick whichever of these you&apos;ll actually look at
        every morning.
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
      <P>Have every draft, reminder and flag go to that one place. Add this to your house rules:</P>
      <CopyBlock
        label="Add to your house rules"
        text="Whenever you draft something for me, set a reminder, or find a problem, also give me a line for my Today page: the date, the person, what it is, and what I need to do. If you can't add it yourself, list the lines at the end of your answer so I can paste them in."
      />
      <Check>
        That everything that needed you actually landed there. If you find a promise or a draft
        somewhere else, it isn&apos;t handed off yet.
      </Check>
      <NoTech>the index cards sorted by day, and you look at them every morning.</NoTech>
    </>
  );
}

function CallBrief() {
  return (
    <>
      <P>
        <strong>Read before you dial. Write before you forget.</strong> That&apos;s the whole
        system (Chapter 6).
      </P>
      <H3>The call brief: one page, one minute, before you dial</H3>
      <CopyBlock
        label="Ask for this"
        text={`Make a call brief for [name] from their row, their lead form and my notes. Who they are and how far away; what they asked for and when; anything they've said since, word for word; what probably matters to them; one sentence on where to start; anything to avoid; and any promise I've already made.`}
      />
      <P>Here is the one Jess printed for Hank, from Chapter 6:</P>
      <div className="my-5 rounded-xl border border-zinc-300 bg-white p-5 text-sm leading-relaxed text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
        <p>
          <strong>Dolores Kincaid</strong> · Spencerville (35 min) · offer video · from the December
          list
        </p>
        <p className="mt-2">
          <strong>Asked:</strong> final expense info, form filled out in August. Coverage amount on
          form: &ldquo;not sure.&rdquo;
        </p>
        <p className="mt-2">
          <strong>Replied to email 2 (Jan 5):</strong>{" "}
          <em>
            &ldquo;My husband passed in the spring and I&apos;m trying to get everything in order. I
            don&apos;t really know what we had. Afternoons are best.&rdquo;
          </em>
        </p>
        <p className="mt-2">
          <strong>What probably matters:</strong> recently widowed; handling the money alone, maybe
          for the first time; may not know what her husband left or didn&apos;t. She asked for
          afternoons.
        </p>
        <p className="mt-2">
          <strong>Start with:</strong> how she&apos;s doing, not the policy.
        </p>
        <p className="mt-2">
          <strong>Don&apos;t:</strong> say &ldquo;you and your husband.&rdquo; Don&apos;t rush.
        </p>
        <p className="mt-2">
          <strong>Open promises:</strong> none yet.
        </p>
      </div>
      <Check>
        The facts, and especially the names. If the brief says something you can&apos;t find in
        your notes, it guessed. Cross it out.
      </Check>

      <H3>The after-call note: sixty seconds, right after you hang up</H3>
      <P>
        Talk it out loud the way you&apos;d tell your spouse about your day: who it was, what they
        said, what matters, what you promised. Then:
      </P>
      <CopyBlock
        label="Ask for this"
        text="Write this up as a note for [name]'s record, and list every promise I made with its date."
      />
      <Check>
        The names, again. Then put each promise on your calendar or your <em>Today</em> page
        before you do anything else.
      </Check>

      <H3>The card</H3>
      <P>
        Prefer paper? <A href="/book/call-brief-card">Print the call-brief card</A>: brief on the
        front, after-call note on the back, four to a sheet.
      </P>
      <NoTech>an index card for each call. Brief on the front, note on the back.</NoTech>
    </>
  );
}

function LongList() {
  return (
    <>
      <P>
        <strong>&ldquo;Not yet&rdquo; isn&apos;t &ldquo;no&rdquo;</strong> (Chapter 10). When the
        two-week series ends with no answer, the name moves to <em>long list</em>, unless they told
        you to stop. Once a month, each person on it gets something useful. Not a pitch.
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
        text={`Draft this month's long-list note for each person with status long list. One short, personal paragraph each, using what my notes say about them. This month's topic: [topic]. Sign it with my name and include an easy way to reply or say no thanks.`}
      />
      <Check>
        Every one, the same as the email series. And when someone replies from the long list, call
        within a day. That&apos;s the warmest lead you&apos;ll ever get.
      </Check>
      <H3>Your monthly numbers</H3>
      <P>
        Same day each month, update your five numbers and add dials, real conversations, sales on
        video and hours worked. The <em>Monthly numbers</em> tab in the{" "}
        <a href={SPREADSHEET_TEMPLATE.href} download className="font-medium text-blue-700 underline dark:text-blue-400">
          list template
        </a>{" "}
        has a row for each month. Compare them to last month. The assistant runs them; you decide
        what they mean.
      </P>
      <CopyBlock
        label="Ask for this, once a month"
        text="Update my monthly numbers from my list: cost per lead, contact rate, contact-to-close rate, average revenue per close and cost per close, plus dials, real conversations, sales on video and hours worked this month. Put them next to last month's, and show your working so I can check it."
      />
      <NoTech>five handwritten notes or short emails a day, every working day.</NoTech>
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
        This is the <strong>$20 back office</strong> from Chapter 4. Three things, plus two you
        probably already have:
      </P>
      <ol className="mb-6 list-decimal space-y-1 pl-6 text-zinc-700 dark:text-zinc-300">
        <li>
          <strong>A list.</strong> One spreadsheet with every lead you own.{" "}
          <A href="#build-the-list">Get the template</A>.
        </li>
        <li>
          <strong>An email account in your name.</strong> Replies come to you, and you answer them
          yourself.
        </li>
        <li>
          <strong>An AI assistant that drafts and waits.</strong> It writes; you read and send.
        </li>
        <li>
          <strong>A calendar,</strong> for the promises.
        </li>
        <li>
          <strong>A real postal address,</strong> because every marketing email has to carry one.
        </li>
      </ol>

      <H3>Pay for the business version</H3>
      <P>
        Your notes will hold private things about people: their health, their money, who handles
        their affairs. The free version of most assistants is not where that belongs. Use a paid
        business plan. It may cost more than the cheapest plan. It&apos;s still the cheapest
        employee you&apos;ll ever have.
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
        The book says: if your plan has a setting that keeps your conversations out of its
        training, turn it on. On the four business plans above, the companies say your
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
          <strong>Never put these in any assistant, ever:</strong> Social Security numbers, bank
          account or card numbers, policy numbers, or anything your carriers&apos; rules say to keep
          out. If you wouldn&apos;t leave it on the counter at the diner, don&apos;t leave it in a
          tool.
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
        <strong>The remembering is the machine&apos;s. The keeping is yours</strong> (Chapter 7).
        Every promise you make on a call goes into a reminder before you hang up the phone.{" "}
        <em>I&apos;ll call you Thursday at ten. I&apos;ll mail you the paper list. I&apos;ll check on
        you after your appointment.</em>
      </P>

      <H3>From the after-call note to the calendar</H3>
      <P>
        Say each promise out loud in your <A href="#call-brief">after-call note</A>, with a day and
        a time. Then:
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
          <strong>Day 1, send what they asked for,</strong> and set the time to go over it.
        </li>
        <li>
          <strong>Day 3 or 4, the call you promised,</strong> at the time you promised. If they
          don&apos;t pick up, a short message and a short email.
        </li>
        <li>
          <strong>Day 7, something useful,</strong> tied to what they told you.
        </li>
        <li>
          <strong>Day 10, one more call,</strong> at a different time of day.
        </li>
        <li>
          <strong>Day 14, a friendly last note.</strong>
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
          <strong>The moment someone replies, the series stops</strong> and a real conversation
          starts. Delete the reminders you don&apos;t need.
        </p>
        <p className="mt-2">
          <strong>The moment someone says stop, in any words, everything stops.</strong> Delete
          their reminders and mark them <em>do not contact</em> in your list.
        </p>
        <p className="mt-2">
          When the two weeks are up with no answer, they don&apos;t go in the trash. They go on the{" "}
          <A href="#long-list">long list</A>.
        </p>
      </div>
      <NoTech>
        a box of index cards sorted by day, and you look at it every morning. Write the promise on
        the card for the day it&apos;s due before you hang up.
      </NoTech>
    </>
  );
}

const FORWARD_NOTE_TEMPLATE = `Hi [friend's first name],

[Client's first name] asked me to send you a note. I'm [your name], an independent insurance agent in [your town]. I helped [client's first name] with [what you helped with, in a few plain words].

If you'd like to talk about doing the same, just reply here or call me at [your number], whenever it's convenient. No pressure, and no robots. It'll just be me.

[Your first name]`;

function ReferralMoments() {
  return (
    <>
      <P>
        <strong>Ask early and often, at the moments when people are pleased</strong> (Chapter 9).
        Not just after a sale: after any good conversation. When someone thanks you, laughs, tells
        you that you were the first agent who listened, or mentions someone they&apos;re worried
        about. That happens far more often than a sale does. Don didn&apos;t buy anything. He still
        gave Hank his neighbor.
      </P>
      <P>The ask is one sentence, in your own words. Hank&apos;s:</P>
      <blockquote className="my-4 border-l-4 border-blue-400 pl-4 italic text-zinc-800 dark:text-zinc-200">
        &ldquo;Is there anyone you know, family or friends, I might be able to help?&rdquo;
      </blockquote>

      <H3>The weekly read</H3>
      <P>Once a week, let the assistant find the moments you missed:</P>
      <CopyBlock
        label="Ask for this, once a week"
        text="Read this week's after-call notes. List every time someone thanked me, laughed, said I was the first agent who listened, or mentioned a relative or friend they're worried about."
      />
      <P>
        Jess&apos;s version for Hank does a little more. Next to each name, it suggests one line he
        could say. Add this to the request if you want it:
      </P>
      <CopyBlock
        label="Optional, add to the weekly read"
        text="Next to each name, suggest one line I could say to ask, in my words. Don't write a script."
      />
      <Check>
        Then you decide whom to ask, and you ask in your own voice. A referral request that sounds
        like a form letter is worse than none. The first Friday, Hank&apos;s list had nine names.
        He hadn&apos;t noticed six of them.
      </Check>

      <H3>The note to forward</H3>
      <P>
        <strong>Make it easy for them.</strong> Don&apos;t ask for a phone number and then call a
        stranger. Send your client a short, plain note they can forward: who you are, how you
        helped, an easy way to reply. Then the friend hears about you from someone they trust, and
        they reach out when they&apos;re ready. Here&apos;s the one Hank sent Susan to pass to her
        sister (Chapter 9):
      </P>
      <div className="my-5 rounded-xl border border-zinc-300 bg-white p-5 leading-relaxed text-zinc-800 shadow-sm dark:border-zinc-700 dark:bg-zinc-900 dark:text-zinc-200">
        <p>
          <em>Hi Phyllis,</em>
        </p>
        <p className="mt-3">
          <em>
            Susan asked me to send you a note. I&apos;m Hank Mercer, an independent insurance agent
            in Bellridge. I helped Susan with some planning this winter so she could leave her kids
            a little something.
          </em>
        </p>
        <p className="mt-3">
          <em>
            If you&apos;d like to talk about doing the same, just reply here or call me at the
            number below, whenever it&apos;s convenient. No pressure, and no robots. It&apos;ll just
            be me.
          </em>
        </p>
        <p className="mt-3">
          <em>Hank</em>
        </p>
      </div>
      <P>&ldquo;No robots&rdquo; was Hank&apos;s own addition. People like to know.</P>
      <CopyBlock label="The note, to fill in" text={FORWARD_NOTE_TEMPLATE} />
      <CopyBlock
        label="Or ask for a personal one"
        text="Draft a short, plain note that [client] could forward to [the person they mentioned]: who I am, how I helped, and an easy way to reply."
      />
      <Check>
        Read it, fix it, and send it to your client, not to the friend. Your client decides whether
        to pass it on.
      </Check>
      <P>
        If you do call a referral yourself, make sure your client said it was okay, dial by hand,
        and check the Do Not Call registry first.
      </P>

      <H3>The client-list call, once a month</H3>
      <P>
        Pull out your oldest clients and call a handful, with one sentence. No pitch. People like
        being remembered:
      </P>
      <blockquote className="my-4 border-l-4 border-blue-400 pl-4 italic text-zinc-800 dark:text-zinc-200">
        &ldquo;I was going through my client list and I saw your name. Wondering if there&apos;s
        anything you need, or anyone I might be able to help. Family or friends?&rdquo;
      </blockquote>
      <P>The assistant can make the list. You make the calls.</P>
      <CopyBlock
        label="Ask for this, once a month"
        text="From my list, pick the [five] clients I wrote a policy for longest ago and haven't talked to in the last six months. Leave out anyone marked do not contact. Give me their names, towns and what my notes say about them, so I can call."
      />
      <CopyBlock
        label="Ask for this once, to set the habit"
        text={`Put a reminder on my calendar for the first Friday of every month: "Client list calls: next five."`}
      />
      <NoTech>
        write the note once and keep it in your email drafts to copy. For the client-list call,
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

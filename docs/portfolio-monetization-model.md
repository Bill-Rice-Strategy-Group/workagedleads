# BRSG portfolio monetization model

Adopted 2026-11-12; all §0 decisions made by Bill. Covers every BRSG-owned site. The long-term home for this file is probably `~/Code/_shared-docs/` (brsg-web-playbook); it is drafted here because this session ran in the workagedleads.com worktree.

---

## 0. Decisions

| # | Decision | Status | Answer |
|---|---|---|---|
| 1 | Traffic threshold before monetizing | **Bill, 11-12** | **Retired.** No 10K-visitor gate. Buyers are asking now, so sell now. |
| 2 | Kaleidico firewall on selling leads | **Bill, 11-12** | **Off for BRSG sites.** BRSG sites may sell leads to aggregators. |
| 3 | What we sell | **Bill, 11-12** | Sponsorships (labeled listings), paid links, native/sponsored content, newsletter placements, leads to aggregators |
| 4 | Pricing model | **Bill, 11-12** | Flat monthly fee per placement; listings and links priced differently. Change the model as traffic grows. Every placement tracks and reports the clicks or leads it sends. |
| 5 | Newsletters | **Bill, 11-12** | Every site runs a newsletter and builds a list. Newsletter placements are a core product. |
| 6 | SELH "Featured" badges | **Bill, 11-12** | Rename to an editorial label with a stated reason |
| 7 | Sponsor terms | **Bill, 11-12** | Claude drafts, no counsel review |
| 8 | Paid links: `rel="sponsored"` or followed | **Bill, 11-12** | `rel="sponsored"` + visible "Sponsored" label (§2.2) |
| 9 | Starting prices | **Bill, 11-12** | §3.1 table |
| 10 | WAL goal | **Bill, 11-12** | Stepped: $750 Dec, $1,000/mo Q1, $2,000 once organic passes ~1,000 store sessions/mo |
| 11 | WAL cadence + loop metric | **Bill, 11-12** | Scheduled Monday routine drafts the read, Bill approves; metric = store revenue by `utm_content` |
| 12 | SELH lender data | **Bill, 11-12** | Keep the static file; add `statesServed` and `nmlsId` |

## 1. Where the money is today

Read-only sweep of all eight repos plus the live commission email, 2026-11-12.

| Site | Earning now | Wired but not live | Disclosure | Ranking policy |
|---|---|---|---|---|
| **workagedleads.com** | Aged Lead Store, 20% rev share. **The only paying partner in the portfolio.** Oct ≈ $622 est. commission, Nov MTD $280 | 14 other lead providers get UTM links and pay nothing | `/affiliate-disclosure` + inline component; paid links `rel="nofollow sponsored"` | `/methodology`, `/editorial-process`. Sanity `leadProvider.isFeatured` exists |
| **selfemployedlendinghub.com** | Nothing | 23 programs in `src/lib/affiliate-links.ts`, all `pending` / `affiliateUrl: null` (insurance, banking, bookkeeping, tax, credit, plus LendingTree / Bankrate as mortgage marketplaces) | `/affiliate-disclosure` already states the RESPA line (see 2.4). Banner only on `/lenders` and `/lenders/compare`, **not** on state pages | `/methodology`: no pay-to-rank. But 4 lenders carry an unexplained **"Featured"** badge |
| **proinvestorhub.com** | BiggerPockets finder referral (per qualified lead) | UTM links to DealCheck, Baselane, Stessa, Kiavi, Roofstock and others; code comment holds affiliate IDs until 10K uniques | Cites "BRSG Affiliate & Sponsorship Disclosure Standard v1.1" | Disclosure points to a lender methodology page that doesn't exist |
| **cryptolendinghub.com** | Nothing confirmed | 11 platform `affiliateUrl`s (UTM referral links), `rel="sponsored"` | `/affiliate-disclosure`, also discloses the Figure client overlap | `/methodology`, `/editorial-policy` |
| **leadcompliancehub.com** | Nothing, **on purpose** (trust-first, KPI = email list) | Registry copied in, imported nowhere | Says "not monetized" | `/methodology`, `/editorial-standards` |
| **theestategap.com** | Nothing | 27-partner registry imported nowhere | Copied from SELH, **wrong domain** (already in its WORK-PLAN) | `/methodology` |
| **verifiedvector.com** | Agency leads to Bill | none | n/a | n/a |
| **billricestrategy.com** | Agency leads to BRSG pipeline | none | n/a | n/a |

What this shows:

- **One partner pays.** Portfolio affiliate income is Aged Lead Store through workagedleads.com. Everything else is set up in code but not switched on, held back by the old 10K-visitor rule (now retired, see §0).
- **A disclosure standard already exists in practice** ("v1.1", cited on PIH; the SELH page is the most complete version). No repo holds it as a document, and no rate card exists anywhere. This model should become that document.
- **Three loose ends to fix whatever is decided:** SELH's unexplained "Featured" badges, TEG's wrong-domain disclosure, and PIH's link to a missing methodology page.
- **No sponsor process exists, and buyers are already asking.** See §4.6: five inbound asks in four months, none closed.

## 2. The rules

These protect the asset being sold. A buyer pays for placement on a site that readers trust and Google ranks; anything that costs either of those cuts the price of every future placement.

### 2.1 Editorial independence

1. **Money never buys rank, rating, or inclusion in a ranked list.** Rankings, star ratings, "best" lists and comparison tables are editorial. A sponsor buys a separate, labeled unit.
2. **"Sponsored" means paid. "Featured" or "Editor's pick" means unpaid,** and says why.
3. **Same price for the same placement.** Rate card below, same for every buyer in a quarter.
4. **We can say no,** with no reason given, and can pull a placement that misleads readers or whose advertiser loses a license (refunding the unused balance).
5. **Every paid placement is visibly labeled.** No unlabeled paid links, articles or mentions. This is the FTC rule (16 CFR Part 255) and it is not optional.
6. **Facts in sponsored content are ours to check.** We edit native content; we don't publish rate or approval claims we can't verify.
7. **A buyer who is also ranked gets no ranking benefit.** Griffin Funding, for example, is in SELH's ranked table. If Griffin buys a link, its rating and position must not move, and we log that the deal exists.

### 2.2 Paid links

**Decided (§0 #8): every paid link carries `rel="sponsored"` and a visible "Sponsored" label.**

Why: Google's spam policies count a paid link that passes ranking credit as link spam. The usual results are that Google ignores the site's links, or applies a manual action that drops the site's rankings. Search traffic is what every product here is priced on, so one penalty cuts the value of everything else we sell. Most link-building agencies (Linkifi, the "Brex publishers" pitch) want followed links and will walk away from `rel="sponsored"`. That's the cost. Buyers who want readers and clicks will stay.

**Link exchanges:** no. A swap is a payment in links, so it falls under the same policy (Uplift GTM, Griffin both asked).

### 2.3 Disclosure

- **Site-wide:** an "How we make money" / advertiser disclosure page linked from the footer, listing the kinds of paid placement the site sells and saying payment never changes rankings. Update each site's existing `/affiliate-disclosure` page to cover sponsorships, paid links, sponsored content, newsletter placements and lead sales.
- **On the placement:** "Sponsored" in the unit, the link line or the article header, visible on mobile without hovering.
- **Newsletter:** "Sponsored by …" in the block header.
- **Lead forms:** if the site sells leads, the form says so and names the type of company the reader may hear from (§2.4).

### 2.4 Mortgage and lending pages

Applies to Self-Employed Lending Hub, ProInvestorHub's consumer pages, and any page that compares mortgage lenders or other real-estate settlement services.

**RESPA Section 8** (12 U.S.C. 2607) bans paying or taking anything of value for referring settlement-service business; §8(c) allows payment at fair value for services actually performed, which covers advertising. The CFPB's 2023 advisory opinion on digital mortgage comparison-shopping platforms (88 FR 9162) says a comparison site that takes money for **non-neutral** placement is taking a referral fee. This session did not confirm whether that opinion survived the CFPB's May 2025 guidance withdrawal. **Design to it anyway;** the statute hasn't changed.

SELH's published disclosure already commits to: mortgage-related pay is per-click or per-lead advertising, never contingent on a loan closing. Keep that, and add:

1. **Never contingent on a closing.** No pay per funded loan, ever.
2. **Flat-fee placements from a single lender sit outside the ranked table,** labeled "Sponsored." The flat monthly price model (§0 #4) suits this lane well: a flat fee for ad space is the cleanest fit with §8(c).
3. **The table stays neutral.** Paying never adds a lender to it, moves it, or changes its rating. Same links, logo and contact treatment for every lender in it.
4. **Advertiser licensed where the ad runs.** Check NMLS Consumer Access before go-live and at each renewal; keep a screenshot.
5. **Ad copy carries the company NMLS ID and Equal Housing language.** A rate, payment or down-payment figure (a Reg Z "trigger term") needs its APR disclosure, or it comes out.
6. **Lead sales go to aggregators, not to the lenders we rank.** Per §0 #2 the firewall is off for BRSG. Selling a borrower's lead straight to a lender listed on the same page is the pattern most likely to read as a paid referral. Sell to a marketplace or aggregator, at a fixed price per lead that doesn't depend on whether a loan closes.
7. **Lead-sale prerequisites before the first lead is sold:**
   - the form gets express written consent language that names the buyer type, plus TCPA consent if anyone will call or text (Henson Legal is the named TCPA counsel elsewhere in the portfolio)
   - a state-by-state check of mortgage lead-generator licensing for the states we sell into (some states license lead generators)
   - a privacy policy that discloses the sale
   - a written agreement with the aggregator: price per lead, no pay tied to funding, return/rejection rules
   - **Co Star Mortgages** (Aug ask) wants direct leads by state and loan type. Under rule 6 that's a lender, not an aggregator. Recommend offering them a sponsored listing or newsletter placement instead, or routing them to an aggregator buyer.

## 3. Products

| Product | What the buyer gets | Labeling | Tracking reported to buyer |
|---|---|---|---|
| **Sponsored listing** | A labeled slot on a directory / state / category page, outside any ranked list | "Sponsored" in the unit | Impressions (page views), outbound clicks |
| **Sponsored link** | One contextual link in an existing article, relevant to the topic | "Sponsored" note on the link line; `rel="sponsored"` | Outbound clicks |
| **Sponsored article** (native) | An article on the buyer's topic, written or edited by us, labeled as sponsored, with up to 2 sponsored links | "Sponsored by …" header; `rel="sponsored"` | Page views, outbound clicks |
| **Newsletter placement** | A sponsor block in one issue (or the hero slot), one sponsor per issue | "Sponsored by …" | Sends, opens, clicks |
| **Leads to aggregators** | Borrower or buyer inquiries with consent, sold per lead | Form-level consent + privacy disclosure | Leads delivered, accepted, rejected |
| **Affiliate / rev share** | Our outbound links carry the partner's tracking | One-clause disclosure | Partner's own reporting; our UTMs |

Not offered: link exchanges; unlabeled anything; placements inside ranked tables; pay per funded loan.

### 3.1 Starting prices (§0 #9)

Flat monthly fee, 3-month minimum, paid monthly in advance. Prices are per site.

| Product | Price |
|---|---|
| Sponsored listing | **$299/month** per page group (e.g. one loan type across states, or one state across loan types) |
| Sponsored link | **$149/month** per link |
| Sponsored article | **$750** to produce + **$99/month** to stay live |
| Newsletter placement | **$149 per issue**, or **$499/month** for every issue in a month |
| Leads to aggregators | Per-lead price set by the aggregator agreement (not a rate-card item) |

These are starting prices for small sites (the biggest, Work Aged Leads, gets ~300 Google visits a month). Revisit each quarter against the click and lead counts each placement reports. If a placement sends more than its price would buy in paid search, raise it.

### 3.2 Newsletters on every site (§0 #5)

Every site has a signup route already. Only two send on a schedule.

| Site | Signup | Sends | Next step |
|---|---|---|---|
| workagedleads.com | yes | Weekly, Tue 13:00 UTC (auto) | Add a sponsor slot below the store hero |
| billricestrategy.com | yes | Weekly cron, approve step | B2B audience; sponsor slot optional, keep agency positioning first |
| cryptolendinghub.com | yes | Route exists (`/api/cron/weekly-newsletter`), not scheduled in `vercel.json` | Schedule it |
| proinvestorhub.com | yes | Sent in spring 2026; no current schedule found | Restart |
| selfemployedlendinghub.com | yes | None | Build a send (reuse the WAL pipeline) |
| leadcompliancehub.com | yes | None | Build a send; the email list is already this site's KPI |
| theestategap.com | yes | None | Build a send |
| verifiedvector.com | yes | None | Agency site; low priority |

List sizes weren't pulled in this session (one BRSG Resend account, one audience per site). A newsletter placement's price should be re-set once each list's size and click rate are known. Until a list has ~500 active subscribers, bundle newsletter placements with a listing or link rather than selling them alone.

## 4. Inbound sponsor process

### 4.1 Reply within 2 business days, with these questions

1. Company legal name, website, and the client contact if you're an agency
2. Which product (§3) and which page, article or newsletter
3. Mortgage or settlement-service advertisers: company NMLS ID and states licensed
4. For a listing: the facts our table or directory uses (for SELH: rate range, max LTV, minimum credit, loan range, typical days to close, programs, direct vs broker)
5. For a link or article: the target URL and the page it should appear on

Attach or link the rate card and one-page terms.

### 4.2 Review checklist

- **Buyer is who they say.** Email domain matches the company, or the company confirms the agency in writing. (`brex-publishers.com` is not Brex's domain.)
- **Target page is real and useful to our reader.** No thin pages, no casino/payday/crypto-scam destinations, nothing that would embarrass the site.
- **Licensed, if regulated** (NMLS check for mortgage; state check for lending).
- **Copy passes §2.4 rule 5** for mortgage ads.
- **Not already ranked, or ranking is untouched** (§2.1 rule 7).
- **Signed terms and first month paid** before anything goes live.

### 4.3 Terms (one page; Claude drafts, §0 #7)

Product, page and price · 3-month minimum, monthly in advance · our "Sponsored" label and `rel="sponsored"` are not negotiable · no effect on rankings, ratings or editorial coverage · we report clicks/leads monthly · advertiser warrants it holds required licenses and that its copy is lawful, and indemnifies us for its copy · we may remove a placement for license lapse or misleading content, refunding the unused balance · either side may cancel after the minimum with 30 days' notice.

### 4.4 Putting it on the site

- **Separate data from editorial data.** A `sponsorPlacement` record (Sanity document type, or a typed data file on sites without Sanity) holds: advertiser, product, page/slot, start and end dates, creative, disclosure text, NMLS ID, license-check date, tracking tag. The page renders it in its own labeled slot and stops on the end date by itself. Never a "sponsored" flag on a lender or provider record.
- **Every placement gets its own tracking tag:** `utm_source={site}&utm_medium=sponsored&utm_campaign={advertiser}&utm_content={placement-id}`, plus a GA4 event on click. This is what the monthly report to the buyer is built from (§0 #4).
- **SELH specifics:** lender pages read the static `src/data/lenders.ts`, not Sanity. Before any Georgia-only lender can be listed editorially, add `statesServed` (today every state page shows the same 12 lenders) and `nmlsId`. Sponsored listings render from the separate placement record, not this file.

### 4.5 Monthly sponsor report

One email per buyer per month: placement, dates, page views (or sends/opens for newsletters), clicks, leads. Built from the tracking tag. The same data feeds the quarterly price review.

### 4.6 Sponsor log and current pipeline

One row per inbound ask: date, buyer, agency, site, product, outcome. Current open asks, all unanswered or stalled:

| Date | Buyer (via) | Site | Wants | Fits product | Note |
|---|---|---|---|---|---|
| Oct 5 / Nov 2 | LendFriend Mortgage (Linkifi) | SELH Georgia page | Directory inclusion, paid listing pricing, further-reading link | Sponsored listing + sponsored link | Bill: "I'll take a look" 11-10. Draft reply ready |
| Oct 21 / 28 | Griffin Funding | CLH article (Bill suggested PIH) | Resource link or link exchange | Sponsored link | Already ranked on SELH, so §2.1 rule 7 applies. No exchange |
| Aug 27 | "Brex" (brex-publishers.com) | billricestrategy.com article | Paid placement | Sponsored link | Bill replied "For sure" 8-27, no follow-up. Verify the buyer is really Brex |
| Aug 14 | Co Star Mortgages (gmail address) | not stated | Mortgage leads, pricing, targeting | Listing or newsletter; leads only via aggregator (§2.4 rule 6) | Verify company + NMLS first |
| Jul 12–16 | Uplift GTM Group | not stated | Link swap | None | Decline; no exchanges |

## 5. Work Aged Leads: why commission is behind, and the weekly cadence

Sources: the daily commission email (GA4 357329146, store side, 2026-11-12), `data/loop/ledger.json`, and the GSC trend in `data/gsc-trend.json` on origin/main.

### 5.1 The numbers

| Month | Store sessions from us | Attributed revenue | Est. commission | $ / session |
|---|---:|---:|---:|---:|
| May 2026 | 331 | $16,946 | $2,711 | $51.20 |
| Jun | 314 | $1,330 | $213 | $4.24 |
| Jul | 569 | $10,054 | $1,609 | $17.67 |
| Aug | 155 | $617 | $99 | $3.98 |
| Sep | 282 | $3,169 | $507 | $11.24 |
| Oct | 282 | $3,889 | $622 | $13.79 |
| Nov to 11-12 | 126 | $1,751 | $280 | $13.90 |

Estimated commission = revenue × 20% × 0.8 realization. **$2,000/month of commission needs about $12,500 of attributed store revenue.** At October's $13.79 a session, that is ~900 store sessions a month, about 3× today. At today's ~280 sessions, it needs ~$45 a session, which only the old howtoworkleads header doors ever reached.

Note: the October commission email shows ~$622 (31% of goal), not the ~$350 / 17% in the brief for this session. The books (the `/affiliate-statement` October invoice) are the record. Worth checking which number is right before the next conversation with Troy.

### 5.2 Why it's behind

1. **The goal was set on a revenue source that no longer exists.** In May and July, two howtoworkleads.com placements (header-nav and a CTA) produced 91–99% of attributed revenue at $95–$213 a session. That site retired into workagedleads on 2026-08-03 and those doors went with it. Nothing built since earns at that rate: the restored header earns $16.63 a session this month.
2. **Organic traffic is still small.** Google sends ~72 clicks a week (average position 22.6), up from near zero in August after the migration, but only ~300 visits a month.
3. **Most of the money now comes from the newsletter, and it arrives in lumps.** In November, 89% of attributed revenue came from newsletter hero links (the 11-02 issue alone: 7 sessions, $1,091, one or two orders). The vertical email-first sends drove 24 sessions and $0. One order swings the month.
4. **Nearly half of outbound clicks go to providers who don't pay.** 42–47% of affiliate-style clicks go to 14 other lead vendors (LeadsData, DataToLeads, Lead Tycoons and others). Per the track → approach sequence, that is the pitch dataset, and nobody has used it yet.
5. **The improvement loop stopped.** The ledger's last scoreboard reading is 2026-09-09. Its `nextPick` dates from September, and its metric is still site-side **clicks**, which the 09-02 analysis showed don't track revenue. This matches the portfolio report: no non-automated work in 30+ days.

### 5.3 What would move it (in order)

1. **Rebuild one "pull" door that sends readers to the store page they're ready to buy from.** Readers who have already decided to buy click persistent navigation, not banners. The 10-05 ledger finding: the destination matters more than the placement. Point the header and the lead-type hero doors at the matching store category (final expense → final expense leads), not the store homepage. Judge it on store revenue by `utm_content` at 14 days.
2. **A store CTA in the hero of every newsletter issue, plus a monthly restock email.** That is where November's revenue came from. Make it the standing format, not an experiment.
3. **Take the provider click data to two or three of the non-paying vendors.** Show them the clicks already sent and ask for their affiliate terms. This is the first portfolio use of the sponsor process in §4, and it can add a second paying partner without new traffic.
4. **Goal (§0 #10):** $2,000/month stays the target. Track a stepped near-term goal that today's traffic can reach: ~$750 in December, $1,000 a month in Q1, back to $2,000 once organic passes ~1,000 store sessions a month.
5. **Ledger metric (§0 #11):** switch from site clicks to store revenue by `utm_content`.

### 5.4 Weekly cadence (about 45 minutes, Mondays)

| When | What | Source | Output |
|---|---|---|---|
| Mon, 15 min | Read last 7 days and MTD: store sessions, orders, revenue, $/session by `utm_content` | `/api/reports/store-revenue`, the daily commission email | One scoreboard row in `data/loop/ledger.json` |
| Mon, 15 min | Kill or keep anything past its 14-day date. Pick **one** change for the week, with a kill rule written against store-side revenue | Ledger | One ledger iteration |
| Mon, 15 min | Inbound: any sponsor or partner emails across all sites, answered with the §4.1 questions within 2 business days | Gmail | Sponsor log (§4.6) updated |
| Tue (automatic) | Newsletter sends 13:00 UTC; check the hero CTA points at the best-earning destination | Newsletter archive | none |
| Thu, optional | One SEO change on a page ranking 5–15 | GSC trend | Commit |
| 28th monthly | `/affiliate-statement`: reconcile, invoice draft | Skill | FreshBooks draft |
| Monthly, 1st | Portfolio sponsor pass: send each buyer's report, log new asks, check renewals and NMLS re-checks | Sponsor log, placement tracking tags | Reports sent, log updated |

A cadence that depends on Bill opening a laptop has already lapsed once. **Decided (§0 #11):** a scheduled Monday routine posts the scoreboard row and a suggested pick; Bill approves the pick.

## 6. Sources

- RESPA §8, 12 U.S.C. 2607; Regulation X, 12 CFR 1024.14
- CFPB Advisory Opinion, Digital Mortgage Comparison-Shopping Platforms, 88 FR 9162 (2023-02-13), https://www.federalregister.gov/documents/2023/02/13/2023-02910 (retrieved 2026-11-12). Whether it was in the CFPB's 2025-05-12 withdrawal (90 FR 20084) was not confirmed.
- FTC Endorsement Guides, 16 CFR Part 255
- Google Search spam policies, link spam (`rel="sponsored"` for paid links)
- Inbound asks: Bill's billricestrategy.com Gmail, searched 2026-11-12

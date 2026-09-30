# Rental Desk: data collection and scraping methodology

Written September 30, 2026. Implementation baseline: Sites source commit `abb7e25af05aa6b660f47b22764f494b45cf9134`, imported into GitHub in commit `c6d3f1612c1972ea7facee021e4190d2f0d7b2de`.

## 1. What this system actually does

Rental Desk combines broad listing discovery, targeted public-source research, normalization, and an editable comparison database. It is a research tracker, not a live feed of verified rental inventory.

There are three separate activities:

| Activity | Current implementation |
|---|---|
| Bulk discovery | Historical ZIP-based Zillow research captured in JSON. The repository does not include a complete, executable collector or raw request/response archive that reproduces the original search. |
| Listing-page extraction | A bounded server-side HTML fetcher returns page text for human or agent review. It does not automatically extract structured rental fields. |
| Updating the tracker | Reviewed candidate records are saved through the editor or JSON import into D1. Seed-file changes require publishing the application; database edits do not. |

Do not describe the application as continuously scraping Zillow. No recurring collector or production Hermes worker is established by this repository. The existing research skill and handoff prompts describe work; their presence does not mean that work is running.

## 2. Authoritative files and historical snapshots

| File | Role |
|---|---|
| `data/listings.json` | Active application seed: 998 research leads at this baseline. |
| `data/searches.json` | Active coverage log: 29 ZIP searches and returned/total counts. |
| `data/due-diligence.json` | Separate reviews, issues, and news research for 12 properties. |
| `data/candidates.json` | Earlier 841-record snapshot; not the application's current seed. |
| `data/coverage.json` | Earlier 24-search coverage snapshot; not the active coverage log. |
| `lib/rentals.ts` | Candidate type, validation, availability logic, cost estimates, and scoring. |
| `app/api/extract/route.ts` | Bounded public HTML extraction endpoint. |
| `app/api/candidates/route.ts` | Seed/database merge and candidate writes. |
| `project-ops/skills/rental-research/SKILL.md` | Existing instructions for producing bounded evidence packets. |

Counts describe checked-in data, not a fresh census of available homes or a count of all saved production records. Earlier audits contain intermediate counts; use the active files and implementation when those differ from historical prose.

## 3. Discovery: wide coverage before expensive verification

The documented initial search used entire-unit rentals with at least two bedrooms, at least 1.5 bathrooms, advertised rent up to $2,200, and a September 23, 2026 availability filter. It covered Tempe and Chandler plus surrounding parts of Mesa, Gilbert, Scottsdale, Ahwatukee, and South Mountain.

The active ZIP inventory is:

```text
85224 85282 85283 85284 85281 85226 85225 85248 85249 85286
85202 85210 85201 85203 85233 85296 85251 85257
85044 85048 85045 85040 85041 85042
85288 85204 85234 85295 85250
```

Each of the 29 saved ZIP searches reports equal returned and total matching counts, below the documented 100-result cap. That supports completeness within those recorded queries, not completeness across the rental market. Broader amenity searches hit a cap, so absence from those results is not evidence that an amenity is absent.

The repository preserves normalized outputs and an audit trail, but not enough original collector implementation to specify the exact initial API calls, pagination, or transport. A replacement collector must document its own authorized data-access method rather than inventing a reproduction command.

For a new discovery run, record the query geography, filters, desired date, timestamp, returned count, advertised total, pagination/cap status, and access failures. The current coverage JSON only stores ZIP and counts; fuller run metadata is a recommended extension.

## 4. Source selection and identity matching

Use listing searches to discover leads, then research the strongest candidates against current public sources:

1. Property-manager or community pages for exact-unit availability and current terms.
2. Published fee guides and rental criteria, with evidence linking the manager to the property.
3. Listing portals for advertised prices, unit attributes, and cross-checks.
4. Dated resident reviews for attributed experiences and allegations.
5. Credible news and official records for reported events and documented outcomes.

Search snippets are leads. If the underlying page cannot be inspected, label that limitation. A snippet saying “available now” must not override a current page saying “off market.” Record both claims when they conflict.

Match property name, street address, and unit identifier before transferring facts. Company-wide ratings are not property ratings. A community's starting rent, washer/dryer advertisement, and availability may refer to three different units.

Use a stable source ID to deduplicate repeated results from the same source. Address/unit matching is still needed across portals and between community records and individual apartments. Do not merge distinct units merely because they share an address. Source-ID uniqueness alone does not eliminate community/unit overlap.

## 5. How the built-in extractor works

The UI submits a URL to `POST /api/extract`. The endpoint:

1. Rejects a supplied request Origin that differs from the application origin.
2. Accepts HTTPS URLs only, with no explicit port or embedded username/password, on an exact hostname allowlist.
3. Fetches with redirects disabled, a 12-second timeout, and `RentalDesk/1.0` as its user agent.
4. Requires a successful response with an HTML content type.
5. Stops when the downloaded body exceeds 1,500,000 bytes.
6. Extracts a title, removes script/style blocks and HTML tags, collapses whitespace, and returns at most 30,000 characters of text.

The exact allowlist at this baseline is:

```text
onewayhomes.managebuilding.com
www.sonotempe.com
www.sentrytempe.com
rent.brookfieldproperties.com
www.transcitypm.com
www.rosenbaumrealtygroup.com
www.zillow.com
www.apartments.com
www.forrent.com
www.realtor.com
www.redfin.com
```

An allowlisted hostname is not a guarantee that extraction will work. Redirects, bot screening, non-HTML responses, and JavaScript-rendered content can prevent useful results. This is simple HTML-to-text cleanup, not a browser renderer or a robust semantic parser; layout and some meaningful structure are lost.

“Review as new candidate” copies the URL and up to 20,000 characters of text into a draft's notes. It does **not** infer rent, beds, dates, or fees. Those fields still need review and entry. Pasted text is a fallback when content is legitimately available to the user. Do not bypass access restrictions or interpret a blocked request as an unavailable rental.

## 6. Normalize facts without manufacturing certainty

| Field or issue | Rule |
|---|---|
| Bedrooms/bathrooms | Keep numeric values; calculate full baths plus half baths × 0.5 when those components are available. |
| Rent | Distinguish whole-unit rent from per-bedroom rent and community “from” pricing. |
| Monthly fees | Add known mandatory fixed charges only once. `monthly` may be only a known subtotal. |
| Fee completeness | `feesKnown: false` means budget compliance is unresolved, even if the subtotal fits. |
| Unknown numeric charges | Preserve `null`; use zero only when a source supports zero. |
| Amenities | Preserve Unknown, Listed, Select units, Confirmed, or No as appropriate. |
| Ground floor | Do not infer it from an apartment number or a single-story search result. |
| Coordinates | Use supported coordinates and disclose community-level locations; do not invent precise unit locations. |
| Screening | A published threshold is not approval. Link policy to the actual manager/property before assigning it. |
| Pets | Unknown does not mean prohibited. Pet restrictions do not determine assistance-animal accommodation. |
| Provenance | Preserve source URL, check date, applicability, and a concise statement of what the source actually supports. |

Seven seed records are flagged for price review, including anomalously low or by-bedroom pricing. Forty-six have known monthly totals above $2,200. Retaining these records preserves evidence; default filtering keeps them out of ordinary results.

## 7. Availability and move-in dates

The September 30 change adds an optional candidate `moveInDate` in `YYYY-MM-DD` format and a browser-local desired date. Existing exact `Advertised YYYY-MM-DD` values supply a fallback date when the optional field is absent. Unknown dates remain visibly unknown.

Current behavior is important when researching updates:

| Evidence | Current readiness behavior |
|---|---|
| Explicit move-in date or advertised exact date | Eligible by date when it is on or before the desired date; otherwise Not ready. |
| Historical search-filter match or “Confirmed by manager” without a date | Passes for September 23 or later; earlier targets need verification. |
| “Advertised NOW” | Passes when its recorded check date is on or before the desired date. |
| “Not ready by deadline” without an exact date | Not ready through the old deadline; later targets need verification. |
| Other unknown/conflicting text | Needs verification. |

This is apparent availability, not a freshness guarantee. Changing the desired date does not rerun a search, and stale positive evidence does not automatically expire. The implementation currently evaluates an exact date before conflicting availability text. A reviewer must reconcile contradictions before saving; do not leave a stale exact date attached to newly discovered unavailability and assume the label will override it.

The desired date defaults to the old September 23 target until changed and is saved in the browser, not the shared database. A future external worker must receive the desired date explicitly. Older handoff documents still refer to the original deadline and Windows checkout path; do not treat them as the current runtime configuration.

## 8. Costs and ranking are derived, not scraped facts

The move-in scenario adds one full month of the known monthly total, security, two adult application fees, administration, and other upfront charges. When unknown, the model uses security of 1–1.5 times base rent, $75 per adult application, $250 administration, and $0–200 other upfront. A documented deposit factor can replace the default upper factor.

These are planning assumptions, not quotes or guaranteed upper bounds. Utilities, insurance, setup charges, and other unresolved items can add costs. Check whether a holding/application deposit is credited before counting it separately. Do not deduct an unverified concession from recurring rent. Pet-cost treatment depends on the scenario's accommodation assumption and still needs confirmation.

Readiness is a filter, not score points. Default weights are credit 24, price 23, location 23, laundry 10, floor 10, garage 4, upfront 4, and detached home 2. Unknown features earn no feature points. The score ranks fit under those assumptions; it is not an approval probability. The estimated upfront ceiling filter is optional and off by default.

## 9. Safe integration into the tracker

`GET /api/candidates` loads the seed and replaces matching IDs with saved D1 payloads. Saved records are **full-row overrides**, not field-level patches. A seed refresh can therefore be hidden by an older saved row.

Before updating an existing candidate:

1. Read the latest merged record, not just the seed.
2. Prepare an old/new field comparison with supporting evidence.
3. Preserve manual notes, workflow status, and unrelated verified fields.
4. Resolve contradictory dates, amounts, and unit identities.
5. Validate the complete replacement record and save it.
6. Reload and confirm the intended result.

The import UI accepts a JSON **array of complete candidates**, up to 1,000 records, with a 2 MB file limit. It is not a partial-patch importer. “Validate & save imported candidates” writes after structural validation; there is no per-row diff/approval screen. Review changes before pressing it. Validation checks basic types, numeric constraints, links, coordinate bounds, and dates; it does not verify factual truth or fully constrain every status label.

“Export results” exports the current filtered results. It is not a guaranteed complete database backup. Preserve a complete authoritative snapshot before bulk updates. There is no version-conflict guard in the current write API, so use one integration writer to avoid silent overwrites.

## 10. A lower-cost workflow for Hermes or another worker

This section is a proposed operating pattern, not an installed automation. Reuse the existing research skill and task contracts instead of asking a worker to explore indefinitely.

- **Coordinator:** supplies candidate IDs, exact URLs, desired date, fields to verify, and a bounded batch.
- **Scripts:** fetch permitted sources, cache responses, detect relevant changes, match stable IDs, and validate arithmetic/schema.
- **Small model:** converts changed source text into an evidence packet; it does not directly replace production records.
- **Reviewer/integrator:** resolves uncertainty and merges supported changes into current records.

Keep refreshing known listings separate from discovering new ones. Prioritize shortlisted or stale high-value leads. Hash relevant content so unchanged pages do not need repeated model extraction. Caching, content hashing, field-level merge protection, and automated scheduling are not implemented in the current extractor.

The existing research skill expects a task-scoped packet containing `taskId`, `checkedAt`, and `properties`. Each property has `candidateId`, `address`, `units`, `findings`, `unknowns`, and `proposedChanges`. Findings carry `claim`, `sourceUrl`, `sourceDate`, `evidenceType`, and `confidence`; evidence types distinguish listings, manager policies, resident allegations, news reports, and official records. Units include unit identity, beds, baths, base rent, mandatory monthly fees, available date, and source URL.

This richer research packet is **not** the candidate-import schema. Convert it only after review. Preserve conflicting claims rather than letting the model choose silently. Confidence wording is not a substitute for source evidence.

Record blocked access and stop bounded failed attempts. Do not contact landlords, submit applications, start paid workloads, or enable recurring runs under a routine research task. External-agent authentication and direct production write access have not been established. Existing handoff policy requires qualifying a new receiving runtime before production research; no cheaper-model performance or cost result has been demonstrated.

## 11. Validation and reproducibility

With project dependencies installed, useful local checks are:

```sh
node scripts/check-rentals.mjs
node scripts/check-pet-filter.mjs
node scripts/check-areas.mjs
node project-ops/check-kit.mjs
node node_modules/typescript/bin/tsc --noEmit
```

These check data/calculation behavior, sparse pet-policy handling, geometry, handoff structure, and types. Passing does not establish current availability. `scripts/check-api.mjs` writes an archived test row to a local preview; never retarget it to production.

For each research run, preserve its inputs, timestamps, evidence, proposed changes, rejected matches, access failures, validation result, and integration outcome. Report “fetched,” “reviewed,” “saved,” and “published” separately. A downloaded page is not a verified fact; an evidence packet is not a database update; a repository commit is not a deployed Site.

## Source references

This guide documents repository evidence, not a new live rental search:

- [Requirements and known implementation gaps](REQUIREMENTS.md)
- [Historical discovery audit](AUDIT-2026-09-18.md)
- [Research and implementation work log](WORK_LOG.md)
- [Candidate logic](../lib/rentals.ts)
- [Extractor](../app/api/extract/route.ts)
- [Candidate API](../app/api/candidates/route.ts)
- [Tracker UI and import flow](../app/RentalDesk.tsx)
- [Existing research skill](../project-ops/skills/rental-research/SKILL.md)
- [Worker policy](../project-ops/POLICY.md)
- [Handoff runbook](../project-ops/RUNBOOK.md)

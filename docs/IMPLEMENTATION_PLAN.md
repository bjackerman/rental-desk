# Implementation plan and status

## Completed before audit

- Zillow integration found and queried using structured rental filters.
- Initial 2-ZIP search preserved under ../research; superseded by September 23 searches.
- 29 ZIP searches collected, each below connector cap; source JSON retained.
- Normalized seed with fee-inclusion handling, half-bath arithmetic and source-ID deduplication.
- Targeted official-source verification for Arches, Sono, Sentry, Lemon Tree #55 and Village Way #1.
- Sites project registered private; scaffold, D1 schema, routes and initial scoring functions written.

## Initial implementation sequence

1. Audit and document requirements, gaps, estimation semantics and delivery acceptance.
2. Complete table, filters, map, details/edit, manual add and reviewable source extraction/import.
3. Durable D1 overrides merged with versioned research seed; keep failed writes visible.
4. Generate schema migration; test costs, score boundaries, data validation, persistence, extraction failure and build.
5. Open meaningful local preview, then package/push/publish private Site and confirm terminal success.
6. Notify user of initial completion with limitations and useful first leads.
7. Continue discovery and unit-specific evidence gathering, especially 600-credit policies, actual ground-floor W/D units and September 23 readiness. Update tracker and audit log with new verified facts.

## Score

Readiness is a hard eligibility gate. Default weights total 100: price 23, location 23, credit 24, laundry 10, ground floor 10, garage 4, upfront 4, detached home 2. User can edit weights. Score normalized to 100; unknown gets zero feature points. Location uses ZIP tier approximation: 85224/85282/85283/85284 strongest, 85226/85202/85210 next, other Tempe/Chandler next. Does not rate demographics or resident composition. Detached preference is represented by a type filter and score component.

## Cost model

Full first month + listed fixed monthly fees once + known security (otherwise 1x to 1.5x base, or documented ceiling) + 2 x application fee (unknown assumed $75/person) + administration (unknown $250) + other upfront (unknown $0–200). Variable utility/setup/insurance and unresolved monthly fees can add more; the range is a planning scenario, not an upper bound. Pet charges excluded only in an explicitly labeled accommodation-approved scenario pending acceptance.

## Extraction

HTTPS only, explicit public-host allowlist, redirects rejected, 12-second timeout and 1.5MB cap. Extract text to review; no automated applications, login or challenge bypass. Pasted text and manual records cover unsupported sites. Add additional source adapters only when evidenced and useful.

## Delivery status

Steps 1–6 complete: initial private publication succeeded and user notified. Step 7 continued with an additional unit and two stale-listing exclusions; evidence limitations remain explicit. Research is a September 18 snapshot, not a claim of exhaustive live inventory or continuous monitoring. Future work prioritizes manager-confirmed handover, unit-specific credit and all-in fee quotes.

## Updated ranking — September 18

Readiness is a source-based gate: a Zillow September 23 filtered result, advertised NOW, an advertised date on/before September 23, or manager confirmation enters the default Appears available view. Unknown and conflicting availability remain in Needs verification; explicit late/unavailable listings remain in Not ready. Manager contact is not required to pass this initial research gate. The same gate applies to table and map. No readiness points; changing weights cannot bypass it. Research scores are labeled potential fit. Defaults total 100: credit 24, price 23, location 23, laundry 10, floor 10, garage 4, upfront 4, detached 2. Price and location are equal (interpreting the user wording). Price utility is linear from $1,000 (full points) to $2,200 (zero), clamped at endpoints. Other feature evidence curves remain as documented in the interface. Unknown credit earns zero, conditional policy half, confirmed fit full; known disqualification is excluded.

## September 19 clarification and research workflow

Source-based apparent availability is sufficient for initial ranking; it is not a guarantee of handover or applicant approval. Grouped communities require later unit selection. Preserve the 100-point priority weights. Next review the highest-ranked properties for dated resident-review themes, documented property issues and relevant news; distinguish allegations from verified events, match names to addresses, and never treat no search result as a clean record. Save links, check dates and limitations with each result. Keep WORK_LOG.md current at milestones and before interruption or handoff.

## Continued research checkpoint — September 19
Twelve property reports now authored (first four plus eight from the queued pass). Reviews and local news are separate from the preference score. Halston fee estimate corrected using published two-bedroom package. Remaining work: exact-unit availability/fees/screening, repair-resolution checks for Sentry and 909 West, broader property review coverage and direct official code/court searches where warranted. See WORK_LOG.md for latest publication outcome and recovery state.

## Long-term operation plan
Canonical contracts: ../project-ops/BACKLOG.json. Bootstrap: ../project-ops/START-HERE.md. H00 qualification precedes R01 evidence and I01 integration. R02 repair-resolution also depends on H00. O01 external runtime remains blocked on profile/provider/model qualification. Implementation gaps remain explicit in requirements; no scheduler or external worker has started.

M01: geographic rectangles implemented in app/MapView.tsx and lib/areas.ts, with shared filtering in RentalDesk. Dedicated checks cover boundaries, normalization, union/exclusion precedence, missing coordinates and storage round-trip. TypeScript/build/browser validation and release outcome recorded in WORK_LOG.

M02: replace scalar property type state with selected type array, render fieldset/legend checkboxes, reset selection and pagination, retain shared predicate. Add preferred-feature explanation; check TypeScript/build and local UI combinations.

M03: fix both pet dropdown and checkbox predicates/labels; expose coverage and assistance-animal distinction. Validate real-data retention and explicit-No exclusion; build and publish.

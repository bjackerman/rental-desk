# Rental Desk requirements

Updated 2026-09-19. User deadline: Wednesday 2026-09-23, America/Phoenix.

## Search and household

- Move ASAP; unit ready and keys available no later than September 23. Lease length not specified; do not exclude by term, display any known term.
- All rental types, entire units only. Minimum 2 bedrooms and 1.5 bathrooms are mandatory.
- Monthly ceiling $2,200 including mandatory fixed fees. Display variable utilities, insurance, optional parking, and unresolved fees separately. An unknown fee is not zero and does not establish budget compliance.
- Upfront strictly below $5,000; prefer around $3,000. Security at most 1.5 times rent. Include first full month as conservative comparison, security, two application fees, administration, holding deposits, other fees, utility setup and insurance where known. Do not double count credited holding deposits. Concessions need documented timing; do not reduce regular monthly cost using an unconfirmed promotion.
- Two adult applicants, approximate credit 600 and combined gross income $8,000/month. No evictions, landlord debt, bankruptcies, or guarantor reported. These are screening inputs, not approval evidence. No applications or messages are authorized.
- Strong preferences: ground floor, installed in-unit washer/dryer. Garage optional, detached acceptable. Detached home preferred. Pet-friendly preferred. Brutus paperwork is ready; accommodation acceptance and fee treatment must be confirmed, no medical documents stored.
- Search all Tempe and Chandler, south Scottsdale, west Mesa, west Gilbert, Ahwatukee and South Mountain. Prefer corridor between 85282 and 85224. ZIPs are search coverage approximations, not exact neighborhood boundaries. Retain edge-area leads but label and allow filtering.

## Product

1. Durable candidate table; searchable names/addresses, city, ZIP, type, price, monthly fee completeness, upfront, amenities, credit policy, availability, workflow status and evidence.
2. Sort by price, estimated upfront, and transparent adjustable aggregate score. Unknown facts receive no verified-feature credit; score is not approval probability. Approximate location preference must be explained.
3. Map uses actual source coordinates; do not fabricate precise locations. Display unmapped count; allow manual coordinates. Table and map share filters.
4. Preserve listing/community distinction, unit counts, starting prices, dated source links and specific-unit uncertainty. Deduplicate by source ID and inspect address matches.
5. Add and edit manual candidates, save notes/status, JSON import/export, extract public listing text from supported domains; paste text fallback for blocked or unsupported sources. Imports staged for review before save. Do not pretend arbitrary pages can be scraped.
6. Show component move-in estimates and assumptions. Do not treat modeled high amount as guaranteed quote. Allow real quote fields to replace estimates.
7. Private hosted tracker with D1 persistence. Do not store applicant records, income proofs, credit reports or animal documentation. No external outreach, application, payment or account changes.
8. Search coverage log including per-query totals, returned counts, dates, caps, evidence depth and gaps. Snapshot is not an exhaustive guarantee of every live unit.

## Acceptance

Working table/map; filters alter both; useful candidate details and links; persistence survives reload; edit/import validation rejects malformed records; source extraction errors preserve draft; costs don't double-count known monthly fees; 1 full plus 1 half bath equals 1.5; known over-budget records retained but excluded by default; no false credit or ready-by claims; production build and private deployment confirmed. Initial completion notification precedes further discovery.

## Updated ranking — September 18

Readiness is a source-based gate: a Zillow September 23 filtered result, advertised NOW, an advertised date on/before September 23, or manager confirmation enters the default Appears available view. Unknown and conflicting availability remain in Needs verification; explicit late/unavailable listings remain in Not ready. Manager contact is not required to pass this initial research gate. The same gate applies to table and map. No readiness points; changing weights cannot bypass it. Research scores are labeled potential fit. Defaults total 100: credit 24, price 23, location 23, laundry 10, floor 10, garage 4, upfront 4, detached 2. Price and location are equal (interpreting the user wording). Price utility is linear from $1,000 (full points) to $2,200 (zero), clamped at endpoints. Other feature evidence curves remain as documented in the interface. Unknown credit earns zero, conditional policy half, confirmed fit full; known disqualification is excluded.

## September 19 clarification and research workflow

Source-based apparent availability is sufficient for initial ranking; it is not a guarantee of handover or applicant approval. Grouped communities require later unit selection. Preserve the 100-point priority weights. Next review the highest-ranked properties for dated resident-review themes, documented property issues and relevant news; distinguish allegations from verified events, match names to addresses, and never treat no search result as a clean record. Save links, check dates and limitations with each result. Keep WORK_LOG.md current at milestones and before interruption or handoff.

## Evidence-quality rules refined September 19

Distinguish company-wide ratings from property ratings and selected highest-rated subsets from full review populations. Carry dated management changes and unresolved historical-news outcomes in summaries. Historical damage does not automatically disqualify current units; request unit/building clearance evidence. Apply newly found mandatory cost items to estimates with source and applicability caveats; preserve unknown fee completeness.

## Requirement audit and implementation coverage — handoff baseline

| Requirement | Evidence / implementation | Remaining limitation |
|---|---|---|
| Geography and whole-unit 2+ bed / 1.5+ bath | 29 ZIP snapshots; default table filters | ZIP boundaries approximate; by-bed anomaly review and community overlap remain |
| Apparent readiness by September 23 | lib/rentals.ts readiness; table/map gate | September 18 source snapshot; no auto refresh; date hardcoded |
| Monthly <= $2200 including fixed fees | known subtotal filter | Unknown charges prevent guaranteed budget compliance; eligibility-restricted listings need unit review |
| Upfront < $5000; security <=1.5x | cost scenarios, optional upfront filter; known deposit guard | Upfront filter is OFF by default; unknown security/fees are assumptions, not accepted terms |
| Credit roughly600 / household8000 | evidence labels and scoring | No household approval confirmed; manager criteria need exact-unit linkage |
| W/D, ground floor, garage, detached | filters and weighted evidence | Floor needs confirmation, listed features may be community-level; weights reset on reload |
| Table/map and manual edits | RentalDesk, D1 API and existing validation | Saved full-row overrides can mask later seed changes |
| Source scraping/import | allowlisted HTML extraction + text review; JSON validation | JSON Validate & save directly persists, no per-row diff/preview; staged-review requirement incomplete |
| Reviews/issues/news | 12 reports in due-diligence.json | Most properties unresearched; official case resolution and code/court checks incomplete |
| Recoverable handoff | project-ops kit, task receipts and work log | External receiving runtime not qualified; no recurring execution or budget |

Acceptance here is a target, not a declaration every row is complete. Open gaps enter project-ops/BACKLOG.json. Existing audience is restricted but includes an invited viewer; preserve current access rather than assuming owner-only. No application/outreach authority is granted. Unknown lease term, exact screening model and utility totals remain research questions. Historical rental-cmd at D:/hermes/rental-cmd is a different application; do not use its SQLite commands here.

## Geographic rectangles — September 20
Users can draw include/exclude rectangles with two opposite-corner clicks, or enter numeric coordinates. Include regions combine as a union; exclusions take precedence, including edges. Both table and map use the same predicate and other filters remain active. Any active rectangle hides records without coordinates; no rectangles restores ordinary behavior. Boxes can be removed individually, cleared, or cleared via Reset filters; drawing cancels with Escape/button. Browser-local persistence only, not shared/D1 sync. Initial fit and explicit Fit results avoid map recentering during drawing.

## Property type multi-select — September 20
Property types use an accessible checkbox list. Selected types combine with OR; no selected types means all types. Shared table/map/export filter and reset apply. Preferred features remains an AND filter (dropdown plus every checked feature), distinct from score weights; explain evidence thresholds in the UI.

M03 correction: Pet preference must retain unknown/select-unit policies, exclude only explicit No, disclose missing-data counts, and never equate pet restrictions with assistance-animal eligibility. Supersedes M02 strict pet evidence rule.

# Rental Desk work log and recovery checkpoint

## Current recovery state
LIVE: source-based availability gate, 12 property reviews/news reports, and Halston $1699 modeled subtotal. Deployment succeeded 2026-09-19T18:46:34Z; version 5; deployment appgdep_6aaed8820930819187daf0e219f1fcd8; source 2cb7786dc135e81ba8ad03a9991b801dac281dcf. Tests (998 records and 12 report links), TypeScript and build passed. No build/deployment running. Handoff kit prepared and fresh Codex cold-start trial passed (project-ops/receipts/H00.json). Next: claim R01 exact-unit evidence, then I01 integration; R02 handles Sentry/909 repair resolution. Hermes/Ollama not qualified or running. Earlier pending entries below are historical.

## 2026-09-19 — resumed after interruption
- Live publication still uses overly strict manager-confirmed gate (version 3); correction exists locally and is not yet published.
- Updated source gate accepts dated Zillow search-filter results and advertised dates through September 23; unknown/conflicting and late sources remain separate. 944 of 998 seed records pass source availability and price screening. Community records are grouped leads.
- Updated requirements/implementation plan; weights unchanged.
- Ranking/data checks passed locally; TypeScript/build and publication pending.
- Review/news research in progress for Omnia at Baseline, Avana Tempe, Sono Tempe, 505 West. Resident allegations require attribution; irrelevant name/address matches rejected.
- Next: store review evidence, validate/build, push/package/deploy existing site, record terminal deployment outcome.
- Site: https://east-valley-rental-desk.bjackerman.chatgpt.site ; project appgprj_6aad596cf96881918dd3960d28eec603.
- Windows npm shim and bash packager have failed previously. Working fallback: node scripts/run-framework.mjs build with RAYON_NUM_THREADS=2; native tar packages dist after success. Credentials only in tool memory; renew through native Sites tool if needed.
- No outreach/applications authorized. No background monitor active.

## Research saved before build
- data/due-diligence.json stores four property-matched reviews/news summaries, source links, check date, uncertainties and follow-up questions. UI adds Reviews & issues and candidate detail sections.
- ABC15 historical consumer report explicitly names 505 West insurance fees; no current fee or legal conclusion inferred. No matched local-news item located for other three in this limited pass; AZCentral robots block recorded. No court/code checks completed.
- Availability tests and TypeScript passed before review UI changes. Build and final TypeScript pending.

## Validation checkpoint
- September 19: final TypeScript check, all 998 data/ranking assertions, source-availability boundary cases and production build passed.
- Publishing corrected source gate and four reports next. Remaining review queue: Sofia, Willowcreek, Aventerra, Riviera Park, Sentry, Arches, Halston and 909 West. No representation of completed due diligence on the other leads.

## Continued pass — in progress
- Researching Sofia, Willowcreek, Aventerra, Riviera Park, Sentry, Arches, Halston and 909 West. Source findings not yet published.
- Important evidence limits: RentCafe Riviera rating is COMPANY-wide, not a property score; Zumper explicitly shows highest-rated subsets. Keep those biases visible. No scores changed from review allegations.

## Second research pass saved
- Eight additional reports saved; 12 properties total. Matched late-2025 Sentry storm damage/displacement and July-2024 909 West A/C inspection reporting. Current resolution remains unverified.
- Halston subtotal updated from $1399 to $1699 with published $300 two-bedroom package; fee completeness remains false, applicability caveat visible.
- Riviera company rating and selected review samples explicitly distinguished. Texas Halston incident rejected. No review-based score penalties added.
- Next: tests/build, publication, record terminal state. Direct code/court files still unsearched; the next substantive work is exact-unit verification for the strongest affordable leads and following up historical repairs.

## Completed second research publication
Eight queued property reports published, 12 total. Requirements and implementation plan updated. No new outreach, no background monitoring. Current incident-resolution and direct official record gaps remain clearly labeled.

## Handoff-kit preparation
Created project-ops kit, role prompts, research skill, runbook and missing-input fixture. Requirements now distinguish implementation gaps (import preview, saved override reconciliation, optional upfront filter, ephemeral weights) from completed behavior. Hermes CLI inspected read-only; no provider/model qualified. Fresh Codex H00 trial has no chat history. Trial exposed missing pre-dispatch canonical claim and exFAT safe.directory guidance; claim recorded late with explicit note and runbook corrected. Checker initial future-output assumption corrected before trial.

## Handoff acceptance
Fresh agent with no chat history produced H00 artifacts and passed positive/missing-input cases; coordinator independently reran checks and accepted. Seven contracts now cover research, integration, runtime qualification and audited implementation gaps. R01 is ready, not dispatched. Documentation/kit-only change; live version5 unchanged, no app rebuild/deployment needed. Model ID and usage not exposed; do not claim cheaper-model verification. No scheduler or production worker started.

## September 20 — M01 claimed
Implementing two-corner include/exclude rectangles. Boxes apply to both table/map; include areas union, excludes win, unmapped hidden only while boxes active. Browser-local persistence, per-box remove, clear and cancel. No source inventory mutation. Validation/publication pending.

M01 implementation checkpoint: rectangle helper and modular MapView added; shared table/map filtering, local persistence, coordinate alternative, cancel/clear/remove. Geometry tests passed; TypeScript/build running. Browser trial and deployment pending.

M01 validation: area logic checks, TypeScript and production build passed. Local browser QA passed: drawn include yielded 406 results; coordinate include yielded 309; reload retained area and table count 309; identical exclusion yielded 0; removing exclusion restored 309; Reset filters/Clear all areas restored 944. Escape canceled drawing. Existing local archived validation row accounts for 999 local vs 998 seed records. No production data mutation. Publishing pending.

M01 complete: source 4e44707c2dfa3b4dd5400a6514b690a4846d8193 pushed; archive validated; Sites version 6 deployed successfully, deployment appgdep_6aafe841ca988191951b2edbff01bfa5 at 2026-09-20T14:06:02Z. Audience preserved. Requirements and implementation plan updated. Next research task remains R01; no scheduled monitor.

M02 in progress: property-type multi-select and explanation of preferred-feature filtering. No candidate records or score weights changed.

M02 validation passed: TypeScript, production build, handoff kit. Browser checked detached home + condo simultaneously (277 results) and Reset filters (944, both unchecked). All seven seed property types represented. Publishing pending.

M02 complete: deployed version 7 successfully at 2026-09-20T14:18:40Z; source 26d05f8bb30d26d28ea0910d852b6324346de99c; deployment appgdep_6aafeb383dd881918362515485f94dde. Audience preserved.

M03 urgent correction: 994/998 seed pet policies are Unknown; only four Listed. Prior strict pet filter hid viable leads. Fix both controls, disclose coverage. Lesson: test filters against real missing-data distributions and user accommodation needs, not only control mechanics.

M03 validation: TypeScript passed; scripts/check-pet-filter.mjs passes sparse-data retention, explicit-No and equivalent dropdown/checkbox behavior. No candidate facts changed; unknown remains unknown.

M03 complete: production build and regression check passed. Published version 8, source 7b71ea1185a4aa7390e14c9203f64dee89c40167, deployment appgdep_6aafecbe19f481919a4e19430cd57938 succeeded 2026-09-20T14:25:10Z. No browser interaction retest claimed for this urgent patch.

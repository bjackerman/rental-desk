# Windows operation and recovery
Run from D:/rent/tracker. Node >=22.13 required; existing dependencies/lockfile preserved. These commands are project-specific and were observed working unless labeled otherwise.

Read-only checks:
~~~powershell
node project-ops/check-kit.mjs
node scripts/check-rentals.mjs
node node_modules/typescript/bin/tsc --noEmit
~~~
Build after app/data changes:
~~~powershell
$env:RAYON_NUM_THREADS='2'
node scripts/run-framework.mjs build
~~~
Local preview: node scripts/run-framework.mjs dev (port5173); stop this foreground process with Ctrl+C. Needs local DB binding/migration; existing .sites-runtime and .wrangler/state are machine-local, not portable backups. node scripts/check-api.mjs writes an ARCHIVED local test row at localhost5173 only; never retarget it to production. Previously exercised, not required for documentation-only edits.
Dependencies if missing: node 'C:/Program Files/nodejs/node_modules/npm/bin/npm-cli.js' run install:ci (verify path). Do not upgrade dependencies routinely. Windows npm shim and Bash package helper have previously failed; keep failure logs. Do not stop unrelated processes to free resources.
Publication: coordinator reads installed sites-building/sites-hosting skills, gets existing Site/audience, refreshes execution profile, builds, commits/pushes exact source using ephemeral per-command auth, obtains full SHA after successful push, packages dist (including .openai migration metadata), saves version and deploys with existing audience. See STATE for identity. Do not put credentials in files/remotes. If helper fails as previously observed, validated native tar packaging was used. Migrations already applied must not be edited. Check terminal deployment result; unknown results require read-before-retry. Only app/data changes require publication; this handoff kit alone does not.
Rollback: coordinator redeploys a known saved version through Sites; does not roll back D1 contents. Before schema/data changes export/reconcile saved records through supported UI/API. Existing app has filtered Export results, not a guaranteed full D1 backup; document completeness and never treat a seed export as a saved-data backup. No backup/migration restoration has been tested.
Recovery: read WORK_LOG/current STATE and git status; inspect receipts/side effects before resuming. Preserve tsconfig.tsbuildinfo generated change. One writer only. At deadline rollover, ask owner to establish new date before more date-dependent research. No process runs merely because prompts exist.
Hermes: installed executable discovered; help is read-only. Target profile, provider/model, authentication and cost basis are unverified. See runtime receipt for actual version/help. Do not run a gateway, change global defaults or invent an importable config. Target qualification must run H00 and return receipt before any production worker dispatch.


Git on this exFAT checkout: use git -c safe.directory=D:/rent/tracker status --short and the same per-command setting for other git operations. Do not change global Git safety configuration. Workers may create only their designated output/receipt directories when absent.

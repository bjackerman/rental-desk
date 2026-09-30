# Rental Desk: start here
Checkout: D:/rent/tracker. Mission: help the household find a whole rental by September 23, 2026, using evidence rather than assumed eligibility.
Read in order: ../docs/REQUIREMENTS.md, STATE.md, POLICY.md, BACKLOG.json, ARCHITECTURE.md, RUNBOOK.md, then the assigned prompt. Chat history is not required. No AGENTS.md was found in D:/rent at preparation; check again on arrival.
Canonical requirements live in docs/REQUIREMENTS.md; project-ops is operational guidance, not a competing requirements source. docs/WORK_LOG.md is the chronological recovery log. BACKLOG.json is canonical task state; only the coordinator edits it.
Bootstrap: run node project-ops/check-kit.mjs and node scripts/check-rentals.mjs from the checkout. Read git status before edits. Do not erase the preexisting generated tsconfig.tsbuildinfo change.
H00 qualification has passed in a fresh Codex context; receipts document the scope. Current first production task is R01. A new receiving runtime must repeat the H00 contract under a new dated task/receipt before production dispatch. If September 23 has passed, stop deadline-dependent research and ask the owner for the new deadline; documentation and read-only audit can continue.
Exact new-agent launch prompt:
Continue Rental Desk at D:/rent/tracker. Read project-ops/START-HERE.md and linked current state, policy, backlog and runbook. Reconcile artifacts with state. Execute exactly one highest-priority ready task with satisfied dependencies, using project-ops/prompts/WORKER.md. Write the required receipt; do not claim integration, deployment, scheduling or model qualification without observed evidence. Checkpoint partial work and identify the next action. Do not contact landlords or submit applications.
Stop after one task, unresolved missing inputs, two failed repair attempts, or a requirement conflict. Report to the project owner in the originating Codex task. No recurring execution is enabled.


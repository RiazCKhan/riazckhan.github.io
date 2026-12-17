# Patterns

Rules we follow from now on. Each one was promoted from `friction-log.md` after the same friction happened twice. Agents must follow these.

To add a pattern: give it the next number, link the friction entries it came from, and keep the rule to one or two sentences.

---

## P1 · Glossary first, one name per idea, one meaning per label
New terms go into `docs/spec/00-glossary.md` **before** they are used in any other file. Each idea has exactly one name; if you find two, pick one and rename everywhere. Labels follow the same rule: a label such as D3 or P1 means one thing across all files, so check a letter isn't already in use before numbering a new list. The glossary holds meanings only: no decision IDs, values or rules (those live in `decisions.md` and the specs, D34).
*From: "One idea, two names" (2026-12-04), "Two files used the same P labels" (2026-12-06), "Glossary cluttered with decision IDs" (2026-12-06; found again by the sixth council, 2026-12-17)*

## P2 · One result per acceptance check
Each acceptance check tests **one** result, at a named size from the test matrix, with a named input (touch or mouse) and a `data-testid` selector. No vague words ("short", "fun", "freely") without a number.
*From: "Acceptance checks bundled several results" (earlier chat + 2026-12-04)*

## P3 · Write a rule once, refer to it everywhere else
A decision is written in full only in `decisions.md` (and its terms in the glossary). Spec files apply it and refer to its ID (e.g. "see D3") rather than restating it in their own words. When an agreed change alters a rule, update `decisions.md` first (with a Changes row), then the specs.
*From: "Rules split across files disagreed", "One idea, two names" (2026-12-04), "Handoff text drifted from the spec files" (2026-12-04), "A decision's wording fell behind an agreed change" (2026-12-16)*

## P4 · Decisions come with context, one question at a time
Present each decision as **background → the problem → options → a recommendation**, with a concrete step-by-step example when the situation is abstract. Ask one clearly marked question per message; don't tuck a follow-up into a message about something else.
*From: "Decisions asked without context", "Two questions in one message", "A decision was misunderstood (D6)" (2026-12-04)*

## P5 · Ask what matters before offering options
Before offering options, list what matters to the visitor and to Riaz. Include at least one option that questions the frame of the question, not only answers inside it.
*From: "Assumptions narrowed the options too early" (2026-12-04), "Riaz's ideas fell outside the offered options" (2026-12-06)*

## P6 · Prove a test can fail
Before trusting a new test, break the behaviour it checks (one change at a time) and confirm the test fails, then restore. A test that has never failed proves nothing. Prove it in every browser it runs in: a check can pass in one browser without testing anything.
*From: "Tests were trusted without proving they could fail" (2026-12-08); made a rule directly by Riaz.*

## P7 · Agree the first release before specifying features
Before specifying a feature in depth, check it is part of the agreed first release (D63) and matches the reference design. Anything else goes to "After the first release" in `docs/roadmap.md` with one line, not a spec.
*From: "A delight feature was scoped into the first release", "A second feature was scoped into the first release" (2026-12-08), "The spec process was too slow for the goal" (2026-12-15)*

## P8 · Check every way into a state
A check covers each way its state is reached: a direct load and a move through the router, and every starting window, including the one at `/`. A check that only loads pages directly doesn't test the router.
*From: "A Back bug the desktop checks missed", "Router-swapped elements skip CSS transitions" (2026-12-16)*

## P9 · Search everywhere after a change
After changing a value, name or rule, search `docs/`, `src/` and `tests/` for every way the old one is written, in the same commit; a fresh agent confirms before saying "none left".
*From: "A narrow search missed leftovers" (2026-12-06), "A spec value changed but the code didn't" (2026-12-15)*

## P10 · Every check has a proof
Before a section's pull request merges, list every check ID in the specs (including test titles built in loops) and confirm each has a row in a P6 table. A missing row blocks the merge; `npm run check:proofs` does this in CI.
*From: "Some checks had no recorded proof", "Proof rows were still missing after the last audit" (2026-12-16)*

## P11 · Check the result, not a text copy
When a check guards what a tool produces, check the real output (built pages, real workflow steps, rendered pixels), not a text pattern over the source or the CSS that asks for it.
*From: "A text-pattern check missed most of what it guarded", "A workflow check matched a comment" (2026-12-16)*

## P12 · Pin the settings a check depends on
Browsers and machines differ (Tab behaviour, reduced motion, time zone, fonts). A check that depends on one of these sets it explicitly (in `playwright.config.ts` or the test), and its proof runs in every browser and passes in CI, not only locally.
*From: "A keyboard check would have passed without testing anything" (2026-12-16), "A short animation was over before the check looked" (2026-12-17)*

## P13 · Check a new tool against every decision first
Before using a tool, package or library feature, check it against the decisions it could touch: what is stored (D11), the speed budget (D71), approved packages (D73), what is published (D70). A package counts as added when our code imports it, even if something else installed it.
*From: "A test build was trusted without checking every rule" (2026-12-15), "A package was used without Riaz's go" (2026-12-16)*

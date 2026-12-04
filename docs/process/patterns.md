# Patterns

Rules we follow from now on. Each one was promoted from `friction-log.md` after the same friction happened twice. Agents must follow these.

To add a pattern: give it the next number, link the friction entries it came from, and keep the rule to one or two sentences.

---

## P1 · Glossary first, one name per idea
New terms go into `docs/spec/00-glossary.md` **before** they are used in any other file. Each idea has exactly one name; if you find two, pick one and rename everywhere.
*From: "One idea, two names" (2026-12-04)*

## P2 · One result per acceptance check
Each acceptance check tests **one** result, at a named size from the test matrix, with a named input (touch or mouse) and a `data-testid` selector. No vague words ("short", "fun", "freely") without a number.
*From: "Acceptance checks bundled several results" (earlier chat + 2026-12-04)*

## P3 · Write a rule once, refer to it everywhere else
A decision is written in full only in `decisions.md` (and its terms in the glossary). Spec files apply it and refer to its ID (e.g. "see D3") rather than restating it in their own words.
*From: "Rules split across files disagreed", "One idea, two names" (2026-12-04)*

## P4 · Decisions come with context, one question at a time
Present each decision as **background → the problem → options → a recommendation**, with a concrete step-by-step example when the situation is abstract. Ask one clearly marked question per message; don't tuck a follow-up into a message about something else.
*From: "Decisions asked without context", "Two questions in one message", "A decision was misunderstood (D6)" (2026-12-04)*

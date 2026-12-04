# Friction log

Short notes on anything that slowed us down: confusion, rework, conflicts, wrong guesses. Humans and agents both add entries.

**How to use it**

- Add an entry whenever something causes friction. Keep it to 4 lines.
- At the end of each spec or feature, review the log (5 minutes):
  - Has anything happened **twice**? Promote it to `patterns.md` and mark the entries "→ P#".
  - Anything no longer relevant? Mark it "Closed".

**Entry format**

```
### YYYY-MM-DD · short title
- What happened:
- Why:
- What we changed:
- Status: Open | → P# | Closed
```

---

### 2026-12-04 · Handoff text drifted from the spec files
- What happened: decisions made in one chat were pasted into a new chat as a handoff. The spec files on disk didn't match it, and a glossary listed as "to write" was assumed to exist.
- Why: decisions lived in chat text, not in the repo.
- What we changed: created `docs/spec/decisions.md` as the one source of truth.
- Status: Open (first time)

### 2026-12-04 · One idea, two names
- What happened: "webview" and "full-screen mode" named the same thing; "spin" meant both one axis and any rotation; "lock button" vs "lock toggle"; "unlocked" vs "rotation mode".
- Why: new words were used in specs before being added to the glossary.
- What we changed: renamed everywhere; the glossary now comes first.
- Status: → P1

### 2026-12-04 · Acceptance checks bundled several results
- What happened: the council (twice: in the earlier chat and today) found checks like "no frame, no switcher, fills the screen, respects safe areas" in one line, with no size or selector.
- Why: checks were written as descriptions, not tests.
- What we changed: one result per check, with size, input and `data-testid`.
- Status: → P2

### 2026-12-04 · Rules split across files disagreed
- What happened: the framed-mode cutoff was in the handoff but "defined during build" in `01`, width-only in `02`, and missing from the glossary.
- Why: each file restated the rule in its own words.
- What we changed: rules live once (decisions log + glossary); spec files refer to the ID (e.g. "D3").
- Status: → P3 (same root cause as "One idea, two names")

### 2026-12-04 · Decisions asked without context
- What happened: decisions were listed as short questions, which felt disjointed and hard to answer; some needed re-explaining.
- Why: background and the problem behind each decision were left out.
- What we changed: each decision is presented with background → the problem → options → a recommendation, one at a time.
- Status: → P4

### 2026-12-04 · Two questions in one message
- What happened: a follow-up question was tucked into a message about something else and got missed; we had to restart a decision.
- Why: more than one open question per message.
- What we changed: ask one question at a time, clearly marked.
- Status: → P4

### 2026-12-04 · Assumptions narrowed the options too early
- What happened: small desktop windows were given only two options; Riaz spotted missing options. A bigger idea (apps opening in a window) then solved several edge cases at once.
- Why: options were drawn from the existing rule instead of the goal behind it.
- What we changed: before offering options, list the considerations first, then options.
- Status: Open (first time)

### 2026-12-04 · Web fetcher showed a stale copy of the live site
- What happened: after a push, the web-fetch tool showed the old COMP213 page, which looked like GitHub Pages wasn't publishing. The real site was fine.
- Why: the fetch tool caches pages for about 15 minutes.
- What we changed: check the live site in a real browser (the built-in browser), not the web-fetch tool.
- Status: Open (first time)

### 2026-12-04 · A decision was misunderstood (D6)
- What happened: "switching device while it's turned" was read as being about the visitor's real device and about visits, not the drawn device during one visit. It took two re-explanations, and D3 had to be restarted earlier for a similar reason.
- Why: the question used words ("device", "state") without a concrete step-by-step example.
- What we changed: walk through a numbered example ("1. you open the site, 2. you click…") and say which "device" is meant.
- Status: → P4

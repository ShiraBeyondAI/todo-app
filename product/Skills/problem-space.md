---
name: problem-space
description: Translate qualitative themes and quantitative signals into prioritized problem statements with evidence. Articulates unmet user needs in JTBD language, not solutions. Use after running the quantitative and qualitative feedback skills. Prepares material for PRD work.
---

# Problem Space Analysis Skill

## What this does
Reads the outputs of the quantitative and qualitative feedback skills and produces a problem-space report at `product/Feedback/problem-space-report.md`. Translates what users said into what they need. Outputs problem statements, not feature specs.

## Inputs
Both files must exist before running:
- `product/Feedback/qualitative-report.md` - themes with quotes and workarounds
- `product/Feedback/quantitative-report.md` - volumes and cross-tabs

If either is missing, stop and tell the user to run those skills first.

## Process

### 1. Read both reports
- Qualitative: themes, quotes, workarounds, language variants, sentiment
- Quantitative: volumes, rating trends, severity/status for tickets, returning users

### 2. Draft problem statements
For each top theme (aim for 5-7 problem statements):

A problem statement captures:
- **Who** has the problem (user type or scenario - not a persona name)
- **What** they're trying to accomplish (the job)
- **Why** it's a problem today (the blocker or friction)
- **Current behavior** (what they do today, including workarounds)

Use this shape:
> "{Who} cannot {accomplish what they're trying to do} because {current gap}. Today they {current behavior or workaround}."

Example:
> "Users who juggle multiple areas of life in TBD (work, home, side projects, clients) cannot focus on one area at a time because the app has no way to group or filter tasks by context. Today they invent workarounds like emoji prefixes, bracket tags in task names, or running multiple browser tabs."

### 3. Write the JTBD framing
For each problem, add a job-to-be-done sentence:
> "When I'm {situation}, I want to {motivation}, so I can {outcome}."

Example:
> "When I open my task list, I want to focus on just one area of my life at a time, so I can get into flow without the rest of my life crowding my attention."

### 4. Attach evidence
Under each problem statement:
- **Quantitative signal** - from the quant report (e.g. "41% of feedback touches this", "4 returning users with repeat mentions", "highest-volume theme")
- **User voice** - 2-3 quotes from the qual report, picked for variety (different phrasings)
- **Workarounds observed** - specific workarounds users invented, with feedback IDs

### 5. Rank problem statements
Order by a combined signal:
- Volume of feedback
- Severity (any related tickets flagged medium/high)
- Presence of workarounds (users caring enough to invent fixes)
- Returning users (same people keep raising it)

Don't invent a numerical score. Use judgment and explain the ranking logic in one short paragraph at the top of the ranked list.

### 6. Separate feature requests from problem statements
Themes that look like feature requests without a clearly identifiable underlying problem (e.g. "dark mode please", "keyboard shortcuts") can be acknowledged but don't need a full problem statement. Group them in a "Feature requests without a strong underlying problem" section with one line each.

### 7. Summary at the top
3-4 sentences:
- Number of problem statements identified
- The #1 problem and what makes it top
- Total feature requests grouped separately

### 8. Write the file
Save to `product/Feedback/problem-space-report.md`.

### 9. Report back in chat
Summarize:
- Number of problem statements
- The top problem in one line, with its evidence
- One other interesting finding
- Link to the full report file

## Output format

```markdown
# Problem Space Analysis
Generated {date} | Based on: quantitative-report.md + qualitative-report.md

## Summary
{3-4 sentences}

## How we ranked
{One short paragraph on ranking logic}

## Problem statements (ranked by impact)

### Problem 1: {Short name}

**Statement:** {Who cannot What because Why. Today they X.}

**Job to be done:** "When I'm X, I want Y, so I can Z."

**Evidence:**
- *Quantitative:* {signals from quant report}
- *User voice:*
  > "{quote}" - {id}
  >
  > "{quote}" - {id}
- *Workarounds:* {list with IDs}

---

### Problem 2: ...
{same structure}

---

## Feature requests without a strong underlying problem
- **{Request}** - {count} mentions. {One-line note on why it doesn't warrant a full problem statement.}
- **{Request}** - {count} mentions. ...
```

## Common pitfalls
- **Writing solutions as problem statements.** "Add a folders feature" is a solution. "Users can't separate contexts in a single task list" is a problem.
- **Problem statements that pre-suppose the fix.** If the statement only has one possible solution, it's too narrow.
- **Skipping evidence.** Every problem statement needs both quant and qual evidence. If either is missing, the signal isn't strong enough.
- **Over-promoting minor themes.** Low-volume themes (under ~5%) usually belong in feature requests, not problem statements - unless sentiment is extreme or severity is high.
- **Copying quotes without IDs.** Always attribute.
- **Ranking without reasoning.** Explain the ranking logic once. Don't just list.

---
name: qualitative-feedback
description: Analyze the free-text content of a feedback CSV to extract themes, rank them by frequency, and surface representative quotes. Groups varied language that points at the same underlying concern. Use this after quantitative analysis to understand what users are actually saying.
---

# Qualitative Feedback Analysis Skill

## What this does
Reads a feedback CSV and produces a qualitative report at `product/Feedback/qualitative-report.md`. Extracts themes from the `title` and `body` columns, groups varied language into topics, ranks by volume, and provides representative quotes.

## Inputs
- **CSV file path** - default: `product/Feedback/feedback.csv`

## Process

### 1. Read the data
- Load the CSV
- For each row, treat `title` + `body` together as the free-text unit
- Note source (review vs ticket) for each entry - voices differ

### 2. Extract themes
- Read ALL entries. Don't sample.
- Group entries by shared underlying concern, NOT by shared words. Users describing the same pain in different vocabulary ("folders", "tags", "lists", "categories", "separate work from personal") belong to one theme.
- Aim for 5-10 themes covering most of the feedback. If two candidate themes overlap more than ~60%, merge them.
- An entry can contribute to more than one theme if it genuinely covers multiple concerns.

### 3. For each theme, capture
- **Theme name** - short, descriptive phrase (3-6 words). Describe the concern, not a feature. ("Can't separate contexts" beats "Missing folders feature".)
- **Frequency** - count of entries + % of total
- **Sentiment** - negative / mixed / positive / neutral (based on how users describe it, not on star rating)
- **Language variants** - the different words/phrases users use for this theme
- **Representative quotes** - 2-3 direct quotes with feedback ID, picked to span the variants
- **Workarounds mentioned** - any specific workarounds users describe

### 4. Rank themes
Order by frequency (highest first).

### 5. Watch for blind spots
- A theme with fewer than 3 mentions but vivid specific language may still be worth including (emerging signal). Flag it as small-volume.
- If a theme has many mentions but they're all from one or two users, flag it (not yet a broad pattern).
- Collect entries that don't cleanly fit any theme into an "uncategorized tail" section.

### 6. Summary at the top
3-4 sentences:
- Total entries analyzed
- Number of themes identified
- The dominant theme(s) and rough % of feedback
- Any notable pattern (e.g. all negative themes concentrated in one area, strong positive sentiment about a specific thing)

### 7. Write the file
Save to `product/Feedback/qualitative-report.md`.

### 8. Report back in chat
Summarize:
- Top 3 themes by volume
- One surprising finding (if any)
- Link to the full report file

## Output format

```markdown
# Qualitative Feedback Analysis
Generated {date} | Source: {csv path} | {N} entries analyzed

## Summary
{3-4 sentences}

## Themes (ranked by frequency)

### 1. {Theme name} ({N} mentions, {X}%)
**Sentiment:** {negative / mixed / positive / neutral}

**Language variants users used:**
- "..."
- "..."
- "..."

**Representative quotes:**
> "{quote}" - {feedback_id}
>
> "{quote}" - {feedback_id}

**Workarounds mentioned:**
- {workaround} - {feedback_id}

---

### 2. {Theme name} ({N} mentions, {X}%)
{same structure}

---

## Small-volume themes (flagged for emerging signal)
{Themes with 1-2 mentions but interesting specificity}

## Uncategorized tail
{Count of entries that didn't fit. Brief note if anything in there is worth a second look.}
```

## Common pitfalls
- **Grouping by vocabulary.** Two users saying "folders" may mean different things. Read context.
- **Feature-labeling themes.** "Missing folders" is a solution name. "Can't separate contexts in one list" is the concern. Describe concerns.
- **Ignoring short entries.** A 5-word review ("nope. needed categories.") still counts.
- **Flattening sentiment.** A user saying "I'd love folders" is a positive framing of a negative pain point. Capture the pain, note the framing.
- **Too many quotes.** 2-3 per theme max.
- **Over-merging.** If two themes are distinct (e.g. "can't separate contexts" and "list feels overwhelming at scale"), keep them separate even if related. Note the relationship in-line if helpful.
- **Under-merging.** If ten users use ten different words for the same thing, that IS one theme, not ten.

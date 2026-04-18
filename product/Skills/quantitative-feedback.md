---
name: quantitative-feedback
description: Analyze a feedback CSV file to produce a quantitative report - distributions, trends, cross-tabs, and outliers across structured columns (rating, source, platform, version, severity, status, date). Use when you need to understand the shape and volume of user feedback. Does not infer themes from free text - that's the qualitative skill's job.
---

# Quantitative Feedback Analysis Skill

## What this does
Reads a feedback CSV and produces a quantitative report at `product/Feedback/quantitative-report.md`. Focuses on what the structured columns tell us: counts, distributions, trends, cross-tabs.

## Inputs
- **CSV file path** - default: `product/Feedback/feedback.csv`

## Expected CSV columns
`id, date, source, user_id, platform, app_version, rating, ticket_status, ticket_severity, title, body`

If required columns are missing, stop and report what's missing.

## Process

### 1. Load and sanity-check
- Read the CSV
- Count total rows
- Check for obvious data issues: missing required fields, invalid dates, ratings outside 1-5, unexpected values in enum columns (source, platform, status, severity)
- If issues exist, note them in a "Data quality notes" section at the end of the report

### 2. Compute each section

**Overview**
- Total entries, split by source (reviews vs tickets)
- Date range (earliest to latest)
- Unique users count
- Average review rating (reviews only, ignore tickets which have null rating)
- Open ticket count and % of all tickets

**By source**
- Review count, ticket count, % split

**Ratings distribution (reviews only)**
- Count and % per star (1-5)
- Average, median
- Simple ASCII bar chart or table

**Volume over time**
- Monthly feedback count (weekly only if range is under 2 months)
- Split by source if it adds clarity

**By platform**
- Desktop vs mobile: counts, avg rating per platform, ticket count per platform

**By app version**
- Per version: feedback count, avg rating, open/resolved split for tickets
- Flag any version with a notably lower rating than others (≥ 0.5 star gap)

**Ticket severity & status**
- Matrix: severity × status (counts)
- Open tickets grouped by severity

**Cross-tabs worth flagging**
- Only include non-trivial patterns. Look for:
  - Rating drops between versions
  - Severity concentrations on specific platform or version
  - Months with unusual volume spikes
- Require at least ~5% of the dataset or a clear jump before calling something a trend
- If nothing notable, write one line saying so. Don't invent patterns.

**Returning users**
- Count of users with 2+ feedback entries
- For the top 3-5 returning users: user_id, # feedbacks, their feedback IDs

### 3. Summary line
At the top of the report, write a 2-3 sentence executive summary: total volume, overall health signal (avg rating, ticket ratio), one or two quant patterns worth attention.

### 4. Write the file
Save to `product/Feedback/quantitative-report.md`.

### 5. Report back in chat
Briefly summarize:
- Volume + source split
- Avg rating
- 2-3 most notable quantitative findings
- Link to the full report file

## Output format
Plain markdown. Tables for multi-column data. Short ASCII bar charts for distributions if they add clarity (fall back to tables if formatting gets ugly). No emojis.

## Common pitfalls
- **Theme inference.** Don't read title or body text for meaning. Only analyze structured columns.
- **Overclaiming patterns.** If only 2-3 users on a given version gave low ratings, that's noise, not a pattern.
- **Skipping sections with nulls.** Tickets have null rating - that's expected. Exclude tickets from rating stats, don't skip the rating section.
- **Inventing narrative.** This skill describes what the numbers show. It doesn't explain why.

---
name: release-notes
description: Generate a user-facing release note for a new TBD version by combining the PRD, shipped changes, past release notes, and qualitative feedback analysis. Use when a version is shipping and release notes need to be written.
---

# Release Notes Skill

## What this does
Produces a draft release note at `product/Release-notes/v{version}.md`, following the format in `product/Release-notes/template.md` and matching the voice of `product/Release-notes/past/`.

## Inputs from the user
- **Version number** (e.g. `1.2`)
- **Release date** (optional - defaults to today)

## Sources to read
Read in this order. If a required source is missing, stop and ask before proceeding.

1. `product/Release-notes/template.md` - format, tone, and rules (required)
2. `product/Release-notes/past/*.md` - past examples for voice calibration (required)
3. `product/PRDs/v{version}.md` - what was planned for this version (required)
4. `product/Feedback/qualitative-report.md` - for feedback references (use if available, skip if not)
5. `git log` since the prior version - sanity check on what actually shipped (optional)

## Process

### 1. Classify what shipped
From the PRD (and git log if available), classify each change as:
- **New feature** - something that didn't exist before
- **Improvement** - an existing feature works better
- **Fix** - a user-visible bug was resolved

Ignore items that are purely internal (refactors, tests, dependency bumps) unless they produced a user-visible effect.

### 2. Pick the theme
Read the past examples for voice. Distill the release's story in 2-4 words (e.g. "Dates & Detail", "Polish & Pace"). The theme describes the user-facing direction, not a feature name.

### 3. Draft the intro
One or two sentences. Frames the release, doesn't list features.

### 4. Fill the sections
For **What's new**, **Improved**, **Fixed**:
- Lead with user benefit. Bold the feature name.
- One line per bullet when possible.
- **Skip any section entirely** if nothing belongs in it. Don't write "Fixed: nothing this release."

### 5. Add feedback references (max 2)
If `qualitative-report.md` exists, scan for themes that match what shipped. Pick up to 2 strong matches and write italic lines ("You asked for X", "A few of you flagged Y").

Do NOT add a feedback reference when:
- The change was a team decision not driven by user voice
- Only one user mentioned it (one voice is not a pattern)
- The match is weak or requires stretching

If the qualitative report is missing, ask the user whether they want to add references manually, or skip this step.

### 6. Coming up (optional)
If the PRD mentions what's next or there's a clear next direction, add 1-2 sentences. Otherwise skip. Don't invent a teaser.

### 7. Review against the rules
Before writing the file, check:
- [ ] 80-300 words
- [ ] No em dashes (regular hyphens only)
- [ ] No emojis
- [ ] No hype words ("huge", "amazing", "revolutionary", "game-changing", "thrilled")
- [ ] Active voice, user-benefit framing
- [ ] Bolded feature names in What's new
- [ ] No implementation jargon ("refactored", "migrated", "state layer")
- [ ] All empty sections omitted, not left as headers
- [ ] No more than 2 feedback references
- [ ] Theme is 2-4 words

### 8. Present for review
Show the draft to the user in chat. Explain briefly:
- The theme you picked and why
- Which feedback themes you referenced (if any) and from where

Wait for approval or edits before writing the file.

### 9. Write the file
On approval, save to `product/Release-notes/v{version}.md`.

## Common pitfalls
- **Overclaiming scope.** TBD is a simple task app. Keep benefit framing grounded - "saves you time", "fewer steps", not "transforms your productivity".
- **Forced feedback tie-ins.** Don't retrofit user voice onto a change that wasn't driven by it.
- **Listing every change.** If five small improvements landed, group them or pick the top ones. Don't dump everything.
- **Skipping review.** Always present the draft before writing the file.

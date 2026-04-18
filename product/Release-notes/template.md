# TBD Release Notes - Template & Writing Guide

This file defines the format and voice for TBD release notes. Use it when drafting a new release note or when a skill generates one.

---

## Structure

Each release note follows this shape. Sections in square brackets are optional - skip them if there's nothing meaningful to say.

```markdown
# TBD v{VERSION} - {SHORT THEME}

*Released {MONTH} {DAY}, {YEAR}*

{1-2 sentence intro summarizing the release}

## What's new
- **{Feature name}.** {User-benefit sentence.}
- **{Feature name}.** {User-benefit sentence.}

[## Improved]
- {Short line, one improvement per bullet}
- {Short line}

[## Fixed]
- {What broke, in user-facing language. What was fixed.}

[*{One italic line referencing a user request or reported issue. Keep it warm but brief.}*]

[## Coming up]
{1-2 sentences teasing the next release. Optional.}
```

### Section notes

**Header + theme.** Every release gets a short descriptive theme ("Hello, TBD", "Dates & Detail", "Polish & Pace"). It gives the release an identity and helps users skim a changelog. 2-4 words.

**Intro paragraph.** One or two sentences. Answer: "what is this release about?" Not a list of features - a framing.

**What's new.** New features only. Bold the feature name, follow with a user-benefit sentence. Skip the whole section if no new features in this release.

**Improved.** Existing features that got better. One bullet per improvement, one line each.

**Fixed.** Bugs. Describe the user-facing symptom, not the technical cause. If there are no notable user-visible fixes, skip.

**Feedback reference (italic line).** Up to 1-2 per release note. Place it after the section it relates to, or at the end before "Coming up". See "When to reference feedback" below.

**Coming up.** Optional. A short tease of what's next. Should feel natural, not forced. Skip if you don't want to commit yet.

---

## Writing rules

### Tone
- Friendly but concise. Not formal, not overhyped.
- Direct user-benefit language. "You can now..." over "Implemented feature..."
- Short sentences. Break up when in doubt.
- Confident, not apologetic. No "we finally..." or "we know this took a while".

### Length
- Small / first releases: 80-120 words
- Feature releases: 150-250 words
- Polish releases: 100-200 words
- Hard ceiling: 300 words. A release note should fit on one screen.

### Do
- Lead with user benefit, feature name second.
- Use active voice.
- Keep bullets short. One line when possible.
- Use regular hyphens (-) only.

### Don't
- No emojis.
- No hype words ("huge", "amazing", "game-changing", "revolutionary").
- No em dashes.
- No marketing clichés ("we're thrilled to announce", "stay tuned").
- Don't overpromise scope ("TBD now handles your entire workflow"). TBD saves time and adds clarity - frame it that way.
- Don't describe implementation details ("refactored the state management layer"). Users don't care.

---

## When to reference feedback

Release notes are a chance to close the loop with users who gave you feedback. Do this when:

1. A shipped feature came directly from repeated user requests. Example: "Due dates and notes were the top two asks in our first month of reviews."
2. A bug fix resolves something users specifically reported. Example: "A few of you flagged the Today filter behavior - thanks for the clear reports."

Keep it to 1-2 references per release note. More than that starts feeling performative. Use italics to set it off from the main list of changes. Keep the tone warm but brief - this is not a thank-you speech.

Don't reference feedback when:
- The feature was a team decision not driven by user voice (e.g. pure visual refresh).
- Only one person asked for it. One voice is not a pattern.
- The item is a minor internal fix users didn't notice was broken.

---

## Variables a skill should populate

If a skill generates this file, it needs these inputs:

- `version` - e.g. "1.2"
- `release_date` - ISO date
- `theme` - 2-4 word release name
- `intro` - 1-2 sentence framing
- `new_features` - list of `{name, user_benefit}` pairs
- `improvements` - list of short lines
- `fixes` - list of user-facing bug fixes
- `feedback_refs` - up to 2 items, each referencing a theme from the feedback analysis (optional)
- `coming_up` - 1-2 sentences about what's next (optional)

The skill should:
- Skip empty sections rather than leave them with placeholder text.
- Choose the theme from the overall release narrative, not from one feature name.
- Pull feedback references from the qualitative analysis output, not invent them.

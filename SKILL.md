---
name: slides
description: Turn a rough outline, doc, or topic into a polished self-contained HTML slide deck with a visual QA pass. Use when the user asks for slides, a deck, a presentation, "make this a presentation", "/slides", or wants to present an existing document.
---

# Slides

Build a single self-contained HTML deck from a rough outline, then screenshot every
slide and fix what looks wrong before handing it over.

## Files

- `assets/deck-template.html` — the scaffold. Copy it, then replace the sample slides.
  It carries the fixed-stage CSS, all 12 formats, 3 themes, keyboard nav, and print mode.
- `references/formats.md` — when to use each of the 12 formats + the exact markup.
- `references/themes.md` — the 3 themes and how to retheme.
- `references/qa.md` — the visual QA checklist.
- `scripts/shoot.mjs` — screenshots every slide for the QA loop.

## Workflow

### 1. Clarify (keep it to one round)

Ask only what you can't infer, in a single message:

- **Audience and setting** — live talk, async read, exec review, conference?
- **Length** — target slide count or minutes.
- **Theme** — editorial (warm cream + red, default), dark (black + yellow), or light (Apple-clean).
- **Source material** — a doc, notes, a link, or just the topic?

If the user gave a rough outline and no other signal, pick sensible defaults, say what
you picked in one line, and move on. Don't interrogate.

### 2. Research (only if the deck needs facts you don't have)

If the topic needs current data, competitors, or numbers, search before writing. Every
stat that lands on a slide needs a real source — do not invent numbers to fill a stat
grid. If you can't source it, change the format instead of fabricating.

### 3. Outline

Write the slide plan as a numbered list — one line per slide: `N. format — headline`.
Show it to the user only if the deck is over ~15 slides or the brief was vague;
otherwise go straight to building.

Structure that works:

```
1  cover
2  agenda            (skip for decks under 8 slides)
3  statement         the thesis, in one line
4  bullets/two-col   context — why now
5  section           divider
6  stat-grid         evidence
7  chart             the one number that matters
8  comparison        old way vs new way
9  bento             what it does
10 timeline          how we get there
11 closing           the ask
```

Rules that make decks good:
- **One idea per slide.** If a slide needs two headlines, it's two slides.
- **Headlines are claims, not labels.** "Retention fell 12% after the redesign", not "Retention".
- **Max ~40 words of body copy per slide.** Live decks: half that.
- **Vary the format.** Never three of the same format in a row.

### 4. Build

```bash
cp ~/.claude/skills/slides/assets/deck-template.html <output>.html
```

Default output path: the current directory, named after the topic (`q3-review.html`).

Then edit it:
- Set `<title>` and `data-theme` on `<html>`.
- Replace the sample `<section class="slide ...">` blocks with real ones. Delete formats
  you don't use; duplicate the ones you do.
- Do **not** renumber `data-n` — the script does it at load time.
- Read `references/formats.md` before writing the slide markup.

Hard constraints:
- One file. No build step, no npm, no local assets the user has to keep next to it.
- Everything must fit inside the 1920×1080 stage. Nothing scrolls, nothing clips.
- Don't add new CSS unless a slide genuinely needs a layout the 12 formats don't cover —
  and if you do, add it as a new `.f-*` block at the end of the stylesheet, not inline.

### 5. Visual QA (do not skip this)

```bash
node ~/.claude/skills/slides/scripts/shoot.mjs <output>.html
```

It writes `slide-01.png …` next to the deck in `.qa/`. **Read every image.** Then fix
what you see and re-run until clean. Check against `references/qa.md` — the usual
failures are text overflowing the stage, a card whose content is taller than its box,
lonely orphan words in a headline, and vast dead space at the bottom of light slides.

Two passes is normal. Report what you fixed.

### 6. Deliver

```bash
open <output>.html
```

Tell the user in three lines:
- where the file is,
- arrow keys / space to advance, `f` for fullscreen, click left quarter to go back,
- append `?print` to the URL and Cmd-P → Save as PDF to export.

## Notes

- No webfonts, no network. Type is a neo-grotesque system stack (Helvetica Neue on macOS)
  shared by all three themes — see `references/themes.md`.
- To reuse a deck's look for a house style, edit the theme block in
  `assets/deck-template.html` rather than restyling each new deck.

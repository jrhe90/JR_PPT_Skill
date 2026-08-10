# Visual QA

```bash
node ~/.claude/skills/slides/scripts/shoot.mjs <deck>.html [out-dir]
```

One headless Chrome, one screenshot per slide at 1920×1080, ~1s per slide. Default
output is `.qa/` next to the deck. Read every PNG — the point of the loop is that you
look, not that you ran the command.

## What to look for

**Overflow.** Anything touching or crossing the slide edge. The stage clips, so
overflowing content disappears silently — a card that runs past the bottom just ends.
Most common on `f-bento` with 6 cells, `f-timeline` with 5+ steps, and `f-compare`
with unequal sides.

**Crowding.** Text within ~40px of the slide edge, or cards whose copy fills the box
edge to edge. The padding is 104px for a reason; content shouldn't erode it.

**Dead space.** A slide that's half empty at the bottom means the content is too thin
for the format. Either add substance or switch format — `f-bullets` with two items
should be `f-statement`.

**Orphans.** A headline whose last word wraps alone onto its own line. Fix by tightening
the wording, not by adding `<br>`.

**Contrast.** Muted text (`--ink-3`) on a tinted background, and body copy inside
`.cell.fill` or `.side.win`. Check these specifically in the dark theme.

**Bar heights.** In `f-chart`, `--h` values must be proportional to the numbers shown.
A bar labelled 52% next to one labelled 64% must actually be shorter.

**Rhythm.** Flip through the screenshots in order. Three consecutive slides in the same
format is a problem even if each one is fine on its own.

## Fixing

Edit the deck, re-run the script, look again. Two passes is normal; if a third pass
still shows overflow, the slide has too much content — split it rather than shrinking
type. Never patch a layout by hard-coding a pixel height on a single slide.

## If the script fails

- `Chrome not found` — set `CHROME=/path/to/Chrome` in the environment.
- `found 0 slides` — the deck isn't built from `deck-template.html`, or the sections
  lost their `slide` class.
- Type looks wrong rather than merely unfamiliar — the deck uses a system font stack, so
  a machine without Helvetica Neue lands further down the list (Helvetica, then Arial).
  Line breaks shift slightly between machines; that is expected, not a bug.

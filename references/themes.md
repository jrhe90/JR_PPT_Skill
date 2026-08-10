# Themes

Set on the root element: `<html lang="en" data-theme="editorial">`.

## Type

All three themes share one typeface — a neo-grotesque stack held in `--grotesk`:

```
"Neue Haas Grotesk Display Pro", "Neue Haas Grotesk", "Suisse Int'l", "Suisse Intl",
Graphik, "ABC Diatype", "Helvetica Neue", Helvetica, Arial, sans-serif
```

Nothing is fetched over the network — the stack walks down to whatever the viewer has,
which on macOS is Helvetica Neue. `--font-display` and `--font-body` both point at it;
weight and tracking carry the hierarchy, not a second face. `--font-mono` is likewise a
system stack (`ui-monospace`, SF Mono, Menlo) and appears only on numerals: page
numbers, agenda counters, timeline labels, the section divider.

Because the deck ships no webfonts, it renders identically offline and the PDF export
never waits on a font load.

## editorial (default)

Warm cream paper, near-black ink, one sharp red accent. Reads as a considered document
— best for strategy memos, reviews, anything where you want the deck to feel written
rather than designed.

| Token | Value |
|---|---|
| `--bg` | `#F7F3EC` |
| `--bg-alt` | `#EFE8DD` (section + closing slides) |
| `--surface` | `#FFFFFF` (cards) |
| `--ink` / `--ink-2` / `--ink-3` | `#1A1815` / `#55504A` / `#8B857C` |
| `--accent` | `#D93025` |
| `--line` | `#DED5C7` |

## dark

Near-black ground, yellow accent. High contrast, reads well projected in a dark room and
on a phone. Best for launches, conference talks, anything with energy.

| Token | Value |
|---|---|
| `--bg` / `--bg-alt` / `--surface` | `#0B0B0C` / `#141416` / `#17171A` |
| `--ink` / `--ink-2` / `--ink-3` | `#F5F4F1` / `#A8A6A1` / `#6E6C68` |
| `--accent` | `#FFD84D` |
| `--line` | `#2A2A2E` |

Note: `.f-bento .cell.fill` and `.f-closing .cta` flip their text to near-black on the
yellow fill. That rule already exists — don't override it.

## light

White, Apple-clean, blue accent. Neutral and quiet. Best for product docs, technical
decks, and anything that will be read rather than presented.

| Token | Value |
|---|---|
| `--bg` / `--bg-alt` / `--surface` | `#FFFFFF` / `#F5F5F7` / `#FFFFFF` |
| `--ink` / `--ink-2` / `--ink-3` | `#111113` / `#5B5B60` / `#9A9AA0` |
| `--accent` | `#0A6CFF` |
| `--line` | `#E4E4E8` |

---

## Making a house theme

Add a fourth block next to the others in `assets/deck-template.html`:

```css
[data-theme="acme"] {
  --bg: …; --bg-alt: …; --surface: …;
  --ink: …; --ink-2: …; --ink-3: …;
  --accent: …; --accent-soft: …;
  --line: …;
  --shadow: …;
}
```

To give one theme its own display face, override `--font-display` inside that block. A
webfont means adding a `<link>` to `<head>` and giving up the offline guarantee — prefer
another system stack if you can live with one.

Two things to get right:
- `--accent-soft` is the tint behind `.side.win`. It must stay light enough that
  `--ink-2` body text on it still reads. Test it in the QA screenshots.
- `--ink-3` carries page numbers and captions. If it's too close to `--bg` they vanish
  on projectors. Aim for at least 4:1 against `--bg`.

Editing the theme block in the template changes every future deck. Editing it in a
generated deck changes only that one.

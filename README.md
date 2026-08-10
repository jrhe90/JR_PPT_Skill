# JR_PPT_Skill

Two ways to build a presentation as a single self-contained HTML file. No build step,
no dependencies, no assets to keep alongside the output.

They are different systems, not two halves of one. Pick by how the deck will be shown.

| | `/slides` skill | Scroll template |
|---|---|---|
| Shape | Fixed 1920×1080 stage | Full-height sections, vertical scroll |
| Navigation | Arrow keys, click zones | Scroll snap, top nav, pager |
| Built by | Claude, from an outline | You, by hand or in the browser |
| Editing | Edit the HTML | Press `E` and type on the page |
| Layouts | 12 formats, 3 themes | 10 layout types, one palette |
| Best for | Live talks, exported PDFs | Docs read alone, shareable links |

---

## The `/slides` skill

A Claude Code skill that turns a rough outline into a finished deck, then screenshots
every slide and fixes what looks wrong before handing it over.

```
SKILL.md                     the workflow
assets/deck-template.html    the scaffold: 12 formats, 3 themes, keyboard nav, print mode
references/formats.md        when to use each format, with the markup
references/themes.md         the themes and how to retheme
references/qa.md             the visual QA checklist
scripts/shoot.mjs            screenshots every slide for the QA loop
```

**Install**

```bash
git clone https://github.com/jrhe90/JR_PPT_Skill.git
mkdir -p ~/.claude/skills/slides
cp -R JR_PPT_Skill/{SKILL.md,assets,references,scripts} ~/.claude/skills/slides/
```

Then `/slides` in Claude Code, or just ask for a deck.

> **Note:** `SKILL.md` refers to `~/.claude/skills/slides/` in its build and QA commands.
> If you install somewhere else, update those two paths.

The QA step needs Node and Playwright available for `scripts/shoot.mjs`.

---

## The scroll template

`templates/scroll-deck.html` — a 10-page deck you edit in the browser. Open it, press
`E`, and every headline, label, list row and card becomes editable in place. Changes
save to your browser; **Copy HTML** or **Download** to keep them.

**Ten pages, one per layout type**

| Page | Layout | Page | Layout |
|---|---|---|---|
| 01 | Cover | 06 | Two-sided split |
| 02 | Statement | 07 | Pipeline |
| 03 | Statement + support line | 08 | Ladder |
| 04 | Numbered list | 09 | Data figure |
| 05 | Card grid | 10 | Close |

Five more layouts ship as commented-out markup inside the page that owns them —
this-vs-that and claim-vs-reality on page 06, a three-step variant on page 07, a
proportion bar and a hub-and-spokes SVG on page 09. Uncomment one, delete the live
figure above it, done.

**Sections and sub pages**

Each page is `section` or `sub`:

```html
<section class="sec" id="s03" data-part="Nav label" data-level="section">
```

Section pages get a top-nav entry. Sub pages are hidden from the nav and belong to the
section above them, which stays highlighted while you're on them. In edit mode each
page has a Section / Sub page toggle and a field for its nav label. Both write to these
attributes, so they survive Copy and Download.

**Keys**

| Key | Does |
|---|---|
| `E` | Toggle edit mode |
| `↑` `↓` `Space` | Move one page |
| `Home` `End` | First / last page |
| `Esc` | Leave edit mode |

**Built in:** scroll-snap sections, staggered reveal on entry with a custom easing,
`prefers-reduced-motion` support, no horizontal scroll at any width, and a responsive
nav that collapses to numbers then hides. No webfonts and no network calls — it renders
the same offline.

---

## Licence

MIT. See [LICENSE](LICENSE).

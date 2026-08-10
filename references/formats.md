# The 12 formats

Every slide is `<section class="slide f-NAME" data-n="">…</section>`. The `data-n` value
is rewritten on load — leave it empty or stale, it doesn't matter.

Structure inside a slide is always: `.eyebrow` → `h2` → content. Cover, section,
statement and closing break that on purpose.

---

## 1 · `f-cover` — the opening

Use once, first. The headline is the deck's thesis, not its topic.

```html
<section class="slide f-cover">
  <div class="rule"></div>
  <div class="eyebrow">Q3 REVIEW</div>
  <h1>Retention is the only number that moved</h1>
  <p class="lead">And it moved the wrong way.</p>
  <div class="meta"><span>Jiarun He</span><span>Aug 2026</span></div>
</section>
```

## 2 · `f-agenda` — what's coming

Skip it for decks under 8 slides. Add `data-current` to an `li` to re-show the agenda
mid-deck with the current item highlighted.

```html
<section class="slide f-agenda">
  <div class="eyebrow">Agenda</div>
  <h2>What we'll cover</h2>
  <ol>
    <li>Where retention broke <span class="note">3 min</span></li>
    <li>What we tried <span class="note">5 min</span></li>
  </ol>
</section>
```

3–6 items. More than 6 and it's not an agenda, it's a list.

## 3 · `f-section` — divider

A breath between acts. Tinted background, no page number. Use one per major section;
in a 12-slide deck that's at most two.

```html
<section class="slide f-section">
  <div class="num">02</div>
  <h2>What we tried</h2>
  <p class="lead">Three experiments, one of which worked.</p>
</section>
```

## 4 · `f-statement` — the line they remember

One sentence at 82px. Use for the thesis, a customer quote, or the turn in the argument.
At most two per deck — it loses force when repeated.

```html
<section class="slide f-statement">
  <blockquote>Users don't churn because of price. They churn because of silence.</blockquote>
  <div class="attrib">Support interviews, n=40</div>
</section>
```

Keep it under ~14 words or the type shrinks the slide's impact.

## 5 · `f-bullets` — a short list

Three to five items. Each item is a claim in `.t`, with an optional `.sub` beneath it.

```html
<section class="slide f-bullets">
  <div class="eyebrow">Context</div>
  <h2>Three things changed at once</h2>
  <ul>
    <li><span class="t">Onboarding got two steps longer</span>
        <span class="sub">Median time-to-value went 4min → 11min.</span></li>
    <li><span class="t">Support moved to async only</span>
        <span class="sub">First-response time tripled.</span></li>
  </ul>
</section>
```

The `.t` wrapper is required — without it the sub-line lands beside the item, not below.

## 6 · `f-two` — text beside a visual

The right cell can be a `.visual` box (image or placeholder) or a second `.col` of text.

```html
<section class="slide f-two">
  <div class="eyebrow">The mechanism</div>
  <h2>Why the drop compounds</h2>
  <div class="cols">
    <div class="col">
      <h3>What happens</h3>
      <p>A user who stalls in onboarding never sees the collaboration features.</p>
      <p>Without a second seat, the account has no internal champion.</p>
    </div>
    <div class="col visual"><img src="data:image/png;base64,…" alt="Funnel"></div>
  </div>
</section>
```

Images must be inline data URIs or absolute URLs — never a relative path, or the deck
breaks the moment it's moved.

## 7 · `f-stats` — the numbers

2, 3 or 4 cards via `data-cols`. Three is the strongest. Every number needs a real source.

```html
<section class="slide f-stats">
  <div class="eyebrow">By the numbers</div>
  <h2>The damage, quantified</h2>
  <div class="grid" data-cols="3">
    <div class="stat"><span class="n">-12%</span><span class="label">90-day retention</span>
      <span class="sub">vs. the pre-redesign cohort.</span></div>
    <div class="stat"><span class="n">11min</span><span class="label">Time to value</span>
      <span class="sub">Up from 4 minutes in May.</span></div>
    <div class="stat"><span class="n">3.1x</span><span class="label">Support first-response</span>
      <span class="sub">Async-only since June 1.</span></div>
  </div>
</section>
```

Keep `.n` under 6 characters. `$1,284,000` belongs in a chart, not a stat card.

## 8 · `f-bento` — a set of features

A 3-column grid. `.wide` spans two columns, `.tall` spans two rows, `.fill` paints the
cell in the accent colour — use `.fill` exactly once, on the thing that matters.

```html
<section class="slide f-bento">
  <div class="eyebrow">The fix</div>
  <h2>Four changes, one release</h2>
  <div class="bento">
    <div class="cell wide"><div class="icon">◆</div><h3>Guided first run</h3>
      <p>Three steps, skippable, resumable.</p></div>
    <div class="cell fill"><div class="icon">★</div><h3>Live chat, back</h3>
      <p>Business hours, humans.</p></div>
    <div class="cell"><div class="icon">▲</div><h3>Seat invites</h3><p>In the first session.</p></div>
    <div class="cell"><div class="icon">●</div><h3>Progress email</h3><p>Day 2 and day 7.</p></div>
  </div>
</section>
```

4–6 cells. The grid auto-sizes rows, so mixing `.wide` and `.tall` needs a QA pass.

## 9 · `f-compare` — old vs new

Add `.win` to the side you're arguing for. Cards hug their content and centre vertically,
so keep both sides to a similar length.

```html
<section class="slide f-compare">
  <div class="eyebrow">Before / after</div>
  <h2>What changes for the user</h2>
  <div class="vs">
    <div class="side"><h3>Today</h3>
      <ul><li>11 minutes to first value</li><li>No human to ask</li></ul></div>
    <div class="divider">VS</div>
    <div class="side win"><h3>After the fix</h3>
      <ul><li>Under 4 minutes</li><li>Live chat in business hours</li></ul></div>
  </div>
</section>
```

3–5 items per side, matched counts.

## 10 · `f-timeline` — sequence

Horizontal, 3–5 steps. `.dim` marks steps that haven't happened yet.

```html
<section class="slide f-timeline">
  <div class="eyebrow">Plan</div>
  <h2>Shipping in three releases</h2>
  <div class="track">
    <div class="step"><span class="when">Aug</span><h3>Guided first run</h3>
      <p>Behind a flag for 10% of new accounts.</p></div>
    <div class="step dim"><span class="when">Sep</span><h3>Live chat</h3>
      <p>Two support hires start Sep 8.</p></div>
    <div class="step dim"><span class="when">Oct</span><h3>Measure</h3>
      <p>90-day retention read on the Aug cohort.</p></div>
  </div>
</section>
```

More than 5 steps and the labels collide — split into two slides.

## 11 · `f-chart` — one chart, one takeaway

CSS bars, no library. `--h` is the bar height as a percentage of the tallest — set the
largest bar to `100%` and scale the rest proportionally. `.muted` greys a bar so the
one that matters stands out.

```html
<section class="slide f-chart">
  <div class="eyebrow">Retention</div>
  <h2>90-day retention by cohort</h2>
  <div class="chart-wrap">
    <div class="bars">
      <div class="bar muted"><span class="val">64%</span><div class="fill" style="--h:100%"></div><span class="cat">Apr</span></div>
      <div class="bar muted"><span class="val">61%</span><div class="fill" style="--h:95%"></div><span class="cat">May</span></div>
      <div class="bar"><span class="val">52%</span><div class="fill" style="--h:81%"></div><span class="cat">Jun</span></div>
    </div>
    <div class="takeaway"><span class="n">-12pts</span>
      <p>The drop starts with the June cohort — the first to see the new onboarding.</p></div>
  </div>
</section>
```

Add `class="chart-wrap full"` to drop the takeaway panel and run the chart full width.
For a line or scatter chart, add a `<canvas>` and a Chart.js CDN tag — but a bar chart
with a written takeaway beats a fancier chart with none.

## 12 · `f-closing` — the ask

Last slide. Say what you want, not "Thank you".

```html
<section class="slide f-closing">
  <div class="eyebrow">The ask</div>
  <h2>Two support hires, starting September</h2>
  <p class="lead">We re-read retention on the August cohort in November.</p>
  <div class="cta">Approve by Aug 22 →</div>
</section>
```

---

## Shared pieces

| Class | What it does |
|---|---|
| `.eyebrow` | Small uppercase accent label above a title |
| `.lead` | 38px subhead paragraph |
| `.small` | 24px muted caption |
| `<em>` | Accent-coloured emphasis inside body copy |
| `<strong>` | Full-ink emphasis |
| `.spacer` | Flex spacer to push content apart |

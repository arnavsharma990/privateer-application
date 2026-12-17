# Tour of Privateer — application, as a website

A web version of my LFX Mentorship application for **Tour of Privateer**
(Privateer, Winter 2027). The letter is the same; the difference is that every
claim is a link, and every stop explains itself.

Live: **https://arnavsharma990.github.io/privateer-application/**

## What is here

- **The letter**, reproduced in full: stops 01–05, from the spark to the
  attestation proposal.
- **Receipts.** All 19 upstream items in the trail link to the issue and the
  pull request behind them. Private advisories are labelled instead of linked.
- **The tour, step by step.** All 16 steps of the prototype deep-link to the
  live step at `tour-of-privateer.vercel.app/#/step/<id>`.
- **The plan**, as a twelve-week timeline, and the numbers from the brief.

No build step, no framework, no dependencies. Three files and a PDF.

## Run it

```bash
python3 -m http.server 8000
# then open http://localhost:8000
```

Any static host works. It is already published with GitHub Pages from the
`master` branch root, so a push to `master` redeploys it. For Vercel instead:

```bash
npx vercel --prod
```

## Structure

```text
index.html    the letter, in order
styles.css    one stylesheet, dark and light themes
app.js        renders the trail and the 16 steps, filters, scroll progress
data.js       every claim and its links — edit this to update the letter
assets/       the original PDF
```

## Editing

`data.js` is the single source of truth for the trail and the step list. Each
trail item is:

```js
{
  status: "Merged",          // Merged · Open · Reported · Root-caused · Audit
  text: "What changed.",
  note: "Why it matters, in plain English.",
  issue: { label: "#543", href: "…" },
  pr: { label: "PR 553", href: "…" },
}
```

Items can carry `issues` / `prs` arrays instead, plus `findings` for an audit.
Statuses map to colour-coded pills automatically.

## Accessibility

Skip link, semantic landmarks, one `h1`, visible focus rings, `aria-pressed`
filters, keyboard-reachable links, and `prefers-reduced-motion` respected. The
palette is contrast-checked in both themes.

## Licence

Text and design: © Arnav Sharma. The linked issues and pull requests belong to
their respective projects.

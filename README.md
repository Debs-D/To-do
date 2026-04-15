# Todo Card — Stage 1

A clean, accessible, and responsive Todo task card built with HTML, CSS, and vanilla JavaScript.

## What Changed from Stage 0

- **Edit mode** — clicking Edit opens an inline form to update title, description, priority, and due date. Save applies changes; Cancel restores the previous values. Focus returns to the Edit button on close.
- **Status control** — a dropdown (`Pending`, `In Progress`, `Done`) replaces the static status badge. The checkbox, status badge, and dropdown stay in sync at all times.
- **Priority indicator** — a coloured left-border accent on the card changes between red (High), amber (Medium), and green (Low).
- **Expand / collapse** — long descriptions are collapsed by default. A toggle button reveals the full text. Uses `aria-expanded` and `aria-controls` for accessibility.
- **Overdue logic** — when the due date has passed, the time display turns red and an "Overdue" badge appears. Timer updates every 30 seconds. Resolves to "Completed" when status is Done.
- **State object** — all card data lives in a single `state` object making updates predictable and consistent.

## Project Structure

```
To-do/
├── index.html
├── style.css
├── app.js
└── README.md
```

## How to Run

Clone the repo and open `index.html` in your browser — no installs or build steps needed.

```bash
git clone https://github.com/Debs-D/To-do.git
cd To-do
open index.html
```

## Live Demo

[View Live](#) <!-- replace with your Netlify/GitHub Pages URL -->

## Accessibility Notes

- Checkbox has a visible `<label>` and `aria-label`
- Status dropdown has an associated `<label for="">`
- Expand toggle uses `aria-expanded` and `aria-controls`
- Time remaining uses `aria-live="polite"` for screen reader announcements
- All buttons have accessible names
- Keyboard tab order: Checkbox → Status control → Expand toggle → Edit → Delete → (in edit mode) Cancel → Save
- Focus returns to the Edit button when the edit form is closed
- WCAG AA colour contrast maintained across all states

## Known Limitations

- Edit form does not trap focus (tab can leave the form) — listed as optional bonus in the spec
- Delete button shows a browser `alert()` as a placeholder — no actual deletion logic
- Single card only — not a full list/app

## Built With

- HTML5
- CSS3
- Vanilla JavaScript
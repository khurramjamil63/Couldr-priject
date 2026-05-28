# SunVault Solar — Lead Generation Landing Page

A fast, responsive, single-page lead generation site for a residential solar
business. Built with plain HTML, CSS, and vanilla JavaScript — no build step or
dependencies, so it runs anywhere.

## Features

- **Hero with lead capture form** — name, email, phone, ZIP, monthly bill, and
  home-ownership qualifier, with inline validation and a success state.
- **Interactive savings calculator** — drag a slider to estimate 25-year
  savings, monthly/yearly savings, and CO₂ offset.
- **Benefits, How-It-Works, testimonials, and FAQ** sections.
- **Sticky header, announcement bar, and conversion-focused CTAs** throughout.
- **Fully responsive** with reduced-motion support and accessible markup.

## Run it

It's a static site — just open the file or serve the folder:

```bash
# Option 1: open directly
open index.html

# Option 2: serve locally
python3 -m http.server 8000
# then visit http://localhost:8000
```

## Files

| File | Purpose |
|------|---------|
| `index.html` | Page structure and content |
| `styles.css` | Design tokens, layout, and responsive styles |
| `script.js`  | Form validation, lead capture, and savings calculator |

## Wiring up real leads

Captured leads are currently logged to the console in `script.js`
(`console.log("Lead captured:", lead)`). To send them to a CRM or backend,
replace that block with a `fetch()` POST to your endpoint, for example:

```js
await fetch("/api/leads", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify(lead)
});
```

## Notes

This is a demo marketing page. Savings figures are illustrative (assuming ~80%
bill offset and 3% annual utility rate increases) and contact details are
placeholders.

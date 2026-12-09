# Copacetic design system

A design system for operational apps: CRMs, grant systems, back offices, internal tools. It's built on GOV.UK Frontend and MOJ Frontend, tuned for denser screens, and comes with six screen templates so every page in an app works the same way.

Free to use, fork and rebrand under the MIT licence.

**Gallery:** https://bennybmov.github.io/copacetic-design-system/

## What you get

- **One stylesheet.** `dist/design-system.css` holds GOV.UK Frontend 6.5.1, MOJ Frontend 11.1.0, the house `cds-*` components and the screen patterns. No build step, no JavaScript required.
- **Six templates**, each with sample data in the gallery:

| Template | What it covers |
|---|---|
| Foundations | Screen anatomy, colour, type, buttons, status tags, messages, form controls, empty state |
| List view | Stat strip, search, filter chips, bulk actions, compact sortable table, pagination |
| Record | Page head with status tags and actions, stage chevron, tabs, next step, facts, activity, side rail |
| Process | Question steps with a step list, check your answers, confirmation |
| Actions | Task form, confirm screen with consequences, result message, danger zone |
| User management | Users list, roles and permissions matrix, invite, deactivate |

- **React components** for every template, server-component friendly. Only the record menu needs client JavaScript.

## Every screen works the same way

1. **Shell header:** org pill and app name, top navigation, signed-in user.
2. **Page head:** caption, title, status tags, primary actions on the right.
3. **One body layout:** a list, a record (main column and rail), form sections, or a side layout with a step list or section nav.

Form actions sit bottom left. Anything hard to undo gets its own confirm screen that says what will happen, never a modal. Status tags have six meanings (waiting, in progress, done, blocked, expiring, ended); map every workflow status to one of them.

## Install

Link the stylesheet straight from GitHub through jsDelivr:

```html
<link rel="stylesheet" href="https://cdn.jsdelivr.net/gh/bennybmov/copacetic-design-system@main/dist/design-system.css">
```

Or copy `dist/design-system.css` into your project, and the `react/` folder if you use React.

Using an AI coding tool? Copy the setup prompt from https://copaceticsolutions.org/projects/operational-system-design/ and paste it into Claude Code, Codex or Cursor in your app's folder.

## Use it

Put the GOV.UK template classes on `<html>` and `<body>`, then use the markup from any gallery page.

```html
<html lang="en" class="govuk-template">
  <body class="govuk-template__body">
    <header class="cds-shell-header">…</header>
    <main class="govuk-width-container cds-shell-main">…</main>
  </body>
</html>
```

In React or Next.js:

```tsx
import Link from "next/link";
import { PageHead, ButtonLink } from "@/components/design-system"; // the react/ folder, copied in

export default function Awards() {
  return (
    <PageHead
      caption="Grantmaking"
      title="Awards"
      actions={<ButtonLink href="/awards/new" link={Link}>New award</ButtonLink>}
    />
  );
}
```

Components render plain anchors unless you pass `link={Link}`.

## Make it yours

Every colour, size, space and density value lives in `src/tokens.css` as a `--cds-*` custom property. Override them after the stylesheet loads:

```css
:root {
  --cds-colour-brand: #0b6e4f;
  --cds-colour-brand-hover: #08503a;
  --cds-colour-brand-tint: #e3f2ec;
  --cds-cell-padding-y: 12px; /* roomier tables */
}
```

Keep text contrast at WCAG AA or better when you change a colour. To go further, fork the repo, edit `src/`, and run `npm run build`.

## Develop

```bash
npm install
npm run build
python3 -m http.server 3120 --directory site
```

| Path | What it is |
|---|---|
| `src/vendor/` | GOV.UK Frontend and MOJ Frontend, compiled and pinned. Don't edit. |
| `src/tokens.css` | Every colour, type, space and density value |
| `src/house.css` | House overrides and `cds-*` components |
| `src/patterns.css` | Screen patterns: tabs, steps, side layout, bulk bar, matrix, danger zone |
| `gallery/` | Template pages and the one shell they share |
| `react/` | React components, compiled to `dist/react/` |
| `scripts/` | Build, sync and ESM fix-up scripts |

A markup change lands in three places together: the CSS, the gallery page that shows it, and the React component that renders it. Bump the version in `package.json` and add a line to `CHANGELOG.md`.

## Keep several apps current

If you copy the system into apps instead of installing it, the sync script keeps them in step:

```bash
cp apps.example.json local/apps.json   # list your apps; local/ stays out of git
npm run status                         # which apps are behind
npm run sync                           # build, then copy CSS and React source into every app
```

Each app gets `public/design-system/design-system.css`, whose first line names the version and build hash, and a `components/design-system/` folder.

## About the GOV.UK foundation

GOV.UK Frontend and MOJ Frontend are excellent, accessible, MIT-licensed component libraries. This project uses them as a foundation; it isn't affiliated with or endorsed by the Government Digital Service or the Ministry of Justice. It doesn't use the GOV.UK brand: no crown, no GDS Transport font, no GOV.UK logotype. See [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md).

## Licence

MIT. See [LICENSE](LICENSE).

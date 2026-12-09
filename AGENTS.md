# Working instructions

Maintain the one design system every Copacetic Builds app uses, and keep those apps current.

Read README.md before changing anything. Rules:

- Retheme only through `src/tokens.css`. Never edit `src/vendor/` or a synced copy inside an app.
- Every screen follows the anatomy in the README: shell header, page head, one body layout. New templates reuse it.
- A markup change lands in three places together: the CSS, the gallery page that shows it, and the React component that renders it.
- Bump `package.json` and add to `CHANGELOG.md` with every change, then run `npm run sync`.
- Keep `--cds-*` token and class names stable. Renaming one is a major version and needs every app updated.
- Sample data in the gallery is fictional. Never put real client names or people in it.
- No em dashes in docs or sample copy.

# Changelog

## 1.0.0 (8 December 2026)

- First public release. Source split into vendor (GOV.UK Frontend 6.5.1, MOJ Frontend 11.1.0), tokens, house layer and screen patterns.
- Palette: GOV.UK colours with a slight shift (softer ink, deeper brand blue, cooler greys, warmer focus yellow).
- Compact density: table cells now use `--cds-cell-padding-y` (8px, was 12px); list cells use the small type size.
- New screen patterns: stat strip, bulk bar, list footer, record tabs, two-column facts, side layout, section nav, process steps, consequences, danger zone, permission matrix, user cell and list. Pagination and `govuk-list` sized to the house type scale.
- Gallery with six templates: foundations, list view, record, process, actions, users.
- React components for every template, published to npm as `copacetic-design-system` and syncable into apps as source.
- `sync` and `status` scripts driven by a local app registry (`local/apps.json`).
- MIT licence; third-party notices for GOV.UK Frontend and MOJ Frontend.

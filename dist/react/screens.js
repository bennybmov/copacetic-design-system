import { jsx as _jsx, Fragment as _Fragment, jsxs as _jsxs } from "react/jsx-runtime";
import { cx } from "./core.js";
/* List view -------------------------------------------------------------- */
export function Stats({ items, link: Link = "a" }) {
    return (_jsx("ul", { className: "cds-stats", children: items.map((s, i) => {
            const body = (_jsxs(_Fragment, { children: [_jsx("span", { className: "cds-stats__value", children: s.value }), _jsx("span", { className: "cds-stats__label", children: s.label })] }));
            return (_jsx("li", { children: s.href ? (_jsx(Link, { className: "cds-stats__item", href: s.href, children: body })) : (_jsx("div", { className: "cds-stats__item", children: body })) }, i));
        }) }));
}
/** Wraps a list screen: tools (search, filters), optional bulk bar, the table, then the footer. */
export function RecordList({ tools, filters, bulk, footer, children }) {
    return (_jsxs("div", { className: "cds-record-list", children: [tools && (_jsx("form", { className: "cds-record-list__tools", role: "search", children: tools })), filters && (_jsxs("fieldset", { className: "cds-record-list__filters", style: { marginBottom: "var(--cds-space-3)" }, children: [_jsx("legend", { className: "govuk-visually-hidden", children: "Filter" }), filters] })), bulk, _jsx("div", { className: "cds-scroll-x", children: children }), footer] }));
}
export function SearchField({ id = "q", label, placeholder, defaultValue }) {
    return (_jsxs("div", { className: "govuk-form-group cds-record-list__search", children: [_jsx("label", { className: "govuk-label govuk-label--s", htmlFor: id, children: label }), _jsx("input", { className: "govuk-input", id: id, name: id, type: "search", placeholder: placeholder, defaultValue: defaultValue })] }));
}
/** A filter chip. As a link it filters by URL; pressed marks the active one. */
export function FilterChip({ href, pressed, count, link: Link = "a", children }) {
    return (_jsxs(Link, { className: "cds-filter-chip", href: href, "aria-current": pressed ? "page" : undefined, children: [children, count !== undefined && _jsx("span", { className: "cds-filter-chip__count", children: count })] }));
}
export function BulkBar({ count, children }) {
    if (count === 0)
        return null;
    return (_jsxs("div", { className: "cds-bulkbar", children: [_jsxs("span", { className: "cds-bulkbar__count", children: [count, " selected"] }), children] }));
}
export function DataTable({ columns, rows, rowKey, compact, caption, link: Link = "a", }) {
    return (_jsxs("table", { className: cx("govuk-table", compact && "cds-table--compact"), children: [caption && _jsx("caption", { className: "govuk-table__caption govuk-table__caption--s", children: caption }), _jsx("thead", { className: "govuk-table__head", children: _jsx("tr", { className: "govuk-table__row", children: columns.map((c) => (_jsx("th", { scope: "col", "aria-sort": c.sort, className: cx("govuk-table__header", c.numeric && "govuk-table__header--numeric"), children: c.sort && c.sortHref ? (_jsx(Link, { className: "cds-sort", href: c.sortHref, children: c.header })) : (c.header) }, c.key))) }) }), _jsx("tbody", { className: "govuk-table__body", children: rows.map((row) => (_jsx("tr", { className: "govuk-table__row", children: columns.map((c) => (_jsx("td", { className: cx("govuk-table__cell", c.numeric && "govuk-table__cell--numeric"), children: c.cell(row) }, c.key))) }, rowKey(row)))) })] }));
}
/** Title cell for a list row: linked name with a quiet subtitle. */
export function RowTitle({ href, title, subtitle, link: Link = "a" }) {
    return (_jsxs(_Fragment, { children: [_jsx(Link, { className: "govuk-link cds-record-list__title", href: href, children: title }), subtitle && _jsx("span", { className: "cds-record-list__subtitle", children: subtitle })] }));
}
export function ListFoot({ from, to, total, noun, pages, link: Link = "a", }) {
    return (_jsxs("div", { className: "cds-list-foot", children: [_jsxs("p", { className: "cds-record-list__count", children: ["Showing ", from, " to ", to, " of ", total, " ", noun] }), pages && pages.count > 1 && (_jsxs("nav", { className: "govuk-pagination", "aria-label": "Pages", children: [pages.current > 1 && (_jsx("div", { className: "govuk-pagination__prev", children: _jsx(Link, { className: "govuk-link govuk-pagination__link", href: pages.hrefFor(pages.current - 1), children: _jsx("span", { className: "govuk-pagination__link-title", children: "Previous" }) }) })), _jsx("ul", { className: "govuk-pagination__list", children: Array.from({ length: pages.count }, (_, i) => i + 1).map((n) => (_jsx("li", { className: cx("govuk-pagination__item", n === pages.current && "govuk-pagination__item--current"), children: _jsx(Link, { className: "govuk-link govuk-pagination__link", href: pages.hrefFor(n), "aria-current": n === pages.current ? "page" : undefined, children: n }) }, n))) }), pages.current < pages.count && (_jsx("div", { className: "govuk-pagination__next", children: _jsx(Link, { className: "govuk-link govuk-pagination__link", href: pages.hrefFor(pages.current + 1), children: _jsx("span", { className: "govuk-pagination__link-title", children: "Next" }) }) }))] }))] }));
}
/* Record ----------------------------------------------------------------- */
export function Chevron({ stages }) {
    const currentIndex = stages.findIndex((s) => s.state === "current" || s.state === "blocked");
    return (_jsx("div", { className: "cds-chevron", children: _jsx("ol", { className: "cds-chevron__stages", children: stages.map((s, i) => (_jsxs("li", { className: `cds-chevron__stage cds-chevron__stage--${s.state}`, "aria-current": i === currentIndex ? "step" : undefined, children: [_jsx("span", { className: "cds-chevron__name", children: s.name }), i === currentIndex && (_jsxs("span", { className: "cds-chevron__step", children: ["\u00A0\u00B7 step ", i + 1, " of ", stages.length] }))] }, i))) }) }));
}
export function RecordTabs({ items, link: Link = "a" }) {
    return (_jsx("ul", { className: "cds-tabs", children: items.map((t) => (_jsx("li", { children: _jsxs(Link, { className: "cds-tabs__link", href: t.href, "aria-current": t.current ? "page" : undefined, children: [t.label, t.count !== undefined && _jsx("span", { className: "cds-tabs__count", children: t.count })] }) }, t.href))) }));
}
/** Main column (8 of 12) and rail (4 of 12). */
export function RecordLayout({ rail, children }) {
    return (_jsxs("div", { className: "cds-grid", children: [_jsx("div", { className: "cds-record__main", children: children }), rail && _jsx("aside", { className: "cds-record__rail", children: rail })] }));
}
export function Block({ title, action, children }) {
    return (_jsxs("section", { className: "cds-block", children: [_jsxs("div", { className: "cds-block__head", children: [_jsx("h2", { className: "cds-block__title", children: title }), action] }), children] }));
}
/** The one thing that should happen next on this record. */
export function NextStep({ title, children }) {
    return (_jsxs("div", { className: "cds-next", children: [_jsx("h2", { className: "cds-block__title", children: title }), children] }));
}
export function Facts({ items, columns }) {
    return (_jsx("dl", { className: cx("cds-facts", columns === 2 && "cds-facts--cols"), children: items.map((f, i) => {
            const none = f.value === null || f.value === undefined || f.value === "";
            return (_jsxs("div", { className: cx("cds-facts__row", f.full && "cds-facts__row--full"), children: [_jsx("dt", { className: "cds-facts__key", children: f.key }), _jsx("dd", { className: cx("cds-facts__value", none && "cds-facts__value--none"), children: none ? "Not set" : f.value })] }, i));
        }) }));
}
export function Timeline({ items, empty = "Nothing yet." }) {
    if (!items.length)
        return _jsx("p", { className: "cds-timeline__none", children: empty });
    return (_jsx("ol", { className: "cds-timeline", children: items.map((t, i) => (_jsxs("li", { className: "cds-timeline__item", children: [_jsx("p", { className: "cds-timeline__what", children: t.what }), t.meta && _jsx("p", { className: "cds-timeline__meta", children: t.meta })] }, i))) }));
}
/* Process ---------------------------------------------------------------- */
export function Steps({ steps, link: Link = "a" }) {
    return (_jsx("ol", { className: "cds-steps", children: steps.map((s, i) => (_jsx("li", { className: cx("cds-steps__item", s.state !== "todo" && `cds-steps__item--${s.state}`), "aria-current": s.state === "current" ? "step" : undefined, children: s.state === "done" && s.href ? (_jsx(Link, { className: "cds-steps__link", href: s.href, children: s.label })) : (s.label) }, i))) }));
}
export function CheckAnswers({ title, rows, link: Link = "a" }) {
    return (_jsxs(_Fragment, { children: [title && _jsx("h2", { className: "govuk-heading-s", children: title }), _jsx("dl", { className: "govuk-summary-list cds-summary", children: rows.map((r) => (_jsxs("div", { className: "govuk-summary-list__row", children: [_jsx("dt", { className: "govuk-summary-list__key", children: r.key }), _jsx("dd", { className: "govuk-summary-list__value", children: r.value }), r.changeHref && (_jsx("dd", { className: "govuk-summary-list__actions", children: _jsxs(Link, { className: "govuk-link", href: r.changeHref, children: ["Change", _jsxs("span", { className: "govuk-visually-hidden", children: [" ", r.key.toLowerCase()] })] }) }))] }, r.key))) })] }));
}
export function Confirmation({ title, reference, next, actions }) {
    return (_jsxs(_Fragment, { children: [_jsxs("div", { className: "govuk-panel govuk-panel--confirmation", children: [_jsx("h1", { className: "govuk-panel__title", children: title }), reference && (_jsxs("div", { className: "govuk-panel__body", children: ["Reference", _jsx("br", {}), _jsx("strong", { className: "cds-confirmation__reference", children: reference })] }))] }), next && (_jsxs(_Fragment, { children: [_jsx("h2", { className: "govuk-heading-m", children: "What happens next" }), _jsx("div", { className: "govuk-body", children: next })] })), actions && _jsx("div", { className: "cds-confirmation__actions", children: actions })] }));
}
/* Actions ---------------------------------------------------------------- */
/** What will happen if they go ahead. Put it above the confirm button on any hard-to-undo action. */
export function Consequences({ title, items, danger }) {
    return (_jsxs("div", { className: cx("cds-consequences", danger && "cds-consequences--danger"), children: [_jsx("p", { className: "cds-consequences__title", children: title }), _jsx("ul", { children: items.map((item, i) => (_jsx("li", { children: item }, i))) })] }));
}
export function DangerZone({ items }) {
    return (_jsx("div", { className: "cds-danger", children: items.map((d, i) => (_jsxs("div", { className: "cds-danger__item", children: [_jsxs("div", { children: [_jsx("h2", { className: "cds-danger__title", children: d.title }), d.text && _jsx("p", { className: "cds-danger__text", children: d.text })] }), d.action] }, i))) }));
}
/* User management -------------------------------------------------------- */
export function PermissionMatrix({ roles, groups, }) {
    return (_jsx("div", { className: "cds-scroll-x", children: _jsxs("table", { className: "cds-matrix", children: [_jsx("thead", { children: _jsxs("tr", { children: [_jsx("th", { scope: "col", style: { textAlign: "left" }, children: "Permission" }), roles.map((r) => (_jsx("th", { scope: "col", children: r }, r)))] }) }), _jsx("tbody", { children: groups.flatMap((g) => [
                        _jsx("tr", { className: "cds-matrix__group", children: _jsx("th", { colSpan: roles.length + 1, scope: "colgroup", children: g.name }) }, `g-${g.name}`),
                        ...g.permissions.map((p) => (_jsxs("tr", { children: [_jsx("th", { scope: "row", children: p.label }), p.granted.map((yes, i) => (_jsx("td", { className: yes ? "cds-matrix__yes" : "cds-matrix__no", children: yes ? "Yes" : "No" }, i)))] }, `${g.name}-${p.label}`))),
                    ]) })] }) }));
}

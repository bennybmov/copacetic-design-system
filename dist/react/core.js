import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
export const cx = (...parts) => parts.filter(Boolean).join(" ");
/* Shell ------------------------------------------------------------------ */
export function ShellHeader({ org, app, homeHref = "/", nav = [], user, tools, link: Link = "a", }) {
    return (_jsx("header", { className: "cds-shell-header", children: _jsxs("div", { className: "govuk-width-container cds-shell-header__inner", children: [_jsxs(Link, { className: "cds-shell-header__app", href: homeHref, children: [_jsx("span", { className: "cds-shell-header__org", children: org }), " ", app] }), nav.length > 0 && (_jsx("nav", { className: "cds-shell-header__nav", "aria-label": "Main", children: nav.map((item) => (_jsx(Link, { className: "cds-shell-header__link", href: item.href, "aria-current": item.current ? "page" : undefined, children: item.label }, item.href))) })), tools && _jsx("div", { className: "cds-shell-header__tools", children: tools }), user && (_jsxs("div", { className: "cds-shell-header__user", children: [_jsx("span", { children: user.name }), user.role && _jsx("span", { className: "cds-shell-header__user-role", children: user.role }), user.extra] }))] }) }));
}
export function ShellMain({ children }) {
    return (_jsx("main", { id: "main", className: "govuk-width-container cds-shell-main", children: children }));
}
export function ShellFooter({ left, right }) {
    return (_jsx("footer", { className: "cds-shell-footer", children: _jsxs("div", { className: "govuk-width-container cds-shell-footer__inner", children: [_jsx("span", { children: left }), _jsx("span", { children: right })] }) }));
}
/* Page head: every screen starts with one -------------------------------- */
export function PageHead({ title, caption, back, tags, actions, where, hasTabs, link: Link = "a", }) {
    return (_jsxs("div", { className: cx("cds-page-head", hasTabs && "cds-page-head--tabs"), children: [back && (_jsx(Link, { className: "govuk-back-link", href: back.href, children: back.label })), _jsxs("div", { className: "cds-page-head__row", children: [_jsxs("div", { className: "cds-page-head__titles", children: [caption && _jsx("span", { className: "cds-page-head__caption", children: caption }), _jsx("h1", { className: "cds-page-head__title", children: title }), tags && _jsx("div", { className: "cds-page-head__tags", children: tags })] }), actions && _jsx("div", { className: "cds-page-head__actions", children: actions })] }), where && _jsx("div", { className: "cds-page-head__where", children: where })] }));
}
/** Six meanings only. Map every workflow status to one of them in the app. */
export function Tag({ tone, children }) {
    return _jsx("strong", { className: `cds-tag cds-tag--${tone}`, children: children });
}
export function Message({ kind = "success", children }) {
    return (_jsx("div", { className: `moj-alert moj-alert--${kind}`, role: kind === "error" ? "alert" : "region", "aria-label": kind, children: _jsx("div", { className: "moj-alert__content", children: children }) }));
}
export function ErrorSummary({ errors }) {
    if (!errors.length)
        return null;
    return (_jsx("div", { className: "govuk-error-summary", children: _jsxs("div", { role: "alert", children: [_jsx("h2", { className: "govuk-error-summary__title", children: "There is a problem" }), _jsx("div", { className: "govuk-error-summary__body", children: _jsx("ul", { className: "govuk-list govuk-error-summary__list", children: errors.map((e) => (_jsx("li", { children: _jsx("a", { href: e.href, children: e.text }) }, e.href))) }) })] }) }));
}
export function Empty({ title, text, action }) {
    return (_jsxs("div", { className: "cds-empty", children: [_jsx("h3", { className: "cds-empty__title", children: title }), text && _jsx("p", { className: "cds-empty__text", children: text }), action] }));
}
const buttonClass = (variant = "primary") => cx("govuk-button", variant === "secondary" && "govuk-button--secondary", variant === "warning" && "govuk-button--warning", variant === "go" && "cds-button--go");
export function Button({ variant, type = "submit", name, value, disabled, children, }) {
    return (_jsx("button", { className: buttonClass(variant), type: type, name: name, value: value, disabled: disabled, "aria-disabled": disabled || undefined, children: children }));
}
export function ButtonLink({ href, variant, link: Link = "a", children }) {
    return (_jsx(Link, { className: buttonClass(variant), href: href, children: children }));
}
/** Form actions: primary button first, then secondary actions and links. Always bottom left. */
export function Actions({ note, children }) {
    return (_jsxs("div", { className: "cds-actions", children: [children, note && _jsx("p", { className: "cds-actions__note", children: note })] }));
}
/* Form sections: label column on the left, fields on the right ----------- */
export function Section({ title, help, first, wide, sticky, children, }) {
    return (_jsxs("section", { className: cx("cds-section", first && "cds-section--first", wide && "cds-section--wide", sticky && "cds-section--actions"), children: [_jsxs("div", { className: "cds-section__label", children: [title && _jsx("h2", { className: "cds-section__title", children: title }), help && _jsx("p", { className: "cds-section__help", children: help })] }), _jsx("div", { className: "cds-section__body", children: children })] }));
}
/** A 12-column field grid. Give children a span class: cds-span-3, -4, -6, -8. */
export function Fields({ children }) {
    return _jsx("div", { className: "cds-fields", children: children });
}
export function Field({ id, label, hint, error, span, children, }) {
    return (_jsxs("div", { className: cx("govuk-form-group", Boolean(error) && "govuk-form-group--error", span && `cds-span-${span}`), children: [_jsx("label", { className: "govuk-label", htmlFor: id, children: label }), hint && (_jsx("div", { className: "govuk-hint", id: `${id}-hint`, children: hint })), error && (_jsxs("p", { className: "govuk-error-message", id: `${id}-error`, children: [_jsx("span", { className: "govuk-visually-hidden", children: "Error:" }), " ", error] })), children] }));
}
/* Side layout: narrow nav column plus main column ------------------------ */
export function SideLayout({ nav, navLabel, narrow, children }) {
    return (_jsxs("div", { className: "cds-layout", children: [_jsx("nav", { className: "cds-layout__nav", "aria-label": navLabel, children: nav }), _jsx("div", { className: cx("cds-layout__main", narrow && "cds-layout__main--narrow"), children: children })] }));
}
export function SubNav({ items, link: Link = "a" }) {
    return (_jsx("ul", { className: "cds-subnav", children: items.map((item) => (_jsx("li", { children: _jsx(Link, { className: "cds-subnav__link", href: item.href, "aria-current": item.current ? "page" : undefined, children: item.label }) }, item.href))) }));
}
/* People ----------------------------------------------------------------- */
export function Avatar({ name, size }) {
    const initials = name
        .split(/\s+/)
        .filter(Boolean)
        .slice(0, 2)
        .map((w) => w[0].toUpperCase())
        .join("");
    return (_jsx("span", { className: cx("cds-avatar", size && `cds-avatar--${size}`), "aria-hidden": "true", children: initials }));
}
export function UserCell({ name, sub }) {
    return (_jsxs("div", { className: "cds-user-cell", children: [_jsx(Avatar, { name: name, size: "s" }), _jsxs("div", { children: [_jsx("span", { className: "cds-user-cell__name", children: name }), sub && _jsx("span", { className: "cds-user-cell__email", children: sub })] })] }));
}
export function UserList({ people }) {
    return (_jsx("ul", { className: "cds-user-list", children: people.map((p) => (_jsx("li", { className: "cds-user-list__item", children: _jsx(UserCell, { name: p.name, sub: p.sub }) }, p.name))) }));
}

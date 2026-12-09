"use client";
import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
// Copacetic design system: the "more actions" menu on a record's page head. The only component that needs client JavaScript.
// https://github.com/bennybmov/copacetic-design-system (MIT). If this file sits inside an app, it is a synced copy: change the source instead.
import { useEffect, useId, useRef, useState } from "react";
export function Menu({ label = "More actions", items }) {
    const [open, setOpen] = useState(false);
    const id = useId();
    const root = useRef(null);
    useEffect(() => {
        if (!open)
            return;
        const close = (e) => {
            if (e instanceof KeyboardEvent ? e.key === "Escape" : !root.current?.contains(e.target))
                setOpen(false);
        };
        document.addEventListener("click", close);
        document.addEventListener("keydown", close);
        return () => {
            document.removeEventListener("click", close);
            document.removeEventListener("keydown", close);
        };
    }, [open]);
    return (_jsxs("div", { className: "cds-menu", ref: root, children: [_jsx("button", { className: "govuk-button govuk-button--secondary cds-menu__toggle", type: "button", "aria-expanded": open, "aria-controls": id, "aria-label": label, onClick: () => setOpen(!open), children: _jsxs("span", { className: "cds-menu__icon", "aria-hidden": "true", children: [_jsx("span", {}), _jsx("span", {}), _jsx("span", {})] }) }), _jsx("ul", { className: "cds-menu__list", id: id, hidden: !open, children: items.map((item) => (_jsx("li", { children: _jsx("a", { className: `cds-menu__item${item.warning ? " cds-menu__item--warning" : ""}`, href: item.href, children: item.label }) }, item.href))) })] }));
}

import type { ElementType, ReactNode } from "react";
export declare const cx: (...parts: (string | false | null | undefined)[]) => string;
/** Anything that renders an anchor: "a" or Next's Link. */
export type LinkLike = ElementType<{
    href: string;
    className?: string;
    children?: ReactNode;
    "aria-current"?: "page" | "step";
}>;
export type NavItem = {
    href: string;
    label: ReactNode;
    current?: boolean;
    count?: number;
};
export declare function ShellHeader({ org, app, homeHref, nav, user, tools, link: Link, }: {
    org: string;
    app: ReactNode;
    homeHref?: string;
    nav?: NavItem[];
    user?: {
        name: ReactNode;
        role?: ReactNode;
        extra?: ReactNode;
    };
    tools?: ReactNode;
    link?: LinkLike;
}): import("react").JSX.Element;
export declare function ShellMain({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function ShellFooter({ left, right }: {
    left?: ReactNode;
    right?: ReactNode;
}): import("react").JSX.Element;
export declare function PageHead({ title, caption, back, tags, actions, where, hasTabs, link: Link, }: {
    title: ReactNode;
    caption?: ReactNode;
    back?: {
        href: string;
        label: ReactNode;
    };
    tags?: ReactNode;
    /** Primary actions, right-aligned. One primary button at most. */
    actions?: ReactNode;
    /** Stage chevron or other "where am I" strip under the title. */
    where?: ReactNode;
    /** Set when RecordTabs follows, so the tabs draw the bottom line. */
    hasTabs?: boolean;
    link?: LinkLike;
}): import("react").JSX.Element;
export type Tone = "waiting" | "progress" | "done" | "blocked" | "expiring" | "ended";
/** Six meanings only. Map every workflow status to one of them in the app. */
export declare function Tag({ tone, children }: {
    tone: Tone;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Message({ kind, children }: {
    kind?: "success" | "information" | "warning" | "error";
    children: ReactNode;
}): import("react").JSX.Element;
export declare function ErrorSummary({ errors }: {
    errors: {
        href: string;
        text: ReactNode;
    }[];
}): import("react").JSX.Element | null;
export declare function Empty({ title, text, action }: {
    title: ReactNode;
    text?: ReactNode;
    action?: ReactNode;
}): import("react").JSX.Element;
type ButtonVariant = "primary" | "secondary" | "warning" | "go";
export declare function Button({ variant, type, name, value, disabled, children, }: {
    variant?: ButtonVariant;
    type?: "submit" | "button";
    name?: string;
    value?: string;
    disabled?: boolean;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function ButtonLink({ href, variant, link: Link, children }: {
    href: string;
    variant?: ButtonVariant;
    link?: LinkLike;
    children: ReactNode;
}): import("react").JSX.Element;
/** Form actions: primary button first, then secondary actions and links. Always bottom left. */
export declare function Actions({ note, children }: {
    note?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Section({ title, help, first, wide, sticky, children, }: {
    title?: ReactNode;
    help?: ReactNode;
    first?: boolean;
    wide?: boolean;
    /** The bar holding a long form's actions; sticks to the bottom of the screen. */
    sticky?: boolean;
    children: ReactNode;
}): import("react").JSX.Element;
/** A 12-column field grid. Give children a span class: cds-span-3, -4, -6, -8. */
export declare function Fields({ children }: {
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Field({ id, label, hint, error, span, children, }: {
    id: string;
    label: ReactNode;
    hint?: ReactNode;
    error?: ReactNode;
    span?: 2 | 3 | 4 | 5 | 6 | 8;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function SideLayout({ nav, navLabel, narrow, children }: {
    nav: ReactNode;
    navLabel: string;
    narrow?: boolean;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function SubNav({ items, link: Link }: {
    items: NavItem[];
    link?: LinkLike;
}): import("react").JSX.Element;
export declare function Avatar({ name, size }: {
    name: string;
    size?: "s" | "l" | "xl";
}): import("react").JSX.Element;
export declare function UserCell({ name, sub }: {
    name: string;
    sub?: ReactNode;
}): import("react").JSX.Element;
export declare function UserList({ people }: {
    people: {
        name: string;
        sub?: ReactNode;
    }[];
}): import("react").JSX.Element;
export {};

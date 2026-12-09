import type { ReactNode } from "react";
import { type LinkLike, type NavItem } from "./core.js";
export declare function Stats({ items, link: Link }: {
    items: {
        label: ReactNode;
        value: ReactNode;
        href?: string;
    }[];
    link?: LinkLike;
}): import("react").JSX.Element;
/** Wraps a list screen: tools (search, filters), optional bulk bar, the table, then the footer. */
export declare function RecordList({ tools, filters, bulk, footer, children }: {
    tools?: ReactNode;
    filters?: ReactNode;
    bulk?: ReactNode;
    footer?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function SearchField({ id, label, placeholder, defaultValue }: {
    id?: string;
    label: ReactNode;
    placeholder?: string;
    defaultValue?: string;
}): import("react").JSX.Element;
/** A filter chip. As a link it filters by URL; pressed marks the active one. */
export declare function FilterChip({ href, pressed, count, link: Link, children }: {
    href: string;
    pressed?: boolean;
    count?: number;
    link?: LinkLike;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function BulkBar({ count, children }: {
    count: number;
    children: ReactNode;
}): import("react").JSX.Element | null;
export type Column<Row> = {
    key: string;
    header: ReactNode;
    cell: (row: Row) => ReactNode;
    numeric?: boolean;
    /** "ascending" | "descending" | "none" to show a sort control; omit for unsortable. */
    sort?: "ascending" | "descending" | "none";
    sortHref?: string;
};
export declare function DataTable<Row>({ columns, rows, rowKey, compact, caption, link: Link, }: {
    columns: Column<Row>[];
    rows: Row[];
    rowKey: (row: Row) => string;
    compact?: boolean;
    caption?: ReactNode;
    link?: LinkLike;
}): import("react").JSX.Element;
/** Title cell for a list row: linked name with a quiet subtitle. */
export declare function RowTitle({ href, title, subtitle, link: Link }: {
    href: string;
    title: ReactNode;
    subtitle?: ReactNode;
    link?: LinkLike;
}): import("react").JSX.Element;
export declare function ListFoot({ from, to, total, noun, pages, link: Link, }: {
    from: number;
    to: number;
    total: number;
    noun: string;
    pages?: {
        current: number;
        hrefFor: (page: number) => string;
        count: number;
    };
    link?: LinkLike;
}): import("react").JSX.Element;
export declare function Chevron({ stages }: {
    stages: {
        name: ReactNode;
        state: "done" | "current" | "blocked" | "todo";
    }[];
}): import("react").JSX.Element;
export declare function RecordTabs({ items, link: Link }: {
    items: NavItem[];
    link?: LinkLike;
}): import("react").JSX.Element;
/** Main column (8 of 12) and rail (4 of 12). */
export declare function RecordLayout({ rail, children }: {
    rail?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Block({ title, action, children }: {
    title: ReactNode;
    action?: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
/** The one thing that should happen next on this record. */
export declare function NextStep({ title, children }: {
    title: ReactNode;
    children: ReactNode;
}): import("react").JSX.Element;
export declare function Facts({ items, columns }: {
    items: {
        key: ReactNode;
        value: ReactNode;
        full?: boolean;
    }[];
    columns?: 2;
}): import("react").JSX.Element;
export declare function Timeline({ items, empty }: {
    items: {
        what: ReactNode;
        meta?: ReactNode;
    }[];
    empty?: ReactNode;
}): import("react").JSX.Element;
export declare function Steps({ steps, link: Link }: {
    steps: {
        label: ReactNode;
        href?: string;
        state: "done" | "current" | "todo";
    }[];
    link?: LinkLike;
}): import("react").JSX.Element;
export declare function CheckAnswers({ title, rows, link: Link }: {
    title?: ReactNode;
    rows: {
        key: string;
        value: ReactNode;
        changeHref?: string;
    }[];
    link?: LinkLike;
}): import("react").JSX.Element;
export declare function Confirmation({ title, reference, next, actions }: {
    title: ReactNode;
    reference?: ReactNode;
    next?: ReactNode;
    actions?: ReactNode;
}): import("react").JSX.Element;
/** What will happen if they go ahead. Put it above the confirm button on any hard-to-undo action. */
export declare function Consequences({ title, items, danger }: {
    title: ReactNode;
    items: ReactNode[];
    danger?: boolean;
}): import("react").JSX.Element;
export declare function DangerZone({ items }: {
    items: {
        title: ReactNode;
        text?: ReactNode;
        action: ReactNode;
    }[];
}): import("react").JSX.Element;
export declare function PermissionMatrix({ roles, groups, }: {
    roles: string[];
    groups: {
        name: string;
        permissions: {
            label: string;
            granted: boolean[];
        }[];
    }[];
}): import("react").JSX.Element;

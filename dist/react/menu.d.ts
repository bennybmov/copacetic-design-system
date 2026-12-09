import { type ReactNode } from "react";
export declare function Menu({ label, items }: {
    label?: string;
    items: {
        href: string;
        label: ReactNode;
        warning?: boolean;
    }[];
}): import("react").JSX.Element;

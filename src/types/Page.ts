import { ReactNode } from "react";

export interface Page {
    id: string;
    title?: string;
    component?: ReactNode;
}
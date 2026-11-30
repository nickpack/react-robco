import type { ReactNode } from 'react';

export interface StatRow {
    /** Stable key; defaults to the label when it is a string. */
    id?: string;
    label: ReactNode;
    value: ReactNode;
}

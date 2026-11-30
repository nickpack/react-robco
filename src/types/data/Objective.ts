import type { ReactNode } from 'react';

export interface Objective {
    /** Stable key; defaults to the label when it is a string. */
    id?: string;
    label: ReactNode;
    /** Completed objectives are ticked and dimmed. */
    done?: boolean;
    /** Marks the objective as optional. */
    optional?: boolean;
}

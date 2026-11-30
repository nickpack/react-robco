import type { ReactNode } from 'react';

export interface SelectListItem {
    /** Unique identifier for the item. */
    value: string;
    label: ReactNode;
    /** Trailing detail such as a quantity, e.g. `(3)`. */
    meta?: ReactNode;
    /** Show the filled square marker, as for an equipped item. */
    marked?: boolean;
    disabled?: boolean;
}

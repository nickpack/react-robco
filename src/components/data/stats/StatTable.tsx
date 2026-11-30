import React from 'react';

import type { StatRow } from '../../../types/data/StatRow';
import { cx } from '../../../utils/cx';
import styles from './StatTable.module.scss';

export interface StatTableProps
    extends Omit<React.ComponentPropsWithRef<'dl'>, 'children'> {
    rows: readonly StatRow[];
    /**
     * `shaded` rows on bars (inventory stats) or `plain` rows (the DATA
     * stats list). Defaults to `shaded`.
     */
    variant?: 'shaded' | 'plain';
}

/**
 * Label/value rows on shaded bars, as used for item and character stats.
 */
export const StatTable: React.FC<StatTableProps> = ({
    rows,
    variant = 'shaded',
    className,
    ...rest
}) => (
    <dl {...rest} className={cx(styles.root, styles[variant], className)}>
        {rows.map((row, index) => (
            <div
                key={
                    row.id ??
                    (typeof row.label === 'string' ? row.label : index)
                }
                className={styles.row}
            >
                <dt className={styles.label}>{row.label}</dt>
                <dd className={styles.value}>{row.value}</dd>
            </div>
        ))}
    </dl>
);

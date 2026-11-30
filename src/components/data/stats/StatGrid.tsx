import React from 'react';

import type { StatRow } from '../../../types/data/StatRow';
import { cx } from '../../../utils/cx';
import styles from './StatGrid.module.scss';

export interface StatGridProps
    extends Omit<React.ComponentPropsWithRef<'dl'>, 'children'> {
    /** Each stat becomes a tile; `label` may be an icon. */
    items: readonly StatRow[];
}

/**
 * A row of compact label and value tiles, like the damage and resistance
 * readouts on the Pip-Boy STAT screen.
 */
export const StatGrid: React.FC<StatGridProps> = ({
    items,
    className,
    ...rest
}) => (
    <dl {...rest} className={cx(styles.root, className)}>
        {items.map((item, index) => (
            <div
                key={
                    item.id ??
                    (typeof item.label === 'string' ? item.label : index)
                }
                className={styles.tile}
            >
                <dt className={styles.label}>{item.label}</dt>
                <dd className={styles.value}>{item.value}</dd>
            </div>
        ))}
    </dl>
);

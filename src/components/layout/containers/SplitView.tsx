import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './SplitView.module.scss';

export interface SplitViewProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'children'> {
    /** The left-hand column, typically a {@link SelectList}. */
    list: React.ReactNode;
    /** The right-hand column, typically an {@link ItemDetail}. */
    detail: React.ReactNode;
}

/**
 * A two-column list and detail arrangement, as used by most Pip-Boy screens.
 * Stacks into a single column when its container is narrow.
 */
export const SplitView: React.FC<SplitViewProps> = ({
    list,
    detail,
    className,
    ...rest
}) => (
    <div {...rest} className={cx(styles.root, className)}>
        <div className={styles.grid}>
            <div className={styles.list}>{list}</div>
            <div className={styles.detail}>{detail}</div>
        </div>
    </div>
);

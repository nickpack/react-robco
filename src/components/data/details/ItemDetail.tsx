import React from 'react';

import type { StatRow } from '../../../types/data/StatRow';
import { cx } from '../../../utils/cx';
import { Heading, HeadingLevel } from '../../typography/static/Heading';
import { StatTable } from '../stats/StatTable';
import styles from './ItemDetail.module.scss';

export interface ItemDetailProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'title'> {
    /** Shown centred above everything else, typically a {@link PhosphorImage}. */
    image?: React.ReactNode;
    /** Heading for the item. */
    title?: React.ReactNode;
    /** Semantic level of the title. Defaults to 3. */
    headingLevel?: HeadingLevel;
    /** Stats shown as shaded rows beneath the image. */
    stats?: readonly StatRow[];
}

/**
 * A detail pane for the selected item: an illustration, a stats block and a
 * description (children). Pairs with {@link SelectList} in a
 * {@link SplitView}, as on the Pip-Boy inventory.
 */
export const ItemDetail: React.FC<ItemDetailProps> = ({
    image,
    title,
    headingLevel = 3,
    stats,
    className,
    children,
    ...rest
}) => (
    <div {...rest} className={cx(styles.root, className)}>
        {image !== undefined && <div className={styles.image}>{image}</div>}
        {title !== undefined && (
            <Heading level={headingLevel} className={styles.title}>
                {title}
            </Heading>
        )}
        {stats !== undefined && stats.length > 0 && <StatTable rows={stats} />}
        {children !== undefined && (
            <div className={styles.description}>{children}</div>
        )}
    </div>
);

import React from 'react';

import type { Objective } from '../../../types/data/Objective';
import { cx } from '../../../utils/cx';
import { VisuallyHidden } from '../../display/accessibility/VisuallyHidden';
import styles from './ObjectiveList.module.scss';

export interface ObjectiveListProps
    extends Omit<React.ComponentPropsWithRef<'ul'>, 'children'> {
    items: readonly Objective[];
}

/**
 * A checklist of objectives or tasks with checkbox markers, like the quest
 * objectives on the Pip-Boy DATA screen.
 */
export const ObjectiveList: React.FC<ObjectiveListProps> = ({
    items,
    className,
    ...rest
}) => (
    <ul {...rest} className={cx(styles.root, className)}>
        {items.map((item, index) => (
            <li
                key={
                    item.id ??
                    (typeof item.label === 'string' ? item.label : index)
                }
                className={cx(styles.item, item.done && styles.done)}
            >
                <span aria-hidden className={styles.box}>
                    {item.done ? '■' : '□'}
                </span>
                <span>
                    {item.label}
                    {item.optional && (
                        <span className={styles.optional}> (Optional)</span>
                    )}
                    {item.done && <VisuallyHidden> (completed)</VisuallyHidden>}
                </span>
            </li>
        ))}
    </ul>
);

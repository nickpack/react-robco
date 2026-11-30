import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './Panel.module.scss';

export interface PanelProps
    extends Omit<React.ComponentPropsWithRef<'section'>, 'title'> {
    /** Title set into the top border. */
    title?: React.ReactNode;
    /** Class name for the bordered body. */
    bodyClassName?: string;
}

/**
 * A bordered box with an optional title set into its top edge.
 */
export const Panel: React.FC<PanelProps> = ({
    title,
    className,
    bodyClassName,
    children,
    ...rest
}) => (
    <section
        {...rest}
        className={cx(
            styles.root,
            title === undefined && styles.untitled,
            className,
        )}
    >
        {title !== undefined && (
            <header className={styles.header}>
                <span className={styles.title}>{title}</span>
            </header>
        )}
        <div className={cx(styles.body, bodyClassName)}>{children}</div>
    </section>
);

import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './StatusBar.module.scss';

/**
 * A row of filled cells for at-a-glance information, like the Pip-Boy
 * footer. Compose with {@link StatusBarItem}.
 */
export const StatusBar: React.FC<React.ComponentPropsWithRef<'div'>> = ({
    className,
    ...rest
}) => <div {...rest} className={cx(styles.root, className)} />;

export interface StatusBarItemProps extends React.ComponentPropsWithRef<'div'> {
    /** Take up the remaining space. Defaults to false. */
    grow?: boolean;
    /** Text alignment within the cell. Defaults to `start`. */
    align?: 'start' | 'center' | 'end';
}

export const StatusBarItem: React.FC<StatusBarItemProps> = ({
    grow = false,
    align = 'start',
    className,
    ...rest
}) => (
    <div
        {...rest}
        className={cx(
            styles.item,
            grow && styles.grow,
            styles[align],
            className,
        )}
    />
);

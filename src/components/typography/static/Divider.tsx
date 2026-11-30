import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './Divider.module.scss';

export interface DividerProps extends React.ComponentPropsWithRef<'hr'> {
    /** Line style. Defaults to `solid`. */
    variant?: 'solid' | 'dashed' | 'double';
}

/**
 * A horizontal rule in the active phosphor colour.
 */
export const Divider: React.FC<DividerProps> = ({
    variant = 'solid',
    className,
    ...rest
}) => <hr {...rest} className={cx(styles.root, styles[variant], className)} />;

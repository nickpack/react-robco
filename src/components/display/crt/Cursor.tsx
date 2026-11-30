import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './Cursor.module.scss';

export interface CursorProps extends React.ComponentPropsWithRef<'span'> {
    /** Whether the cursor blinks. Defaults to true. */
    blink?: boolean;
}

/**
 * The blinking block cursor. Purely decorative, so hidden from assistive
 * technology.
 */
export const Cursor: React.FC<CursorProps> = ({
    blink = true,
    className,
    ...rest
}) => (
    <span
        aria-hidden
        {...rest}
        className={cx(styles.root, blink && styles.blink, className)}
    />
);

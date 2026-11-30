import React from 'react';

import { cx } from '../../utils/cx';
import styles from './Notice.module.scss';

export interface NoticeProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'prefix'> {
    /**
     * `info` and `warning` are announced politely; `error` interrupts and
     * is shown inverted. Defaults to `info`.
     */
    variant?: 'info' | 'warning' | 'error';
    /** Text before the message. Defaults to `>` / `WARNING:` / `ERROR:`. */
    prefix?: React.ReactNode;
}

const PREFIXES = {
    info: '>',
    warning: 'WARNING:',
    error: 'ERROR:',
} as const;

/**
 * A system message, such as `ERROR: ACCESS DENIED`.
 */
export const Notice: React.FC<NoticeProps> = ({
    variant = 'info',
    prefix = PREFIXES[variant],
    className,
    children,
    ...rest
}) => (
    <div
        role={variant === 'error' ? 'alert' : 'status'}
        {...rest}
        className={cx(styles.root, styles[variant], className)}
    >
        {prefix !== null && (
            <>
                <span className={styles.prefix}>{prefix}</span>{' '}
            </>
        )}
        <span>{children}</span>
    </div>
);

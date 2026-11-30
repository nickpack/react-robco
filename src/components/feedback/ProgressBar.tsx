import React from 'react';

import { cx } from '../../utils/cx';
// Shares the meter's look, so the two bars match.
import styles from '../data/readouts/Meter.module.scss';

export interface ProgressBarProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'children'> {
    /** Progress from 0 to `max`. Omit for an indeterminate bar. */
    value?: number;
    /** Defaults to 100. */
    max?: number;
    /** Accessible name for the task in progress. */
    label: string;
    /** Show the percentage after the bar. Defaults to true. */
    showPercent?: boolean;
}

/**
 * Progress through a task, or an indeterminate busy indicator when `value`
 * is omitted.
 */
export const ProgressBar: React.FC<ProgressBarProps> = ({
    value,
    max = 100,
    label,
    showPercent = true,
    className,
    ...rest
}) => {
    const indeterminate = value === undefined;
    const ratio = indeterminate
        ? 0
        : Math.min(1, Math.max(0, max > 0 ? value / max : 0));

    return (
        <div {...rest} className={cx(styles.root, className)}>
            <div
                role="progressbar"
                aria-label={label}
                aria-valuenow={indeterminate ? undefined : value}
                aria-valuemin={indeterminate ? undefined : 0}
                aria-valuemax={indeterminate ? undefined : max}
                className={cx(
                    styles.track,
                    indeterminate && styles.indeterminate,
                )}
                style={{ '--robco-meter-ratio': ratio } as React.CSSProperties}
            >
                <div className={styles.fill} />
            </div>
            {showPercent && !indeterminate && (
                <span aria-hidden className={styles.value}>
                    {Math.round(ratio * 100)}%
                </span>
            )}
        </div>
    );
};

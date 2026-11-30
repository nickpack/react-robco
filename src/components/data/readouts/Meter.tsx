import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './Meter.module.scss';

export interface MeterProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'children'> {
    /** The current value. */
    value: number;
    /** The minimum value. Defaults to 0. */
    min?: number;
    /** The maximum value. Defaults to 100. */
    max?: number;
    /** Visible label shown before the bar, e.g. `HP`. */
    label?: React.ReactNode;
    /**
     * Accessible name when there is no string `label`. Falls back to the
     * label text.
     */
    'aria-label'?: string;
    /** Show `value/max` after the bar. Defaults to false. */
    showValue?: boolean;
    /** Split the bar into this many discrete blocks. */
    segments?: number;
}

const clampRatio = (value: number, min: number, max: number) =>
    max <= min ? 0 : Math.min(1, Math.max(0, (value - min) / (max - min)));

/**
 * A horizontal gauge for a known quantity, such as health or experience.
 */
export const Meter: React.FC<MeterProps> = ({
    value,
    min = 0,
    max = 100,
    label,
    showValue = false,
    segments,
    className,
    style,
    'aria-label': ariaLabel,
    ...rest
}) => {
    const ratio = clampRatio(value, min, max);

    return (
        <div {...rest} className={cx(styles.root, className)} style={style}>
            {label !== undefined && (
                <span aria-hidden className={styles.label}>
                    {label}
                </span>
            )}
            <div
                role="meter"
                aria-label={
                    ariaLabel ?? (typeof label === 'string' ? label : undefined)
                }
                aria-valuenow={value}
                aria-valuemin={min}
                aria-valuemax={max}
                className={cx(
                    styles.track,
                    Boolean(segments) && styles.segmented,
                )}
                style={
                    {
                        '--robco-meter-ratio': ratio,
                        '--robco-meter-segments': segments,
                    } as React.CSSProperties
                }
            >
                <div className={styles.fill} />
            </div>
            {showValue && (
                <span aria-hidden className={styles.value}>
                    {value}/{max}
                </span>
            )}
        </div>
    );
};

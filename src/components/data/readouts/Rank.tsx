import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './Rank.module.scss';

export interface RankProps
    extends Omit<React.ComponentPropsWithRef<'span'>, 'children'> {
    /** The current rank; rounded and clamped to `0..max`. */
    value: number;
    /** The number of ranks available. Defaults to 5. */
    max?: number;
    /** What is being ranked, used in the accessible name. */
    label?: string;
    /** The filled and empty symbols. Defaults to stars. */
    symbols?: readonly [filled: string, empty: string];
}

const STAR_SYMBOLS: readonly [filled: string, empty: string] = ['★', '☆'];

/**
 * A rating or skill level shown as filled and empty stars, like a perk rank.
 */
export const Rank: React.FC<RankProps> = ({
    value,
    max = 5,
    label,
    symbols = STAR_SYMBOLS,
    className,
    ...rest
}) => {
    const filled = Math.min(max, Math.max(0, Math.round(value)));
    const description = `${String(filled)} of ${String(max)}`;

    return (
        <span
            role="img"
            aria-label={label ? `${label}: ${description}` : description}
            {...rest}
            className={cx(styles.root, className)}
        >
            {Array.from({ length: max }, (_, index) => (
                <span
                    key={index}
                    aria-hidden
                    className={index < filled ? styles.filled : styles.empty}
                >
                    {index < filled ? symbols[0] : symbols[1]}
                </span>
            ))}
        </span>
    );
};

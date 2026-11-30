import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './Heading.module.scss';

export type HeadingLevel = 1 | 2 | 3 | 4 | 5 | 6;

export interface HeadingProps extends React.ComponentPropsWithRef<'h1'> {
    /** The semantic heading level. Defaults to 1. */
    level?: HeadingLevel;
    /**
     * `plain` text, an `underline` rule, or an `inverted` highlighted block.
     * Defaults to `plain`.
     */
    variant?: 'plain' | 'underline' | 'inverted';
}

/**
 * A terminal heading. Level controls semantics and size; variant controls
 * the treatment.
 */
export const Heading: React.FC<HeadingProps> = ({
    level = 1,
    variant = 'plain',
    className,
    ...rest
}) => {
    const Tag = `h${String(level)}` as 'h1';
    return (
        <Tag
            {...rest}
            className={cx(
                styles.root,
                styles[`level${String(level)}`],
                variant !== 'plain' && styles[variant],
                className,
            )}
        />
    );
};

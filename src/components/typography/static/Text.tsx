import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './Text.module.scss';

export type TextElement =
    | 'p'
    | 'span'
    | 'div'
    | 'pre'
    | 'small'
    | 'strong'
    | 'em';

export interface TextProps extends React.HTMLAttributes<HTMLElement> {
    /** The element to render. Defaults to `p`. */
    as?: TextElement;
    /** `normal`, `dim` (secondary) or `inverted` (highlighted). */
    tone?: 'normal' | 'dim' | 'inverted';
    /** Render in upper case, as most terminal output is. */
    uppercase?: boolean;
    ref?: React.Ref<HTMLElement>;
}

/**
 * Body copy in the terminal style.
 */
export const Text: React.FC<TextProps> = ({
    as: Tag = 'p',
    tone = 'normal',
    uppercase = false,
    className,
    ...rest
}) => (
    <Tag
        {...(rest as React.HTMLAttributes<HTMLElement>)}
        className={cx(
            styles.root,
            Tag === 'p' && styles.paragraph,
            tone !== 'normal' && styles[tone],
            uppercase && styles.uppercase,
            className,
        )}
    />
);

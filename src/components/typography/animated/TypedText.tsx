import React from 'react';

import { useTypewriter } from '../../../hooks/useTypewriter';
import { cx } from '../../../utils/cx';
import { VisuallyHidden } from '../../display/accessibility/VisuallyHidden';
import { Cursor } from '../../display/crt/Cursor';
import styles from './TypedText.module.scss';

export type TypedTextElement = 'span' | 'p' | 'div' | 'h1' | 'h2' | 'h3' | 'li';

export interface TypedTextProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'children'> {
    /** The text to type out. */
    text: string;
    /** Milliseconds per character. Defaults to 35. */
    speed?: number;
    /** Milliseconds to wait before typing starts. */
    startDelay?: number;
    /** When false the text is shown immediately. Defaults to true. */
    animate?: boolean;
    /**
     * Show a block cursor: `true` always, `'typing'` only while typing, or
     * `false` never. Defaults to `'typing'`.
     */
    cursor?: boolean | 'typing';
    /** The element to render. Defaults to `span`. */
    as?: TypedTextElement;
    /** Called once the text is fully revealed. */
    onComplete?: () => void;
    ref?: React.Ref<HTMLElement>;
}

/**
 * Text that types itself out character by character. The full text is
 * always available to screen readers, which never hear the animation.
 */
export const TypedText: React.FC<TypedTextProps> = ({
    text,
    speed,
    startDelay,
    animate = true,
    cursor = 'typing',
    as: Tag = 'span',
    onComplete,
    className,
    ...rest
}) => {
    const { output, done } = useTypewriter(text, {
        speed,
        startDelay,
        enabled: animate,
        onComplete,
    });
    const showCursor = cursor === true || (cursor === 'typing' && !done);

    return (
        <Tag
            {...(rest as React.HTMLAttributes<HTMLElement>)}
            className={cx(styles.root, className)}
        >
            <VisuallyHidden>{text}</VisuallyHidden>
            <span aria-hidden>
                {output}
                {showCursor && <Cursor blink={done} />}
            </span>
        </Tag>
    );
};

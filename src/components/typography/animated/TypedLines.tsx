import React, { useEffect, useRef, useState } from 'react';

import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion';
import { cx } from '../../../utils/cx';
import { Cursor } from '../../display/crt/Cursor';
import styles from './TypedLines.module.scss';
import { TypedText } from './TypedText';

export interface TypedLinesProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'children'> {
    /**
     * Lines to type, in order. To restart the sequence with new lines, give
     * the component a new `key`.
     */
    lines: readonly string[];
    /** Milliseconds per character. Defaults to 35. */
    speed?: number;
    /** Milliseconds to pause between lines. Defaults to 250. */
    lineDelay?: number;
    /** Milliseconds to wait before the first line. */
    startDelay?: number;
    /** When false every line is shown immediately. Defaults to true. */
    animate?: boolean;
    /** Leave a blinking cursor after the final line. Defaults to false. */
    cursor?: boolean;
    /**
     * Let any key press or click jump to the end of the sequence. Defaults
     * to false.
     */
    skippable?: boolean;
    /** Called after each line finishes, with its index. */
    onLineComplete?: (index: number) => void;
    /** Called once every line has been revealed. */
    onComplete?: () => void;
}

/**
 * Types a sequence of lines one after another, the way terminal output and
 * boot messages appear.
 */
export const TypedLines: React.FC<TypedLinesProps> = ({
    lines,
    speed,
    lineDelay = 250,
    startDelay = 0,
    animate = true,
    cursor = false,
    skippable = false,
    onLineComplete,
    onComplete,
    className,
    ...rest
}) => {
    const reducedMotion = usePrefersReducedMotion();
    const animating = animate && !reducedMotion;
    const [current, setCurrent] = useState(0);
    const index = animating ? current : lines.length;
    const done = index >= lines.length;

    const onCompleteRef = useRef(onComplete);
    useEffect(() => {
        onCompleteRef.current = onComplete;
    });

    useEffect(() => {
        if (done) {
            onCompleteRef.current?.();
        }
    }, [done]);

    useEffect(() => {
        if (!skippable || done) {
            return;
        }
        const skip = () => {
            setCurrent(lines.length);
        };
        window.addEventListener('keydown', skip);
        window.addEventListener('pointerdown', skip);
        return () => {
            window.removeEventListener('keydown', skip);
            window.removeEventListener('pointerdown', skip);
        };
    }, [skippable, done, lines.length]);

    return (
        <div {...rest} className={cx(styles.root, className)}>
            {lines.slice(0, index + 1).map((line, lineIndex) => {
                const isLast = lineIndex === lines.length - 1;
                const key = `${String(lineIndex)}:${line}`;

                if (lineIndex < index) {
                    return (
                        <div key={key} className={styles.line}>
                            {line}
                            {cursor && done && isLast && <Cursor />}
                        </div>
                    );
                }
                return (
                    <TypedText
                        key={key}
                        as="div"
                        className={styles.line}
                        text={line}
                        speed={speed}
                        startDelay={lineIndex === 0 ? startDelay : lineDelay}
                        onComplete={() => {
                            onLineComplete?.(lineIndex);
                            setCurrent(lineIndex + 1);
                        }}
                    />
                );
            })}
        </div>
    );
};

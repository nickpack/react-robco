import React, { useRef } from 'react';

import { cx } from '../../../utils/cx';
import {
    TypedLines,
    TypedLinesProps,
} from '../../typography/animated/TypedLines';
import styles from './BootSequence.module.scss';

/** The default boot output. */
export const DEFAULT_BOOT_LINES: readonly string[] = [
    'ROBCO INDUSTRIES (TM) TERMLINK PROTOCOL',
    'INITIALIZING ROBCO INDUSTRIES (TM) MF BOOT AGENT V2.3.0',
    'RETROS BIOS',
    'RBIOS-4.02.08.00 52EE5.E7.E8',
    'COPYRIGHT 2075-2077 ROBCO IND.',
    'UPPERMEM: 64 KB',
    'ROOT (5A8)',
    'MAINTENANCE MODE',
    '',
    'LOADING UOS...',
];

export interface BootSequenceProps extends Omit<TypedLinesProps, 'lines'> {
    /** Lines to print. Defaults to {@link DEFAULT_BOOT_LINES}. */
    lines?: readonly string[];
    /** Keep the latest line scrolled into view. Defaults to true. */
    autoScroll?: boolean;
}

/**
 * Fast-scrolling boot output, shown before a terminal becomes interactive.
 * Skippable with any key or click by default; use `onComplete` to move on.
 */
export const BootSequence: React.FC<BootSequenceProps> = ({
    lines = DEFAULT_BOOT_LINES,
    speed = 6,
    lineDelay = 60,
    skippable = true,
    cursor = true,
    autoScroll = true,
    onLineComplete,
    className,
    ...rest
}) => {
    const rootRef = useRef<HTMLDivElement>(null);

    return (
        <div ref={rootRef} className={cx(styles.root, className)}>
            <TypedLines
                {...rest}
                lines={lines}
                speed={speed}
                lineDelay={lineDelay}
                skippable={skippable}
                cursor={cursor}
                onLineComplete={(index) => {
                    onLineComplete?.(index);
                    if (autoScroll) {
                        rootRef.current?.lastElementChild?.lastElementChild?.scrollIntoView(
                            { block: 'nearest' },
                        );
                    }
                }}
            />
        </div>
    );
};

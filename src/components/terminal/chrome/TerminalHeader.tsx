import React from 'react';

import { cx } from '../../../utils/cx';
import { TypedLines } from '../../typography/animated/TypedLines';
import styles from './TerminalHeader.module.scss';

export interface TerminalHeaderProps
    extends Omit<React.ComponentPropsWithRef<'header'>, 'title'> {
    /** First line. Defaults to the UOS banner. */
    title?: string;
    /** Second line, typically a copyright notice. Pass `''` to omit. */
    subtitle?: string;
    /** Third line, typically the server name. Pass `''` to omit. */
    server?: string;
    /** Text alignment. Defaults to `center`. */
    align?: 'center' | 'start';
    /** Type the header out. Defaults to true. */
    animate?: boolean;
    /** Milliseconds per character. */
    speed?: number;
    /** Called once the header has finished typing. */
    onComplete?: () => void;
}

/**
 * The banner that heads every terminal session.
 */
export const TerminalHeader: React.FC<TerminalHeaderProps> = ({
    title = 'ROBCO INDUSTRIES UNIFIED OPERATING SYSTEM',
    subtitle = 'COPYRIGHT 2075-2077 ROBCO INDUSTRIES',
    server = '-Server 1-',
    align = 'center',
    animate = true,
    speed = 25,
    onComplete,
    className,
    ...rest
}) => {
    const lines = [title, subtitle, server].filter(Boolean);
    return (
        <header {...rest} className={cx(styles.root, styles[align], className)}>
            <TypedLines
                key={lines.join('\n')}
                lines={lines}
                animate={animate}
                speed={speed}
                lineDelay={150}
                onComplete={onComplete}
            />
        </header>
    );
};

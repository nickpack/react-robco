import React from 'react';

import { DIAGRAM_POSITIONS } from '../../../types/data/DiagramPosition';
import type { DiagramPosition } from '../../../types/data/DiagramPosition';
import { cx } from '../../../utils/cx';
import styles from './StatusDiagram.module.scss';

export interface StatusDiagramProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'children'> {
    /** The central figure, typically a {@link PhosphorImage}. */
    figure: React.ReactNode;
    /**
     * Readouts placed around the figure, typically small {@link Meter}s:
     * `top` (head), `upperStart`/`upperEnd` (arms), `lowerStart`/`lowerEnd`
     * (legs) and `bottom`.
     */
    slots?: Partial<Record<DiagramPosition, React.ReactNode>>;
}

const NO_SLOTS: Partial<Record<DiagramPosition, React.ReactNode>> = {};

/**
 * A figure with readouts arranged around it, like the condition diagram on
 * the Pip-Boy STAT screen.
 */
export const StatusDiagram: React.FC<StatusDiagramProps> = ({
    figure,
    slots = NO_SLOTS,
    className,
    ...rest
}) => (
    <div {...rest} className={cx(styles.root, className)}>
        <div className={styles.figure}>{figure}</div>
        {DIAGRAM_POSITIONS.map(
            (position) =>
                slots[position] !== undefined && (
                    <div
                        key={position}
                        className={cx(styles.slot, styles[position])}
                    >
                        {slots[position]}
                    </div>
                ),
        )}
    </div>
);

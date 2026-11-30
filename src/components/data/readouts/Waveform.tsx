import React, { useEffect, useState } from 'react';

import { usePrefersReducedMotion } from '../../../hooks/usePrefersReducedMotion';
import { cx } from '../../../utils/cx';
import styles from './Waveform.module.scss';

const WIDTH = 200;
const HEIGHT = 100;
const POINTS = 120;

export interface WaveformProps
    extends Omit<React.ComponentPropsWithRef<'svg'>, 'children'> {
    /** Accessible description of what the waveform shows. */
    label: string;
    /** When false a flat line is drawn, as for a silent station. */
    active?: boolean;
    /**
     * Returns the samples to draw, from -1 to 1, polled every frame (for
     * example from a Web Audio `AnalyserNode`). When omitted a synthetic
     * signal is drawn.
     */
    getSamples?: () => ArrayLike<number>;
    /** Draw the axis rules and tick marks. Defaults to true. */
    grid?: boolean;
}

// A few drifting harmonics under a slowly breathing envelope; close enough
// to the radio display's busy, ever-changing trace.
const syntheticSamples = (time: number) => {
    const seconds = time / 1000;
    const envelope =
        0.55 + 0.35 * Math.sin(seconds * 1.7) * Math.sin(seconds * 0.6);
    return Array.from({ length: POINTS }, (_, index) => {
        const x = (index / (POINTS - 1)) * Math.PI * 2;
        return (
            envelope *
            (0.6 * Math.sin(x * 3 + seconds * 6) +
                0.3 * Math.sin(x * 7 - seconds * 9) +
                0.1 * Math.sin(x * 13 + seconds * 15))
        );
    });
};

const toPath = (samples: ArrayLike<number>) => {
    if (samples.length < 2) {
        return `M0 ${String(HEIGHT / 2)}H${String(WIDTH)}`;
    }
    const step = WIDTH / (samples.length - 1);
    return Array.from(samples, (sample, index) => {
        const clamped = Math.max(-1, Math.min(1, sample));
        const x = (index * step).toFixed(2);
        const y = (HEIGHT / 2 - clamped * HEIGHT * 0.4).toFixed(2);
        return `${index === 0 ? 'M' : 'L'}${x} ${y}`;
    }).join('');
};

// Rules along the bottom and right edges with minor and major ticks.
const GRID_PATH = [
    `M0 ${String(HEIGHT)}H${String(WIDTH)}V0`,
    ...Array.from({ length: 21 }, (_, index) => {
        const size = index % 5 === 0 ? 6 : 3;
        return `M${String(index * 10)} ${String(HEIGHT)}v-${String(size)}`;
    }),
    ...Array.from({ length: 11 }, (_, index) => {
        const size = index % 5 === 0 ? 6 : 3;
        return `M${String(WIDTH)} ${String(index * 10)}h-${String(size)}`;
    }),
].join('');

/**
 * An animated oscilloscope trace, like the one on the Pip-Boy RADIO screen.
 */
export const Waveform: React.FC<WaveformProps> = ({
    label,
    active = true,
    getSamples,
    grid = true,
    className,
    ...rest
}) => {
    const reducedMotion = usePrefersReducedMotion();
    const [time, setTime] = useState(0);
    const animating = active && !reducedMotion;

    useEffect(() => {
        if (!animating) {
            return;
        }
        let frame = requestAnimationFrame(function tick(now) {
            setTime(now);
            frame = requestAnimationFrame(tick);
        });
        return () => {
            cancelAnimationFrame(frame);
        };
    }, [animating]);

    let samples: ArrayLike<number> = [];
    if (active) {
        samples = getSamples ? getSamples() : syntheticSamples(time);
    }

    return (
        <svg
            role="img"
            aria-label={label}
            viewBox={`0 0 ${String(WIDTH)} ${String(HEIGHT)}`}
            {...rest}
            className={cx(styles.root, className)}
        >
            {grid && (
                <path
                    className={styles.grid}
                    d={GRID_PATH}
                    vectorEffect="non-scaling-stroke"
                />
            )}
            <path
                className={styles.trace}
                d={toPath(samples)}
                vectorEffect="non-scaling-stroke"
            />
        </svg>
    );
};

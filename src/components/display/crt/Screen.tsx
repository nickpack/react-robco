import React, { useState } from 'react';

import { useControllableState } from '../../../hooks/useControllableState';
import { PHOSPHORS } from '../../../types/display/Screen';
import type { Phosphor, ScreenEffects } from '../../../types/display/Screen';
import { cx } from '../../../utils/cx';
import styles from './Screen.module.scss';

export interface ScreenProps extends React.ComponentPropsWithRef<'div'> {
    /**
     * A phosphor preset or any CSS colour. All library components inside the
     * screen derive their palette from this. Defaults to `green`.
     */
    phosphor?: Phosphor | (string & {});
    /**
     * Toggle individual CRT effects (all on by default), or pass `false` to
     * disable them entirely. Animated effects are always suppressed when the
     * user prefers reduced motion.
     */
    effects?: ScreenEffects | false;
    /** Fill the viewport instead of sizing to the parent. */
    fullscreen?: boolean;
    /**
     * Set the glass into a 4:3 terminal monitor, with a control panel beneath
     * it carrying a working power button. The monitor is scaled to fit its
     * container (which needs a height), and text scales with it. Defaults to
     * false.
     */
    bezel?: boolean;
    /**
     * The tube's shape when `bezel` is set: the classic `standard` profile,
     * or a 16:9 `wide` tube for widescreen layouts. Defaults to `standard`.
     */
    aspect?: 'standard' | 'wide';
    /** Play the CRT warm-up animation when mounted. Defaults to false. */
    powerOn?: boolean;
    /**
     * Whether the screen is switched on (controlled). While off, the content
     * stays mounted but is inert.
     */
    power?: boolean;
    /** Initial power state when uncontrolled. Defaults to true. */
    defaultPower?: boolean;
    /** Called when the power button is pressed. */
    onPowerChange?: (power: boolean) => void;
    /** Class name for the scrolling content area. */
    contentClassName?: string;
}

const DEFAULT_EFFECTS: Required<ScreenEffects> = {
    scanlines: true,
    flicker: true,
    glow: true,
    bloom: true,
    noise: true,
    curvature: true,
    scanband: true,
    jitter: true,
    glass: true,
};

const NO_EFFECTS: Required<ScreenEffects> = {
    scanlines: false,
    flicker: false,
    glow: false,
    bloom: false,
    noise: false,
    curvature: false,
    scanband: false,
    jitter: false,
    glass: false,
};

const isPreset = (phosphor: string): phosphor is Phosphor =>
    (PHOSPHORS as readonly string[]).includes(phosphor);

/**
 * The root of a RobCo display: a phosphor CRT with scanlines, bloom, grain
 * and curved glass. Children scroll within the glass while the effects stay
 * fixed over the top.
 */
export const Screen: React.FC<ScreenProps> = ({
    phosphor = 'green',
    effects,
    fullscreen = false,
    bezel = false,
    aspect = 'standard',
    powerOn = false,
    power: powerProp,
    defaultPower = true,
    onPowerChange,
    className,
    contentClassName,
    style,
    children,
    ...rest
}) => {
    const fx =
        effects === false ? NO_EFFECTS : { ...DEFAULT_EFFECTS, ...effects };
    const preset = isPreset(phosphor);
    const [power, setPower] = useControllableState({
        value: powerProp,
        defaultValue: defaultPower,
        onChange: onPowerChange,
    });

    // Once the screen has been off, switching it on always warms up.
    const [wasOff, setWasOff] = useState(!power);
    if (!power && !wasOff) {
        setWasOff(true);
    }
    const warmUp = power && (powerOn || wasOff);

    const glass = (
        <div className={cx(styles.glass, fx.glow && styles.glow)}>
            <div
                className={cx(
                    styles.picture,
                    warmUp && styles.powerOn,
                    !power && styles.off,
                )}
                inert={!power}
            >
                <div
                    className={cx(
                        styles.content,
                        fx.jitter && styles.jitter,
                        contentClassName,
                    )}
                >
                    {children}
                </div>
                {fx.bloom && <div aria-hidden className={styles.bloom} />}
                {fx.scanlines && (
                    <div aria-hidden className={styles.scanlines} />
                )}
                {fx.noise && <div aria-hidden className={styles.noise} />}
                {fx.scanband && <div aria-hidden className={styles.scanband} />}
                {fx.flicker && <div aria-hidden className={styles.flicker} />}
            </div>
            {fx.curvature && <div aria-hidden className={styles.curvature} />}
            {fx.glass && <div aria-hidden className={styles.reflection} />}
        </div>
    );

    return (
        <div
            {...rest}
            className={cx(
                styles.root,
                fullscreen && styles.fullscreen,
                bezel && styles.bezel,
                bezel && aspect === 'wide' && styles.wide,
                className,
            )}
            data-robco-phosphor={preset ? phosphor : 'custom'}
            style={
                preset
                    ? style
                    : ({
                          '--robco-fg': phosphor,
                          ...style,
                      } as React.CSSProperties)
            }
        >
            {bezel ? (
                <div className={styles.monitor}>
                    <div className={styles.housing}>
                        <div className={styles.recess}>{glass}</div>
                    </div>
                    <div className={styles.panel}>
                        <button
                            type="button"
                            className={styles.powerButton}
                            aria-label="Power"
                            aria-pressed={power}
                            onClick={() => {
                                setPower((current) => !current);
                            }}
                        />
                    </div>
                </div>
            ) : (
                glass
            )}
        </div>
    );
};

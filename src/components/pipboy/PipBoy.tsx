import React from 'react';

import { useControllableState } from '../../hooks/useControllableState';
import type { PipBoyButton } from '../../types/pipboy/PipBoyButton';
import { cx } from '../../utils/cx';
import { Screen, ScreenProps } from '../display/crt/Screen';
import styles from './PipBoy.module.scss';

export interface PipBoyProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'defaultValue'>,
        Pick<
            ScreenProps,
            'phosphor' | 'effects' | 'powerOn' | 'contentClassName'
        > {
    /** Fill the viewport instead of sizing to the parent. */
    fullscreen?: boolean;
    /**
     * The lit selector buttons beneath the screen, typically one per top-level
     * section. Pair with `value` and `onValueChange` to drive {@link Tabs}.
     */
    buttons?: readonly PipBoyButton[];
    /** The selected button (controlled). */
    value?: string;
    /** The initially selected button (uncontrolled). */
    defaultValue?: string;
    /** Called when a selector button is pressed. */
    onValueChange?: (value: string) => void;
    /** The radiation gauge reading, from 0 to 1. Defaults to 0. */
    gauge?: number;
    /** Accessible name for the gauge. Defaults to "Radiation". */
    gaugeLabel?: string;
    /**
     * A badge beneath the gauge. Text is engraved on a metal plate; an
     * element, such as an emblem `<img>`, is shown as it is.
     */
    nameplate?: React.ReactNode;
    /**
     * Whether the screen is switched on (controlled). The rotary knob is the
     * power switch.
     */
    power?: boolean;
    /** Initial power state when uncontrolled. Defaults to true. */
    defaultPower?: boolean;
    /** Called when the power knob is turned. */
    onPowerChange?: (power: boolean) => void;
}

/**
 * A wrist-mounted Pip-Boy: a screen with lit selector buttons beneath it,
 * and a radiation gauge, nameplate and power knob beside it. Children are
 * shown on its {@link Screen}. The device keeps its proportions and scales to
 * fit its container, which needs a height (`fullscreen` provides one).
 */
export const PipBoy: React.FC<PipBoyProps> = ({
    phosphor,
    effects,
    powerOn,
    contentClassName,
    fullscreen = false,
    buttons = [],
    value: valueProp,
    defaultValue = '',
    onValueChange,
    gauge = 0,
    gaugeLabel = 'Radiation',
    nameplate,
    power: powerProp,
    defaultPower = true,
    onPowerChange,
    className,
    children,
    ...rest
}) => {
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const [power, setPower] = useControllableState({
        value: powerProp,
        defaultValue: defaultPower,
        onChange: onPowerChange,
    });
    const reading = Math.min(1, Math.max(0, gauge));

    return (
        <div
            {...rest}
            className={cx(
                styles.root,
                fullscreen && styles.fullscreen,
                className,
            )}
        >
            <div className={cx(styles.device, !power && styles.unpowered)}>
                <div
                    role="meter"
                    aria-label={gaugeLabel}
                    aria-valuemin={0}
                    aria-valuemax={1}
                    aria-valuenow={reading}
                    className={styles.gauge}
                >
                    <span
                        aria-hidden
                        className={styles.needle}
                        style={
                            {
                                '--robco-gauge': reading,
                            } as React.CSSProperties
                        }
                    />
                </div>
                {nameplate != null && (
                    <span
                        className={cx(
                            styles.nameplate,
                            (typeof nameplate === 'string' ||
                                typeof nameplate === 'number') &&
                                styles.engraved,
                        )}
                    >
                        {nameplate}
                    </span>
                )}
                <button
                    type="button"
                    className={styles.knob}
                    aria-label="Power"
                    aria-pressed={power}
                    onClick={() => {
                        setPower(!power);
                    }}
                />
                <div className={styles.bezel}>
                    <Screen
                        className={styles.screen}
                        phosphor={phosphor}
                        effects={effects}
                        powerOn={powerOn}
                        power={power}
                        contentClassName={contentClassName}
                    >
                        {children}
                    </Screen>
                </div>
                {buttons.length > 0 && (
                    <div
                        role="group"
                        aria-label="Sections"
                        className={styles.buttons}
                    >
                        {buttons.map((button) => (
                            <button
                                key={button.value}
                                type="button"
                                className={styles.button}
                                aria-pressed={button.value === value}
                                onClick={() => {
                                    setValue(button.value);
                                }}
                            >
                                <span className={styles.buttonLabel}>
                                    {button.label}
                                </span>
                                <span aria-hidden className={styles.lamp} />
                            </button>
                        ))}
                    </div>
                )}
            </div>
        </div>
    );
};

import React, { useRef, useState } from 'react';

import { useControllableState } from '../../../hooks/useControllableState';
import { cx } from '../../../utils/cx';
import styles from './Prompt.module.scss';

export interface PromptProps
    extends Omit<
        React.ComponentPropsWithRef<'input'>,
        'onSubmit' | 'prefix' | 'value' | 'defaultValue' | 'onChange' | 'type'
    > {
    /** Accessible label for the input. */
    label: string;
    /** Text shown before the input. Defaults to `>`. */
    prefix?: React.ReactNode;
    /** Controlled value. */
    value?: string;
    /** Initial value when uncontrolled. */
    defaultValue?: string;
    /** Called whenever the value changes. */
    onValueChange?: (value: string) => void;
    /** Called with the current value when Enter is pressed. */
    onSubmit?: (value: string) => void;
    /** Clear the input after submitting. Defaults to true. */
    clearOnSubmit?: boolean;
    /** Class name for the wrapping form. */
    formClassName?: string;
}

/**
 * A single-line command prompt with a blinking block cursor that tracks the
 * caret position.
 */
export const Prompt: React.FC<PromptProps> = ({
    label,
    prefix = '>',
    value: valueProp,
    defaultValue = '',
    onValueChange,
    onSubmit,
    clearOnSubmit = true,
    formClassName,
    className,
    disabled,
    onSelect,
    onScroll,
    ref,
    ...rest
}) => {
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const [caret, setCaret] = useState<number | null>(null);
    const mirrorRef = useRef<HTMLSpanElement>(null);
    const position = Math.min(caret ?? value.length, value.length);

    // The mirror shows the text while the real input stays transparent, so
    // keep their horizontal scroll positions in step.
    const syncScroll = (input: HTMLInputElement) => {
        (mirrorRef.current as HTMLSpanElement).scrollLeft = input.scrollLeft;
    };

    const handleSubmit = (event: React.SubmitEvent<HTMLFormElement>) => {
        event.preventDefault();
        if (disabled) {
            return;
        }
        onSubmit?.(value);
        if (clearOnSubmit) {
            setValue('');
            setCaret(0);
            (mirrorRef.current as HTMLSpanElement).scrollLeft = 0;
        }
    };

    return (
        <form
            className={cx(
                styles.root,
                disabled && styles.disabled,
                formClassName,
            )}
            onSubmit={handleSubmit}
        >
            {prefix !== null && (
                <span aria-hidden className={styles.prefix}>
                    {prefix}
                </span>
            )}
            <span className={styles.field}>
                <input
                    autoComplete="off"
                    autoCapitalize="off"
                    autoCorrect="off"
                    spellCheck={false}
                    {...rest}
                    ref={ref}
                    type="text"
                    aria-label={label}
                    className={cx(styles.input, className)}
                    disabled={disabled}
                    value={value}
                    onChange={(event) => {
                        setValue(event.target.value);
                        setCaret(event.target.selectionStart);
                        syncScroll(event.currentTarget);
                    }}
                    onSelect={(event) => {
                        onSelect?.(event);
                        setCaret(event.currentTarget.selectionStart);
                        syncScroll(event.currentTarget);
                    }}
                    onScroll={(event) => {
                        onScroll?.(event);
                        syncScroll(event.currentTarget);
                    }}
                />
                <span ref={mirrorRef} aria-hidden className={styles.mirror}>
                    {value.slice(0, position)}
                    {!disabled && (
                        <span className={styles.cursor}>
                            {value.charAt(position) || ' '}
                        </span>
                    )}
                    {value.slice(position + 1)}
                </span>
            </span>
        </form>
    );
};

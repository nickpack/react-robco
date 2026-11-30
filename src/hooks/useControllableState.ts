import { useCallback, useRef, useState } from 'react';

interface ControllableStateOptions<T> {
    value?: T;
    defaultValue: T;
    onChange?: (value: T) => void;
}

/**
 * State that can be either controlled (via `value`) or uncontrolled (via
 * `defaultValue`), following the same conventions as native form elements.
 */
export const useControllableState = <T>({
    value,
    defaultValue,
    onChange,
}: ControllableStateOptions<T>) => {
    const [internal, setInternal] = useState(defaultValue);
    const isControlled = value !== undefined;
    const current = isControlled ? value : internal;

    const onChangeRef = useRef(onChange);
    onChangeRef.current = onChange;

    const setValue = useCallback(
        (next: T) => {
            if (!isControlled) {
                setInternal(next);
            }
            onChangeRef.current?.(next);
        },
        [isControlled],
    );

    return [current, setValue] as const;
};

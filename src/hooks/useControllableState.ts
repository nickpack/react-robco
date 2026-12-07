import { useCallback, useEffect, useRef, useState } from 'react';

interface ControllableStateOptions<T> {
    value?: T;
    defaultValue: T;
    onChange?: (value: T) => void;
}

type StateUpdater<T> = T | ((previous: T) => T);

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
    const currentRef = useRef(current);
    useEffect(() => {
        onChangeRef.current = onChange;
        currentRef.current = current;
    });

    const setValue = useCallback(
        (next: StateUpdater<T>) => {
            const resolved =
                typeof next === 'function'
                    ? (next as (previous: T) => T)(currentRef.current)
                    : next;

            if (!isControlled) {
                currentRef.current = resolved;
                setInternal(resolved);
            }
            onChangeRef.current?.(resolved);
        },
        [isControlled],
    );

    return [current, setValue] as const;
};

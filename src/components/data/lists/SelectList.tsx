import React, { useCallback, useEffect, useId, useMemo, useRef } from 'react';

import { useControllableState } from '../../../hooks/useControllableState';
import type { SelectListItem } from '../../../types/data/SelectListItem';
import { cx } from '../../../utils/cx';
import { mergeRefs } from '../../../utils/mergeRefs';
import styles from './SelectList.module.scss';

export interface SelectListProps
    extends Omit<
        React.ComponentPropsWithRef<'ul'>,
        'defaultValue' | 'onSelect'
    > {
    /** Accessible name for the list. */
    label: string;
    items: readonly SelectListItem[];
    /** The highlighted item (controlled). */
    value?: string;
    /** The initially highlighted item (uncontrolled). */
    defaultValue?: string;
    /** Called when the highlight moves, by keyboard or pointer. */
    onValueChange?: (value: string) => void;
    /** Called when an item is clicked or Enter is pressed on it. */
    onActivate?: (value: string) => void;
}

interface OptionProps {
    id: string;
    item: SelectListItem;
    selected: boolean;
    onHover: (item: SelectListItem) => void;
    onActivate: (item: SelectListItem) => void;
    setOptionRef: (value: string, node: HTMLLIElement | null) => void;
}

const Option = React.memo(function Option({
    id,
    item,
    selected,
    onHover,
    onActivate,
    setOptionRef,
}: OptionProps) {
    const ref = useCallback(
        (node: HTMLLIElement | null) => {
            setOptionRef(item.value, node);
        },
        [item.value, setOptionRef],
    );

    return (
        <li
            ref={ref}
            id={id}
            role="option"
            aria-selected={selected}
            aria-disabled={item.disabled || undefined}
            className={cx(
                styles.option,
                selected && styles.selected,
                item.disabled && styles.disabled,
            )}
            onMouseEnter={() => {
                if (!item.disabled && !selected) {
                    onHover(item);
                }
            }}
            onClick={() => {
                if (!item.disabled) {
                    onActivate(item);
                }
            }}
        >
            <span aria-hidden className={styles.marker}>
                {item.marked ? '■' : ''}
            </span>
            <span className={styles.label}>{item.label}</span>
            {item.meta !== undefined && (
                <span className={styles.meta}>{item.meta}</span>
            )}
        </li>
    );
});

/**
 * A selectable list. Hovering or arrowing highlights an item (typically to
 * show its details alongside, as in the Pip-Boy inventory); clicking or
 * pressing Enter activates it.
 */
export const SelectList: React.FC<SelectListProps> = ({
    label,
    items,
    value: valueProp,
    defaultValue,
    onValueChange,
    onActivate,
    className,
    onKeyDown,
    ref,
    ...rest
}) => {
    const baseId = useId();
    const listRef = useRef<HTMLUListElement>(null);
    const optionRefs = useRef(new Map<string, HTMLLIElement | null>());
    const mergedRef = useMemo(() => mergeRefs(listRef, ref), [ref]);
    const enabled = items.filter((item) => !item.disabled);
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue: defaultValue ?? enabled[0]?.value ?? '',
        onChange: onValueChange,
    });
    const optionId = (itemValue: string) =>
        `${baseId}-${encodeURIComponent(itemValue)}`;
    const activeId = items.some((item) => item.value === value)
        ? optionId(value)
        : undefined;

    const onActivateRef = useRef(onActivate);
    useEffect(() => {
        onActivateRef.current = onActivate;
    });

    useEffect(() => {
        optionRefs.current.get(value)?.scrollIntoView({ block: 'nearest' });
    }, [value]);

    const setOptionRef = useCallback(
        (itemValue: string, node: HTMLLIElement | null) => {
            optionRefs.current.set(itemValue, node);
        },
        [],
    );

    const handleHover = useCallback(
        (item: SelectListItem) => {
            setValue(item.value);
        },
        [setValue],
    );

    const handleActivate = useCallback(
        (item: SelectListItem) => {
            setValue(item.value);
            onActivateRef.current?.(item.value);
        },
        [setValue],
    );

    const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
        onKeyDown?.(event);
        if (event.defaultPrevented || enabled.length === 0) {
            return;
        }

        const index = enabled.findIndex((item) => item.value === value);
        const last = enabled.length - 1;
        let next: number;

        switch (event.key) {
            case 'ArrowDown':
                next = index >= last ? last : index + 1;
                break;
            case 'ArrowUp':
                next = index <= 0 ? 0 : index - 1;
                break;
            case 'Home':
                next = 0;
                break;
            case 'End':
                next = last;
                break;
            case 'Enter':
            case ' ':
                event.preventDefault();
                if (index >= 0) {
                    onActivate?.(value);
                }
                return;
            default:
                return;
        }

        event.preventDefault();
        const target = enabled[next];
        // `next` is always in range here; the check only satisfies the type
        // checker (indexed access may be undefined).
        /* istanbul ignore else -- @preserve */
        if (target) {
            setValue(target.value);
        }
    };

    return (
        <ul
            role="listbox"
            tabIndex={0}
            {...rest}
            ref={mergedRef}
            aria-label={label}
            aria-activedescendant={activeId}
            className={cx(styles.root, className)}
            onKeyDown={handleKeyDown}
        >
            {items.map((item) => (
                <Option
                    key={item.value}
                    id={optionId(item.value)}
                    item={item}
                    selected={item.value === value}
                    onHover={handleHover}
                    onActivate={handleActivate}
                    setOptionRef={setOptionRef}
                />
            ))}
        </ul>
    );
};

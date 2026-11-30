import React, { useEffect, useId } from 'react';

import { useControllableState } from '../../../hooks/useControllableState';
import type { SelectListItem } from '../../../types/data/SelectListItem';
import { cx } from '../../../utils/cx';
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
    ...rest
}) => {
    const baseId = useId();
    const enabled = items.filter((item) => !item.disabled);
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue: defaultValue ?? enabled[0]?.value ?? '',
        onChange: onValueChange,
    });
    const optionId = (itemValue: string) =>
        `${baseId}-${itemValue.replace(/\s+/g, '-')}`;
    const activeId = items.some((item) => item.value === value)
        ? optionId(value)
        : undefined;

    useEffect(() => {
        if (activeId) {
            document
                .getElementById(activeId)
                ?.scrollIntoView({ block: 'nearest' });
        }
    }, [activeId]);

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
            aria-label={label}
            aria-activedescendant={activeId}
            className={cx(styles.root, className)}
            onKeyDown={handleKeyDown}
        >
            {items.map((item) => {
                const selected = item.value === value;
                return (
                    <li
                        key={item.value}
                        id={optionId(item.value)}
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
                                setValue(item.value);
                            }
                        }}
                        onClick={() => {
                            if (!item.disabled) {
                                setValue(item.value);
                                onActivate?.(item.value);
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
            })}
        </ul>
    );
};

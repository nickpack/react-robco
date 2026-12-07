import React, { useEffect, useMemo, useRef } from 'react';

import { Slot } from '../../../utils/Slot';
import { cx } from '../../../utils/cx';
import { mergeRefs } from '../../../utils/mergeRefs';
import styles from './Menu.module.scss';

const ITEM_SELECTOR = '[data-robco-menu-item]:not([aria-disabled="true"])';

const getItems = (list: HTMLElement) =>
    Array.from(list.querySelectorAll<HTMLElement>(ITEM_SELECTOR));

export interface MenuProps extends React.ComponentPropsWithRef<'ul'> {
    /** Wrap each item in square brackets, e.g. `[Option]`. Defaults to true. */
    bracketed?: boolean;
    /**
     * Move focus (and so the highlight) to items under the pointer, as a
     * terminal does. Defaults to true.
     */
    focusOnHover?: boolean;
    /** Wrap arrow key navigation from last to first. Defaults to true. */
    loop?: boolean;
    /** Focus the first item on mount. Defaults to false. */
    autoFocus?: boolean;
}

/**
 * A list of terminal options navigable with the arrow keys, Home and End.
 * The focused option is shown inverted. Wrap it in a `<nav>` when it is the
 * site navigation.
 */
export const Menu: React.FC<MenuProps> = ({
    bracketed = true,
    focusOnHover = true,
    loop = true,
    autoFocus = false,
    className,
    onKeyDown,
    onMouseOver,
    ref,
    ...rest
}) => {
    const listRef = useRef<HTMLUListElement>(null);
    const mergedRef = useMemo(() => mergeRefs(listRef, ref), [ref]);

    useEffect(() => {
        // The ref is always attached by the time effects run; the check only
        // satisfies the type checker.
        /* istanbul ignore else -- @preserve */
        // Without preventScroll, a menu at the foot of a long page would
        // scroll the screen past everything above it.
        if (autoFocus && listRef.current) {
            getItems(listRef.current)[0]?.focus({ preventScroll: true });
        }
    }, [autoFocus]);

    const handleKeyDown = (event: React.KeyboardEvent<HTMLUListElement>) => {
        onKeyDown?.(event);
        if (event.defaultPrevented) {
            return;
        }

        const items = getItems(event.currentTarget);
        const last = items.length - 1;
        const index = items.findIndex(
            (item) => item === document.activeElement,
        );
        let next: number;

        switch (event.key) {
            case 'ArrowDown':
                next = index >= last ? (loop ? 0 : last) : index + 1;
                break;
            case 'ArrowUp':
                next = index <= 0 ? (loop ? last : 0) : index - 1;
                break;
            case 'Home':
                next = 0;
                break;
            case 'End':
                next = last;
                break;
            default:
                return;
        }

        event.preventDefault();
        items[next]?.focus();
    };

    const handleMouseOver = (event: React.MouseEvent<HTMLUListElement>) => {
        onMouseOver?.(event);
        if (!focusOnHover || !(event.target instanceof Element)) {
            return;
        }
        const item = event.target.closest<HTMLElement>(ITEM_SELECTOR);
        if (item && item !== document.activeElement) {
            item.focus({ preventScroll: true });
        }
    };

    return (
        <ul
            {...rest}
            ref={mergedRef}
            className={cx(
                styles.root,
                bracketed && styles.bracketed,
                className,
            )}
            onKeyDown={handleKeyDown}
            onMouseOver={handleMouseOver}
        />
    );
};

export interface MenuItemProps
    extends Omit<React.HTMLAttributes<HTMLElement>, 'onSelect'> {
    /**
     * Render the single child element (e.g. a Next.js `<Link>`) as the item
     * instead of a button or anchor.
     */
    asChild?: boolean;
    /** Render the item as a link to this URL. */
    href?: string;
    target?: string;
    rel?: string;
    /** Prevent selection and skip the item during keyboard navigation. */
    disabled?: boolean;
    /** Called when the item is activated by click, Enter or Space. */
    onSelect?: () => void;
    /** Class name for the wrapping list item. */
    itemClassName?: string;
}

/**
 * An option within a {@link Menu}. Renders a button by default, an anchor
 * when given `href`, or its child when `asChild` is set.
 */
export const MenuItem: React.FC<MenuItemProps> = ({
    asChild = false,
    href,
    disabled = false,
    onSelect,
    onClick,
    className,
    itemClassName,
    children,
    ...rest
}) => {
    const shared = {
        ...rest,
        tabIndex: disabled ? -1 : rest.tabIndex,
        className: cx(styles.action, className),
        'data-robco-menu-item': '',
        'aria-disabled': disabled || undefined,
        onClick: (event: React.MouseEvent<HTMLElement>) => {
            if (disabled) {
                event.preventDefault();
                return;
            }
            onClick?.(event);
            onSelect?.();
        },
    };

    let action: React.ReactNode;
    if (asChild) {
        action = <Slot {...shared}>{children}</Slot>;
    } else if (href !== undefined) {
        action = (
            <a {...shared} href={disabled ? undefined : href}>
                {children}
            </a>
        );
    } else {
        action = (
            <button {...shared} type="button">
                {children}
            </button>
        );
    }

    return <li className={cx(styles.item, itemClassName)}>{action}</li>;
};

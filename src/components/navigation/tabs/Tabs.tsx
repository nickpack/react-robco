import React, { createContext, useContext, useId, useMemo } from 'react';

import { useControllableState } from '../../../hooks/useControllableState';
import { cx } from '../../../utils/cx';
import styles from './Tabs.module.scss';

interface TabsContextValue {
    value: string;
    setValue: (value: string) => void;
    baseId: string;
}

const TabsContext = createContext<TabsContextValue | null>(null);

const useTabsContext = (component: string) => {
    const context = useContext(TabsContext);
    if (!context) {
        throw new Error(`<${component}> must be rendered inside <Tabs>`);
    }
    return context;
};

const idFor = (baseId: string, part: 'tab' | 'panel', value: string) =>
    `${baseId}-${part}-${encodeURIComponent(value)}`;

export interface TabsProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'defaultValue'> {
    /** The selected tab (controlled). */
    value?: string;
    /** The initially selected tab (uncontrolled). */
    defaultValue?: string;
    /** Called when the selected tab changes. */
    onValueChange?: (value: string) => void;
}

/**
 * Tabbed sections, styled after the Pip-Boy header. Compose with
 * {@link TabList}, {@link Tab} and {@link TabPanel}. Nest a second `Tabs` with a `secondary` list for
 * sub-sections.
 */
export const Tabs: React.FC<TabsProps> = ({
    value: valueProp,
    defaultValue = '',
    onValueChange,
    className,
    ...rest
}) => {
    const baseId = useId();
    const [value, setValue] = useControllableState({
        value: valueProp,
        defaultValue,
        onChange: onValueChange,
    });
    const context = useMemo(
        () => ({ value, setValue, baseId }),
        [value, setValue, baseId],
    );

    return (
        <TabsContext.Provider value={context}>
            <div {...rest} className={cx(styles.root, className)} />
        </TabsContext.Provider>
    );
};

export interface TabListProps extends React.ComponentPropsWithRef<'div'> {
    /**
     * `primary` draws a header rule that rises over the active tab;
     * `secondary` is the dimmed row of sub-tabs. Defaults to `primary`.
     */
    variant?: 'primary' | 'secondary';
}

const focusSibling = (
    event: React.KeyboardEvent<HTMLElement>,
    selector: string,
    onSelect: (value: string) => void,
) => {
    const tabs = Array.from(
        event.currentTarget.querySelectorAll<HTMLElement>(selector),
    );
    const index = tabs.findIndex((tab) => tab === document.activeElement);
    const last = tabs.length - 1;
    let next: number;

    switch (event.key) {
        case 'ArrowRight':
            next = index >= last ? 0 : index + 1;
            break;
        case 'ArrowLeft':
            next = index <= 0 ? last : index - 1;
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
    const tab = tabs[next];
    tab?.focus();
    if (tab) {
        onSelect(tab.dataset.robcoTabValue ?? '');
    }
};

/**
 * The row of tabs. Left/Right arrows, Home and End move between tabs.
 */
export const TabList: React.FC<TabListProps> = ({
    variant = 'primary',
    className,
    onKeyDown,
    ...rest
}) => {
    const { setValue } = useTabsContext('TabList');

    return (
        <div
            role="tablist"
            {...rest}
            className={cx(styles.list, styles[variant], className)}
            onKeyDown={(event) => {
                onKeyDown?.(event);
                if (!event.defaultPrevented) {
                    focusSibling(
                        event,
                        '[role="tab"]:not(:disabled)',
                        setValue,
                    );
                }
            }}
        />
    );
};

export interface TabProps
    extends Omit<React.ComponentPropsWithRef<'button'>, 'value'> {
    /** Identifies the tab and its matching {@link TabPanel}. */
    value: string;
}

export const Tab: React.FC<TabProps> = ({
    value,
    className,
    onClick,
    ...rest
}) => {
    const context = useTabsContext('Tab');
    const selected = context.value === value;

    return (
        <button
            type="button"
            role="tab"
            {...rest}
            data-robco-tab-value={value}
            id={idFor(context.baseId, 'tab', value)}
            aria-selected={selected}
            aria-controls={idFor(context.baseId, 'panel', value)}
            tabIndex={selected ? 0 : -1}
            className={cx(styles.tab, selected && styles.active, className)}
            onClick={(event) => {
                onClick?.(event);
                if (!event.defaultPrevented) {
                    context.setValue(value);
                }
            }}
        />
    );
};

export interface TabPanelProps extends React.ComponentPropsWithRef<'div'> {
    /** The {@link Tab} value this panel belongs to. */
    value: string;
    /** Keep the panel mounted (but hidden) when inactive. */
    keepMounted?: boolean;
}

export const TabPanel: React.FC<TabPanelProps> = ({
    value,
    keepMounted = false,
    className,
    children,
    ...rest
}) => {
    const context = useTabsContext('TabPanel');
    const selected = context.value === value;

    if (!selected && !keepMounted) {
        return null;
    }

    return (
        <div
            role="tabpanel"
            tabIndex={0}
            {...rest}
            id={idFor(context.baseId, 'panel', value)}
            aria-labelledby={idFor(context.baseId, 'tab', value)}
            hidden={!selected}
            className={cx(styles.panel, className)}
        >
            {children}
        </div>
    );
};

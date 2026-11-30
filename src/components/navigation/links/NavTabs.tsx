import React from 'react';

import { Slot } from '../../../utils/Slot';
import { cx } from '../../../utils/cx';
import styles from '../tabs/Tabs.module.scss';

export interface NavTabsProps extends React.ComponentPropsWithRef<'nav'> {
    /** Visual style, matching {@link TabList}. Defaults to `primary`. */
    variant?: 'primary' | 'secondary';
}

/**
 * Site navigation drawn as a tab bar. Unlike {@link Tabs}, each item is a
 * link to another page, so this is the one to use for routing.
 */
export const NavTabs: React.FC<NavTabsProps> = ({
    variant = 'primary',
    className,
    children,
    ...rest
}) => (
    <nav {...rest} className={cx(styles.nav, className)}>
        <ul className={cx(styles.list, styles[variant])}>{children}</ul>
    </nav>
);

export interface NavTabProps extends React.ComponentPropsWithRef<'a'> {
    /** Marks this as the current page. */
    active?: boolean;
    /**
     * Render the single child element (e.g. a Next.js `<Link>`) instead of
     * an anchor.
     */
    asChild?: boolean;
}

export const NavTab: React.FC<NavTabProps> = ({
    active = false,
    asChild = false,
    className,
    children,
    ...rest
}) => {
    const props = {
        ...rest,
        'aria-current': active ? ('page' as const) : undefined,
        className: cx(styles.tab, active && styles.active, className),
    };

    return (
        <li className={styles.navItem}>
            {asChild ? (
                <Slot {...props}>{children}</Slot>
            ) : (
                <a {...props}>{children}</a>
            )}
        </li>
    );
};

import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './ScreenLayout.module.scss';

export interface ScreenLayoutProps extends React.ComponentPropsWithRef<'div'> {
    /** Pinned to the top, typically a {@link TabList} or {@link NavTabs}. */
    header?: React.ReactNode;
    /** Pinned to the bottom, typically a {@link StatusBar}. */
    footer?: React.ReactNode;
}

/**
 * A full-height screen layout: a header (such as tabs) pinned to the top, a
 * footer (such as a status bar) pinned to the bottom, and the content filling
 * and scrolling within the space between, as on the Pip-Boy. Fills the height
 * of its container.
 */
export const ScreenLayout: React.FC<ScreenLayoutProps> = ({
    header,
    footer,
    className,
    children,
    ...rest
}) => (
    <div {...rest} className={cx(styles.root, className)}>
        {header !== undefined && <div className={styles.header}>{header}</div>}
        <div className={styles.body}>{children}</div>
        {footer !== undefined && <div className={styles.footer}>{footer}</div>}
    </div>
);

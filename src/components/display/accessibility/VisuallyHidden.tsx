import React from 'react';

import { cx } from '../../../utils/cx';
import styles from './VisuallyHidden.module.scss';

/**
 * Content that is announced by screen readers but not displayed.
 */
export const VisuallyHidden: React.FC<React.ComponentPropsWithRef<'span'>> = ({
    className,
    ...rest
}) => <span {...rest} className={cx(styles.root, className)} />;

import React, { cloneElement, isValidElement } from 'react';

import { cx } from './cx';

type AnyProps = Record<string, unknown>;

const isHandler = (
    key: string,
    value: unknown,
): value is (...args: unknown[]) => void =>
    /^on[A-Z]/.test(key) && typeof value === 'function';

const mergeProps = (slotProps: AnyProps, childProps: AnyProps): AnyProps => {
    const merged: AnyProps = { ...slotProps, ...childProps };

    for (const key of Object.keys(slotProps)) {
        const slotValue = slotProps[key];
        const childValue = childProps[key];

        if (isHandler(key, slotValue) && isHandler(key, childValue)) {
            merged[key] = (...args: unknown[]) => {
                slotValue(...args);

                // Let a slot handler (such as a disabled guard) cancel the
                // child's handler, matching how React composes events.
                const event = args[0] as
                    | { defaultPrevented?: boolean }
                    | undefined;
                if (event?.defaultPrevented) {
                    return;
                }

                childValue(...args);
            };
        }
    }

    merged.className = cx(
        slotProps.className as string | undefined,
        childProps.className as string | undefined,
    );
    merged.style = {
        ...(slotProps.style as React.CSSProperties | undefined),
        ...(childProps.style as React.CSSProperties | undefined),
    };

    return merged;
};

interface SlotProps extends React.HTMLAttributes<HTMLElement> {
    children?: React.ReactNode;
}

/**
 * Renders its single child element in place of a wrapper, merging the props
 * it receives onto that child. This powers the `asChild` prop, which lets a
 * library component render a framework link (e.g. Next.js `<Link>`) while
 * keeping the library's styling and behaviour.
 */
export const Slot: React.FC<SlotProps> = ({ children, ...props }) => {
    if (!isValidElement<AnyProps>(children)) {
        return null;
    }
    return cloneElement(children, mergeProps(props, children.props));
};

import React from 'react';

/**
 * Combines several refs (callback or object) into a single callback ref, so a
 * component can keep an internal ref while still honouring a consumer's ref.
 * React 19 callback refs may return a cleanup function; the merged ref
 * forwards those cleanups, and detaches any ref that has none.
 */
export const mergeRefs = <T>(
    ...refs: (React.Ref<T> | undefined)[]
): React.RefCallback<T> => {
    return (value) => {
        const cleanups = refs.map((ref) => {
            if (typeof ref === 'function') {
                return ref(value);
            }
            if (ref) {
                ref.current = value;
            }
            return undefined;
        });

        return () => {
            refs.forEach((ref, index) => {
                const cleanup = cleanups[index];
                if (typeof cleanup === 'function') {
                    cleanup();
                } else if (typeof ref === 'function') {
                    ref(null);
                } else if (ref) {
                    ref.current = null;
                }
            });
        };
    };
};

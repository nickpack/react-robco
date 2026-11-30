import React from 'react';

/**
 * Combines several refs (callback or object) into a single callback ref, so a
 * component can keep an internal ref while still honouring a consumer's ref.
 */
export const mergeRefs = <T>(
    ...refs: (React.Ref<T> | undefined)[]
): React.RefCallback<T> => {
    return (value) => {
        for (const ref of refs) {
            if (typeof ref === 'function') {
                ref(value);
            } else if (ref) {
                ref.current = value;
            }
        }
    };
};

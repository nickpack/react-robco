import { createRef } from 'react';

import { describe, expect, it, vi } from 'vitest';

import { mergeRefs } from '../mergeRefs';

describe('mergeRefs', () => {
    it('assigns object and callback refs', () => {
        const objectRef = createRef<string>();
        const callbackRef = vi.fn();
        const merged = mergeRefs(objectRef, callbackRef, undefined);
        const cleanup = merged('value') as () => void;

        expect(objectRef.current).toBe('value');
        expect(callbackRef).toHaveBeenCalledWith('value');

        cleanup();
        expect(objectRef.current).toBeNull();
        expect(callbackRef).toHaveBeenCalledWith(null);
    });

    it('returns a cleanup that runs callback-ref cleanups', () => {
        const objectRef = createRef<string>();
        const cleanup = vi.fn();
        const callbackRef = vi.fn(() => cleanup);

        const mergedCleanup = mergeRefs(
            objectRef,
            callbackRef,
        )('value') as () => void;
        mergedCleanup();

        expect(objectRef.current).toBeNull();
        expect(cleanup).toHaveBeenCalledTimes(1);
    });
});

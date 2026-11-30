import { createRef } from 'react';

import { describe, expect, it, vi } from 'vitest';

import { mergeRefs } from '../mergeRefs';

describe('mergeRefs', () => {
    it('assigns object and callback refs', () => {
        const objectRef = createRef<string>();
        const callbackRef = vi.fn();
        mergeRefs(objectRef, callbackRef, undefined)('value');
        expect(objectRef.current).toBe('value');
        expect(callbackRef).toHaveBeenCalledWith('value');
    });
});

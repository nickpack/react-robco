import { act, renderHook } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { useControllableState } from '../useControllableState';

describe('useControllableState', () => {
    it('manages its own state when uncontrolled', () => {
        const onChange = vi.fn();
        const { result } = renderHook(() =>
            useControllableState({ defaultValue: 'a', onChange }),
        );
        act(() => {
            result.current[1]('b');
        });
        expect(result.current[0]).toBe('b');
        expect(onChange).toHaveBeenCalledWith('b');
    });

    it('defers to the value prop when controlled', () => {
        const onChange = vi.fn();
        const { result } = renderHook(() =>
            useControllableState({ value: 'x', defaultValue: 'a', onChange }),
        );
        act(() => {
            result.current[1]('b');
        });
        expect(result.current[0]).toBe('x');
        expect(onChange).toHaveBeenCalledWith('b');
    });
});

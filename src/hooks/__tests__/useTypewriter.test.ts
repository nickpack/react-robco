import { act, renderHook } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { advanceTimersInSteps, mockReducedMotion } from '../../testUtils';
import { useTypewriter } from '../useTypewriter';

describe('useTypewriter', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    it('reveals one character per tick', () => {
        const { result } = renderHook(() =>
            useTypewriter('ABC', { speed: 10 }),
        );
        expect(result.current.output).toBe('');

        act(() => {
            vi.advanceTimersByTime(10);
        });
        expect(result.current.output).toBe('A');

        advanceTimersInSteps(2, 10);
        expect(result.current.output).toBe('ABC');
        expect(result.current.done).toBe(true);
    });

    it('waits for the start delay before the first character', () => {
        const { result } = renderHook(() =>
            useTypewriter('AB', { speed: 10, startDelay: 100 }),
        );
        act(() => {
            vi.advanceTimersByTime(105);
        });
        expect(result.current.output).toBe('');
        act(() => {
            vi.advanceTimersByTime(5);
        });
        expect(result.current.output).toBe('A');
    });

    it('calls onComplete once finished', () => {
        const onComplete = vi.fn();
        renderHook(() => useTypewriter('AB', { speed: 10, onComplete }));
        expect(onComplete).not.toHaveBeenCalled();
        advanceTimersInSteps(2, 10);
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it('skips to the end on demand', () => {
        const { result } = renderHook(() =>
            useTypewriter('HELLO', { speed: 10 }),
        );
        act(() => {
            result.current.skip();
        });
        expect(result.current.output).toBe('HELLO');
        expect(result.current.done).toBe(true);
    });

    it('returns the full text when disabled', () => {
        const onComplete = vi.fn();
        const { result } = renderHook(() =>
            useTypewriter('HELLO', { enabled: false, onComplete }),
        );
        expect(result.current.output).toBe('HELLO');
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it('returns the full text when the user prefers reduced motion', () => {
        mockReducedMotion();
        const { result } = renderHook(() => useTypewriter('HELLO'));
        expect(result.current.output).toBe('HELLO');
        mockReducedMotion(false);
    });

    it('restarts when the text changes', () => {
        const { result, rerender } = renderHook(
            ({ text }) => useTypewriter(text, { speed: 10 }),
            { initialProps: { text: 'AB' } },
        );
        advanceTimersInSteps(2, 10);
        expect(result.current.output).toBe('AB');

        rerender({ text: 'XYZ' });
        expect(result.current.output).toBe('');
        act(() => {
            vi.advanceTimersByTime(10);
        });
        expect(result.current.output).toBe('X');
    });

    it('catches up when timers fire late', () => {
        const { result } = renderHook(() =>
            useTypewriter('ABCDEF', { speed: 10 }),
        );
        act(() => {
            vi.setSystemTime(Date.now() + 30);
            vi.advanceTimersByTime(10);
        });
        expect(result.current.output).toBe('ABCD');
    });
});

/* istanbul ignore file */
import { act } from '@testing-library/react';
import { vi } from 'vitest';

/**
 * Makes `prefers-reduced-motion: reduce` match for the remainder of a test.
 */
export const mockReducedMotion = (reduce = true) => {
    vi.mocked(window.matchMedia).mockImplementation((query: string) => ({
        matches: reduce && query.includes('prefers-reduced-motion'),
        media: query,
        onchange: null,
        addEventListener: vi.fn(),
        removeEventListener: vi.fn(),
        addListener: vi.fn(),
        removeListener: vi.fn(),
        dispatchEvent: vi.fn(),
    }));
};

/**
 * Advances fake timers one step at a time, flushing React between each step
 * so that effects can schedule the next timer (as the typewriter does).
 */
export const advanceTimersInSteps = (steps: number, stepMs: number) => {
    for (let index = 0; index < steps; index++) {
        act(() => {
            vi.advanceTimersByTime(stepMs);
        });
    }
};

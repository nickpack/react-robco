import { createElement } from 'react';

import { renderHook } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { describe, expect, it } from 'vitest';

import { mockReducedMotion } from '../../testUtils';
import { usePrefersReducedMotion } from '../usePrefersReducedMotion';

describe('usePrefersReducedMotion', () => {
    it('is false by default', () => {
        const { result } = renderHook(() => usePrefersReducedMotion());
        expect(result.current).toBe(false);
    });

    it('reflects the media query', () => {
        mockReducedMotion();
        const { result } = renderHook(() => usePrefersReducedMotion());
        expect(result.current).toBe(true);
        mockReducedMotion(false);
    });

    it('is false when matchMedia is unavailable', () => {
        const matchMedia = window.matchMedia;
        // @ts-expect-error simulating a browser without matchMedia
        delete window.matchMedia;
        const { result, unmount } = renderHook(() => usePrefersReducedMotion());
        expect(result.current).toBe(false);
        unmount();
        window.matchMedia = matchMedia;
    });

    it('is false when rendered on the server', () => {
        const Probe = () => String(usePrefersReducedMotion());
        expect(renderToString(createElement(Probe))).toBe('false');
    });
});

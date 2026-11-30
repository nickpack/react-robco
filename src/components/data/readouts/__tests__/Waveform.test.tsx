import React from 'react';

import { act, render, screen } from '@testing-library/react';
import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

import { mockReducedMotion } from '../../../../testUtils';
import { Waveform } from '../Waveform';

const trace = (container: HTMLElement) =>
    container.querySelector('.trace')?.getAttribute('d');

describe('Waveform', () => {
    let frames: FrameRequestCallback[];

    beforeEach(() => {
        frames = [];
        vi.spyOn(window, 'requestAnimationFrame').mockImplementation(
            (callback) => {
                frames.push(callback);
                return frames.length;
            },
        );
        vi.spyOn(window, 'cancelAnimationFrame').mockImplementation(
            () => undefined,
        );
    });

    afterEach(() => {
        vi.restoreAllMocks();
        mockReducedMotion(false);
    });

    const runFrame = (time: number) => {
        act(() => {
            frames.shift()?.(time);
        });
    };

    it('draws an animated trace with a grid', () => {
        const { container } = render(<Waveform label="Radio signal" />);
        expect(screen.getByRole('img', { name: 'Radio signal' })).toHaveClass(
            'root',
        );
        expect(container.querySelector('.grid')).toBeInTheDocument();

        const first = trace(container);
        runFrame(500);
        expect(trace(container)).not.toBe(first);
        expect(frames).toHaveLength(1);
    });

    it('stops animating when unmounted', () => {
        const { unmount } = render(<Waveform label="Radio signal" />);
        unmount();
        expect(window.cancelAnimationFrame).toHaveBeenCalled();
    });

    it('draws a flat line when inactive', () => {
        const { container } = render(
            <Waveform label="Silent" active={false} grid={false} />,
        );
        expect(trace(container)).toBe('M0 50H200');
        expect(container.querySelector('.grid')).toBeNull();
        expect(window.requestAnimationFrame).not.toHaveBeenCalled();
    });

    it('draws provided samples, clamped to the display', () => {
        const { container } = render(
            <Waveform label="Audio" getSamples={() => [2, 0, -2]} />,
        );
        expect(trace(container)).toBe('M0.00 10.00L100.00 50.00L200.00 90.00');
    });

    it('draws a flat line when there are too few samples', () => {
        const { container } = render(
            <Waveform label="Audio" getSamples={() => [0.5]} />,
        );
        expect(trace(container)).toBe('M0 50H200');
    });

    it('holds still when the user prefers reduced motion', () => {
        mockReducedMotion();
        render(<Waveform label="Radio signal" />);
        expect(window.requestAnimationFrame).not.toHaveBeenCalled();
    });
});

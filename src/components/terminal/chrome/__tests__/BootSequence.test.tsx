import React from 'react';

import { act, render } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { BootSequence, DEFAULT_BOOT_LINES } from '../BootSequence';

describe('BootSequence', () => {
    it('prints the default boot lines', () => {
        const { container } = render(<BootSequence animate={false} />);
        expect(container.querySelectorAll('.line')).toHaveLength(
            DEFAULT_BOOT_LINES.length,
        );
    });

    it('is skippable by default and scrolls as lines complete', () => {
        vi.useFakeTimers();
        const onComplete = vi.fn();
        const onLineComplete = vi.fn();
        render(
            <BootSequence
                lines={['A', 'B']}
                speed={1}
                onLineComplete={onLineComplete}
                onComplete={onComplete}
            />,
        );
        act(() => {
            vi.advanceTimersByTime(1);
        });
        expect(onLineComplete).toHaveBeenCalledWith(0);
        expect(Element.prototype.scrollIntoView).toHaveBeenCalled();

        act(() => {
            window.dispatchEvent(new Event('pointerdown'));
        });
        expect(onComplete).toHaveBeenCalled();
    });

    it('can leave scrolling to the consumer', () => {
        vi.useFakeTimers();
        vi.mocked(Element.prototype.scrollIntoView).mockClear();
        const onLineComplete = vi.fn();
        render(
            <BootSequence
                lines={['A', 'B']}
                speed={1}
                autoScroll={false}
                onLineComplete={onLineComplete}
            />,
        );
        act(() => {
            vi.advanceTimersByTime(1);
        });
        expect(onLineComplete).toHaveBeenCalledWith(0);
        expect(Element.prototype.scrollIntoView).not.toHaveBeenCalled();
    });
});

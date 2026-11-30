import React from 'react';

import { act, render } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { advanceTimersInSteps } from '../../../../testUtils';
import { TypedLines } from '../TypedLines';

describe('TypedLines', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    it('types each line in turn', () => {
        const onLineComplete = vi.fn();
        const onComplete = vi.fn();
        const { container } = render(
            <TypedLines
                lines={['AB', 'C']}
                speed={10}
                lineDelay={50}
                onLineComplete={onLineComplete}
                onComplete={onComplete}
            />,
        );
        expect(container.querySelectorAll('.line')).toHaveLength(1);

        advanceTimersInSteps(2, 10);
        expect(onLineComplete).toHaveBeenCalledWith(0);
        expect(container.querySelectorAll('.line')).toHaveLength(2);

        advanceTimersInSteps(1, 60);
        expect(onLineComplete).toHaveBeenCalledWith(1);
        expect(onComplete).toHaveBeenCalledTimes(1);
        expect(container.textContent).toContain('AB');
        expect(container.textContent).toContain('C');
    });

    it('shows everything immediately when not animated', () => {
        const onComplete = vi.fn();
        const { container } = render(
            <TypedLines
                lines={['ONE', 'TWO']}
                animate={false}
                cursor
                onComplete={onComplete}
            />,
        );
        expect(container.querySelectorAll('.line')).toHaveLength(2);
        expect(container.querySelector('.blink')).toBeInTheDocument();
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it('jumps to the end on a key press when skippable', () => {
        const onComplete = vi.fn();
        const { container } = render(
            <TypedLines
                lines={['ONE', 'TWO', 'THREE']}
                skippable
                onComplete={onComplete}
            />,
        );
        act(() => {
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
        });
        expect(container.querySelectorAll('.line')).toHaveLength(3);
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it('ignores input when not skippable', () => {
        const { container } = render(<TypedLines lines={['ONE', 'TWO']} />);
        act(() => {
            window.dispatchEvent(new KeyboardEvent('keydown', { key: 'a' }));
        });
        expect(container.querySelectorAll('.line')).toHaveLength(1);
    });
});

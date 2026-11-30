import React from 'react';

import { render, screen } from '@testing-library/react';
import { beforeEach, describe, expect, it, vi } from 'vitest';

import { advanceTimersInSteps } from '../../../../testUtils';
import { TypedText } from '../TypedText';

const visibleText = (container: HTMLElement) =>
    Array.from(container.querySelectorAll('[aria-hidden="true"]'))
        .map((element) => element.textContent)
        .join('');

describe('TypedText', () => {
    beforeEach(() => {
        vi.useFakeTimers();
    });

    it('exposes the full text to assistive technology immediately', () => {
        const { container } = render(<TypedText text="WELCOME" />);
        expect(screen.getByText('WELCOME')).toBeInTheDocument();
        expect(visibleText(container)).toBe('');
    });

    it('types the text and hides the cursor when finished', () => {
        const onComplete = vi.fn();
        const { container } = render(
            <TypedText text="HI" speed={10} onComplete={onComplete} />,
        );
        const cursor = () =>
            container.querySelector(
                '[aria-hidden="true"] [aria-hidden="true"]',
            );
        expect(cursor()).toBeInTheDocument();
        advanceTimersInSteps(1, 10);
        expect(visibleText(container)).toBe('H');
        advanceTimersInSteps(1, 10);
        expect(visibleText(container)).toBe('HI');
        expect(cursor()).toBeNull();
        expect(onComplete).toHaveBeenCalledTimes(1);
    });

    it('can keep the cursor after typing', () => {
        const { container } = render(
            <TypedText text="HI" animate={false} cursor />,
        );
        expect(container.querySelector('.blink')).toBeInTheDocument();
    });

    it('renders the requested element', () => {
        const { container } = render(
            <TypedText as="h2" text="TITLE" animate={false} />,
        );
        expect(container.firstElementChild?.tagName).toBe('H2');
    });
});

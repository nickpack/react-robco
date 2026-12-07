import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { Slot } from '../Slot';

describe('Slot', () => {
    it('merges props onto its child', () => {
        const slotClick = vi.fn();
        const childClick = vi.fn();
        render(
            <Slot
                className="slot"
                style={{ color: 'red' }}
                data-slot=""
                onClick={slotClick}
            >
                <a
                    href="#somewhere"
                    className="child"
                    style={{ margin: 0 }}
                    onClick={childClick}
                >
                    Link
                </a>
            </Slot>,
        );
        const link = screen.getByRole('link', { name: 'Link' });
        expect(link).toHaveClass('slot', 'child');
        expect(link).toHaveAttribute('data-slot');
        expect(link).toHaveStyle({ color: 'rgb(255, 0, 0)', margin: '0px' });

        fireEvent.click(link);
        expect(childClick).toHaveBeenCalled();
        expect(slotClick).toHaveBeenCalled();
    });

    it('renders nothing without a valid element child', () => {
        const { container } = render(<Slot>text</Slot>);
        expect(container).toBeEmptyDOMElement();
    });

    it('lets a slot handler cancel the child handler', () => {
        const childClick = vi.fn();
        render(
            <Slot
                onClick={(event) => {
                    event.preventDefault();
                }}
            >
                <button onClick={childClick}>Child</button>
            </Slot>,
        );

        fireEvent.click(screen.getByRole('button', { name: 'Child' }));
        expect(childClick).not.toHaveBeenCalled();
    });
});

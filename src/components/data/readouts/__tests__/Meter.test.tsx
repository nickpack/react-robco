import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Meter } from '../Meter';

const ratio = (element: HTMLElement) =>
    element.style.getPropertyValue('--robco-meter-ratio');

describe('Meter', () => {
    it('exposes its value accessibly', () => {
        render(<Meter label="HP" value={45} max={90} showValue />);
        const meter = screen.getByRole('meter', { name: 'HP' });
        expect(meter).toHaveAttribute('aria-valuenow', '45');
        expect(meter).toHaveAttribute('aria-valuemax', '90');
        expect(ratio(meter)).toBe('0.5');
        expect(screen.getByText('45/90')).toBeInTheDocument();
    });

    it('clamps out of range values and supports segments', () => {
        render(
            <Meter
                aria-label="Rads"
                label={<span>RAD</span>}
                value={150}
                segments={10}
            />,
        );
        const meter = screen.getByRole('meter', { name: 'Rads' });
        expect(ratio(meter)).toBe('1');
        expect(meter).toHaveClass('segmented');
    });

    it('treats an empty range as zero', () => {
        render(<Meter aria-label="Empty" value={5} min={10} max={10} />);
        expect(ratio(screen.getByRole('meter'))).toBe('0');
    });

    it('has no accessible name from a non-text label', () => {
        render(<Meter label={<span>RAD</span>} value={10} />);
        expect(screen.getByRole('meter')).not.toHaveAttribute('aria-label');
    });
});

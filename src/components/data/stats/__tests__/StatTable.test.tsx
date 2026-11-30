import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StatTable } from '../StatTable';

describe('StatTable', () => {
    it('renders label and value pairs', () => {
        render(
            <StatTable
                rows={[
                    { label: 'Damage', value: 18 },
                    { id: 'weight', label: <em>Weight</em>, value: 3 },
                ]}
            />,
        );
        expect(screen.getByText('Damage').tagName).toBe('DT');
        expect(screen.getByText('18').tagName).toBe('DD');
        expect(screen.getByText('Weight').tagName).toBe('EM');
    });

    it('renders rows with element labels and no id', () => {
        render(
            <StatTable
                rows={[
                    { label: <em>Range</em>, value: 119 },
                    { label: <em>Accuracy</em>, value: 70 },
                ]}
            />,
        );
        expect(screen.getByText('Range').tagName).toBe('EM');
        expect(screen.getByText('70').tagName).toBe('DD');
    });

    it('uses shaded rows by default and supports plain rows', () => {
        const { container, rerender } = render(
            <StatTable rows={[{ label: 'Caps', value: 2287 }]} />,
        );
        expect(container.firstElementChild).toHaveClass('shaded');
        rerender(
            <StatTable
                variant="plain"
                rows={[{ label: 'Caps', value: 2287 }]}
            />,
        );
        expect(container.firstElementChild).toHaveClass('plain');
    });
});

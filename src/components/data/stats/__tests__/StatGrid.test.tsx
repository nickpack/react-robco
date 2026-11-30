import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StatGrid } from '../StatGrid';

describe('StatGrid', () => {
    it('renders each stat as a tile', () => {
        const { container } = render(
            <StatGrid
                items={[
                    { label: 'DMG', value: 18 },
                    { id: 'dr', label: <em>DR</em>, value: 25 },
                    { label: <em>RAD</em>, value: 10 },
                ]}
            />,
        );
        expect(container.querySelectorAll('.tile')).toHaveLength(3);
        expect(screen.getByText('DMG')).toHaveClass('label');
        expect(screen.getByText('25')).toHaveClass('value');
        expect(screen.getByText('RAD').tagName).toBe('EM');
    });
});

import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Rank } from '../Rank';

describe('Rank', () => {
    it('shows filled and empty stars with an accessible name', () => {
        render(<Rank value={3} label="TypeScript" />);
        const rank = screen.getByRole('img', { name: 'TypeScript: 3 of 5' });
        expect(rank).toHaveTextContent('★★★☆☆');
        expect(rank.querySelectorAll('.empty')).toHaveLength(2);
    });

    it('clamps and rounds the value', () => {
        const { rerender } = render(<Rank value={9} max={3} />);
        expect(screen.getByRole('img', { name: '3 of 3' })).toBeInTheDocument();
        rerender(<Rank value={-2} max={3} />);
        expect(screen.getByRole('img', { name: '0 of 3' })).toBeInTheDocument();
        rerender(<Rank value={1.6} max={3} />);
        expect(screen.getByRole('img', { name: '2 of 3' })).toBeInTheDocument();
    });

    it('supports custom symbols', () => {
        render(<Rank value={1} max={2} symbols={['■', '□']} />);
        expect(screen.getByRole('img')).toHaveTextContent('■□');
    });
});

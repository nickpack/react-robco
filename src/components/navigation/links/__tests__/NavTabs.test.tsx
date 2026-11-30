import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { NavTab, NavTabs } from '../NavTabs';

describe('NavTabs', () => {
    it('renders navigation links with the current page marked', () => {
        render(
            <NavTabs aria-label="Site">
                <NavTab href="#stat" active>
                    Stat
                </NavTab>
                <NavTab href="#inv">Inv</NavTab>
                <NavTab asChild>
                    <a href="#data">Data</a>
                </NavTab>
            </NavTabs>,
        );
        expect(
            screen.getByRole('navigation', { name: 'Site' }),
        ).toBeInTheDocument();
        expect(screen.getByRole('link', { name: 'Stat' })).toHaveAttribute(
            'aria-current',
            'page',
        );
        expect(screen.getByRole('link', { name: 'Inv' })).not.toHaveAttribute(
            'aria-current',
        );
        expect(screen.getByRole('link', { name: 'Data' })).toHaveClass('tab');
    });
});

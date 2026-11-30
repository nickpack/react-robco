import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { StatusBar, StatusBarItem } from '../StatusBar';

describe('StatusBar', () => {
    it('lays out items', () => {
        render(
            <StatusBar>
                <StatusBarItem>HP 90/90</StatusBarItem>
                <StatusBarItem grow align="center">
                    LEVEL 12
                </StatusBarItem>
                <StatusBarItem align="end">AP 70/70</StatusBarItem>
            </StatusBar>,
        );
        expect(screen.getByText('HP 90/90')).toHaveClass('item', 'start');
        expect(screen.getByText('LEVEL 12')).toHaveClass('grow', 'center');
        expect(screen.getByText('AP 70/70')).toHaveClass('end');
    });
});

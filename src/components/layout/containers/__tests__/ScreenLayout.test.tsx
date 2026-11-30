import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ScreenLayout } from '../ScreenLayout';

describe('ScreenLayout', () => {
    it('places the header, body and footer in order', () => {
        const { container } = render(
            <ScreenLayout header="TABS" footer="STATUS" className="mine">
                SCREEN
            </ScreenLayout>,
        );
        const root = container.firstElementChild;
        expect(root).toHaveClass('root', 'mine');
        expect(
            Array.from(root?.children ?? []).map((child) => [
                child.className,
                child.textContent,
            ]),
        ).toEqual([
            ['header', 'TABS'],
            ['body', 'SCREEN'],
            ['footer', 'STATUS'],
        ]);
    });

    it('omits the header and footer when not given', () => {
        render(<ScreenLayout>SCREEN</ScreenLayout>);
        const body = screen.getByText('SCREEN');
        expect(body).toHaveClass('body');
        expect(body.parentElement?.children).toHaveLength(1);
    });
});

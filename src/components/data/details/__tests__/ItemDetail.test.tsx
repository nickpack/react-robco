import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ItemDetail } from '../ItemDetail';

describe('ItemDetail', () => {
    it('renders the image, title, stats and description', () => {
        render(
            <ItemDetail
                image={<img src="/pistol.png" alt="Pistol" />}
                title="10mm Pistol"
                headingLevel={2}
                stats={[
                    { label: 'Damage', value: 18 },
                    { label: 'Weight', value: 4 },
                ]}
            >
                A reliable sidearm.
            </ItemDetail>,
        );
        expect(
            screen.getByRole('img', { name: 'Pistol' }).parentElement,
        ).toHaveClass('image');
        expect(
            screen.getByRole('heading', { level: 2, name: '10mm Pistol' }),
        ).toBeInTheDocument();
        expect(screen.getByText('Damage').tagName).toBe('DT');
        expect(screen.getByText('A reliable sidearm.')).toHaveClass(
            'description',
        );
    });

    it('renders only what it is given', () => {
        const { container } = render(<ItemDetail stats={[]} />);
        expect(container.firstElementChild).toBeEmptyDOMElement();
    });

    it('uses a level 3 heading by default', () => {
        render(<ItemDetail title="Stimpak" />);
        expect(
            screen.getByRole('heading', { level: 3, name: 'Stimpak' }),
        ).toBeInTheDocument();
    });
});

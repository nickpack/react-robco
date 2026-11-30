import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Heading } from '../Heading';

describe('Heading', () => {
    it('renders the requested level', () => {
        render(<Heading level={2}>Personnel</Heading>);
        const heading = screen.getByRole('heading', {
            level: 2,
            name: 'Personnel',
        });
        expect(heading).toHaveClass('root', 'level2');
        expect(heading).not.toHaveClass('underline');
    });

    it('applies the variant', () => {
        render(<Heading variant="inverted">Status</Heading>);
        expect(screen.getByRole('heading', { level: 1 })).toHaveClass(
            'inverted',
        );
    });
});

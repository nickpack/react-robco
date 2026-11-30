import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Divider } from '../Divider';

describe('Divider', () => {
    it('renders a separator with the chosen style', () => {
        render(<Divider variant="dashed" />);
        expect(screen.getByRole('separator')).toHaveClass('root', 'dashed');
    });

    it('is solid by default', () => {
        render(<Divider />);
        const divider = screen.getByRole('separator');
        expect(divider).toHaveClass('root');
        expect(divider).not.toHaveClass('dashed', 'double');
    });
});

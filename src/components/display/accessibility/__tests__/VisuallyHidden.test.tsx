import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { VisuallyHidden } from '../VisuallyHidden';

describe('VisuallyHidden', () => {
    it('keeps content accessible', () => {
        render(<VisuallyHidden>Secret</VisuallyHidden>);
        expect(screen.getByText('Secret')).toHaveClass('root');
    });
});

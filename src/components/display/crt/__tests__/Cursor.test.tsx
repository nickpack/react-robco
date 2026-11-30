import React from 'react';

import { render } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Cursor } from '../Cursor';

describe('Cursor', () => {
    it('is decorative and blinks by default', () => {
        const { container, rerender } = render(<Cursor />);
        const cursor = container.firstElementChild;
        expect(cursor).toHaveAttribute('aria-hidden', 'true');
        expect(cursor).toHaveClass('blink');

        rerender(<Cursor blink={false} />);
        expect(container.firstElementChild).not.toHaveClass('blink');
    });
});

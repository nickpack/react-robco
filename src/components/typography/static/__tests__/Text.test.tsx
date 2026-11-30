import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Text } from '../Text';

describe('Text', () => {
    it('renders a paragraph by default', () => {
        render(<Text>Body copy</Text>);
        expect(screen.getByText('Body copy').tagName).toBe('P');
        expect(screen.getByText('Body copy')).toHaveClass('paragraph');
    });

    it('supports other elements, tones and casing', () => {
        render(
            <Text as="span" tone="dim" uppercase>
                Aside
            </Text>,
        );
        const text = screen.getByText('Aside');
        expect(text.tagName).toBe('SPAN');
        expect(text).toHaveClass('dim', 'uppercase');
        expect(text).not.toHaveClass('paragraph');
    });
});

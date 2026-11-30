import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Panel } from '../Panel';

describe('Panel', () => {
    it('renders a titled panel', () => {
        render(
            <Panel title="Notes" aria-label="Notes">
                Content
            </Panel>,
        );
        expect(screen.getByRole('region', { name: 'Notes' })).not.toHaveClass(
            'untitled',
        );
        expect(screen.getByText('Notes')).toHaveClass('title');
        expect(screen.getByText('Content')).toHaveClass('body');
    });

    it('draws a full border without a title', () => {
        const { container } = render(<Panel>Content</Panel>);
        expect(container.firstElementChild).toHaveClass('untitled');
        expect(container.querySelector('header')).toBeNull();
    });
});

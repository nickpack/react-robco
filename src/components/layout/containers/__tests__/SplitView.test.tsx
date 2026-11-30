import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { SplitView } from '../SplitView';

describe('SplitView', () => {
    it('renders the list and detail columns', () => {
        const { container } = render(
            <SplitView
                list={<p>LIST</p>}
                detail={<p>DETAIL</p>}
                aria-label="Inventory"
            />,
        );
        expect(container.firstElementChild).toHaveAttribute(
            'aria-label',
            'Inventory',
        );
        expect(screen.getByText('LIST').parentElement).toHaveClass('list');
        expect(screen.getByText('DETAIL').parentElement).toHaveClass('detail');
    });
});

import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { DIAGRAM_POSITIONS } from '../../../../types/data/DiagramPosition';
import { StatusDiagram } from '../StatusDiagram';

describe('StatusDiagram', () => {
    it('places readouts around the figure', () => {
        render(
            <StatusDiagram
                figure={<span>FIGURE</span>}
                slots={Object.fromEntries(
                    DIAGRAM_POSITIONS.map((position) => [
                        position,
                        <span key={position}>{position}</span>,
                    ]),
                )}
            />,
        );
        expect(screen.getByText('FIGURE').parentElement).toHaveClass('figure');
        for (const position of DIAGRAM_POSITIONS) {
            expect(screen.getByText(position).parentElement).toHaveClass(
                'slot',
                position,
            );
        }
    });

    it('renders only the slots that are given', () => {
        const { container } = render(
            <StatusDiagram figure="FIGURE" slots={{ top: 'HEAD' }} />,
        );
        expect(container.querySelectorAll('.slot')).toHaveLength(1);
        expect(screen.getByText('HEAD')).toHaveClass('top');
    });

    it('renders just the figure without slots', () => {
        const { container } = render(<StatusDiagram figure="FIGURE" />);
        expect(container.querySelectorAll('.slot')).toHaveLength(0);
    });
});

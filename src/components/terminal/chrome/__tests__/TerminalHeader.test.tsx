import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';

import { TerminalHeader } from '../TerminalHeader';

describe('TerminalHeader', () => {
    it('renders the default banner', () => {
        render(<TerminalHeader animate={false} />);
        expect(
            screen.getByText('ROBCO INDUSTRIES UNIFIED OPERATING SYSTEM'),
        ).toBeInTheDocument();
        expect(screen.getByText('-Server 1-')).toBeInTheDocument();
        expect(screen.getByRole('banner')).toHaveClass('center');
    });

    it('omits empty lines and supports custom text', () => {
        const onComplete = vi.fn();
        const { container } = render(
            <TerminalHeader
                animate={false}
                title="PACK INDUSTRIES"
                subtitle=""
                server="-Portfolio-"
                align="start"
                onComplete={onComplete}
            />,
        );
        expect(container.querySelectorAll('.line')).toHaveLength(2);
        expect(screen.getByText('PACK INDUSTRIES')).toBeInTheDocument();
        expect(screen.getByRole('banner')).toHaveClass('start');
        expect(onComplete).toHaveBeenCalled();
    });

    it('types itself out by default', () => {
        vi.useFakeTimers();
        const { container } = render(<TerminalHeader />);
        expect(container.querySelectorAll('.line')).toHaveLength(1);
        expect(
            container.querySelector('.line [aria-hidden="true"]'),
        ).toHaveTextContent(/^$/);
    });
});

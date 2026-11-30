import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { ProgressBar } from '../ProgressBar';

describe('ProgressBar', () => {
    it('shows determinate progress', () => {
        render(<ProgressBar label="Downloading" value={30} max={60} />);
        const bar = screen.getByRole('progressbar', { name: 'Downloading' });
        expect(bar).toHaveAttribute('aria-valuenow', '30');
        expect(screen.getByText('50%')).toBeInTheDocument();
    });

    it('is indeterminate without a value', () => {
        render(<ProgressBar label="Working" />);
        const bar = screen.getByRole('progressbar');
        expect(bar).not.toHaveAttribute('aria-valuenow');
        expect(bar).toHaveClass('indeterminate');
        expect(screen.queryByText(/%/)).toBeNull();
    });

    it('handles a zero max', () => {
        render(<ProgressBar label="Zero" value={5} max={0} />);
        expect(screen.getByText('0%')).toBeInTheDocument();
    });
});

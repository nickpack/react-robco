import React from 'react';

import { render, screen } from '@testing-library/react';
import { describe, expect, it } from 'vitest';

import { Notice } from '../Notice';

describe('Notice', () => {
    it('announces info politely', () => {
        render(<Notice>READY</Notice>);
        expect(screen.getByRole('status')).toHaveTextContent('> READY');
    });

    it('interrupts for errors', () => {
        render(<Notice variant="error">ACCESS DENIED</Notice>);
        const alert = screen.getByRole('alert');
        expect(alert).toHaveTextContent('ERROR: ACCESS DENIED');
        expect(alert).toHaveClass('error');
    });

    it('supports a custom or absent prefix', () => {
        const { rerender } = render(
            <Notice variant="warning" prefix="!!">
                LOW POWER
            </Notice>,
        );
        expect(screen.getByRole('status')).toHaveTextContent('!! LOW POWER');
        rerender(<Notice prefix={null}>PLAIN</Notice>);
        expect(screen.getByRole('status')).toHaveTextContent(/^PLAIN$/);
    });
});

import React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { PipBoy } from '../PipBoy';

const BUTTONS = [
    { value: 'stats', label: 'Stats' },
    { value: 'items', label: 'Items' },
    { value: 'data', label: 'Data' },
];

describe('PipBoy', () => {
    it('shows its children on a screen inside the device', () => {
        const { container } = render(
            <PipBoy phosphor="amber" className="mine" nameplate="Model A">
                SCREEN
            </PipBoy>,
        );
        expect(container.firstElementChild).toHaveClass('root', 'mine');
        expect(container.firstElementChild).not.toHaveClass('fullscreen');
        expect(
            container.querySelector('.bezel > [data-robco-phosphor="amber"]'),
        ).toHaveClass('screen');
        expect(screen.getByText('SCREEN')).toBeInTheDocument();
        expect(screen.getByText('Model A')).toHaveClass(
            'nameplate',
            'engraved',
        );
        expect(screen.queryByRole('radiogroup')).toBeNull();
    });

    it('shows artwork on the nameplate without a plate', () => {
        const { rerender } = render(
            <PipBoy nameplate={<img src="badge.webp" alt="Badge" />} />,
        );
        const badge = screen.getByRole('img', { name: 'Badge' }).parentElement;
        expect(badge).toHaveClass('nameplate');
        expect(badge).not.toHaveClass('engraved');

        rerender(<PipBoy nameplate={3000} />);
        expect(screen.getByText('3000')).toHaveClass('engraved');
    });

    it('can fill the viewport', () => {
        const { container } = render(<PipBoy fullscreen />);
        expect(container.firstElementChild).toHaveClass('fullscreen');
    });

    it('selects sections with the lamp buttons', async () => {
        const user = userEvent.setup();
        const onValueChange = vi.fn();
        render(
            <PipBoy
                buttons={BUTTONS}
                defaultValue="stats"
                onValueChange={onValueChange}
            />,
        );
        const group = screen.getByRole('radiogroup', { name: 'Sections' });
        expect(group).toBeInTheDocument();
        const stats = screen.getByRole('radio', { name: 'Stats' });
        const items = screen.getByRole('radio', { name: 'Items' });
        expect(stats).toHaveAttribute('aria-checked', 'true');
        expect(stats).toHaveAttribute('tabindex', '0');
        expect(items).toHaveAttribute('aria-checked', 'false');
        expect(items).toHaveAttribute('tabindex', '-1');

        await user.click(items);
        expect(onValueChange).toHaveBeenCalledWith('items');
        expect(items).toHaveAttribute('aria-checked', 'true');
        expect(stats).toHaveAttribute('aria-checked', 'false');
    });

    it('moves between sections with the keyboard', async () => {
        const user = userEvent.setup();
        render(<PipBoy buttons={BUTTONS} defaultValue="stats" />);
        const [stats, items, data] = screen.getAllByRole('radio');

        stats?.focus();
        await user.keyboard('{ArrowRight}');
        expect(items).toHaveFocus();
        expect(items).toHaveAttribute('aria-checked', 'true');

        await user.keyboard('{ArrowLeft}');
        expect(stats).toHaveFocus();

        await user.keyboard('{ArrowRight}{ArrowRight}{ArrowRight}');
        expect(stats).toHaveFocus();

        await user.keyboard('{ArrowLeft}');
        expect(data).toHaveFocus();

        await user.keyboard('{Home}');
        expect(stats).toHaveFocus();

        await user.keyboard('{End}');
        expect(data).toHaveFocus();

        await user.keyboard('{a}');
        expect(data).toHaveFocus();
    });

    it('defaults to the first section and supports a controlled value', () => {
        const { rerender } = render(<PipBoy buttons={BUTTONS} />);
        expect(screen.getByRole('radio', { name: 'Stats' })).toHaveAttribute(
            'aria-checked',
            'true',
        );

        rerender(<PipBoy buttons={BUTTONS} value="data" />);
        expect(screen.getByRole('radio', { name: 'Data' })).toHaveAttribute(
            'aria-checked',
            'true',
        );
    });

    it('shows the gauge reading, clamped', () => {
        const { rerender } = render(<PipBoy gauge={0.25} gaugeLabel="Rads" />);
        const meter = screen.getByRole('meter', { name: 'Rads' });
        expect(meter).toHaveAttribute('aria-valuenow', '0.25');
        expect(
            (meter.firstElementChild as HTMLElement).style.getPropertyValue(
                '--robco-gauge',
            ),
        ).toBe('0.25');

        rerender(<PipBoy gauge={4} />);
        expect(
            screen.getByRole('meter', { name: 'Radiation' }),
        ).toHaveAttribute('aria-valuenow', '1');
        rerender(<PipBoy gauge={-1} />);
        expect(screen.getByRole('meter')).toHaveAttribute('aria-valuenow', '0');
    });

    it('turns the screen off and on with the knob', async () => {
        const user = userEvent.setup();
        const onPowerChange = vi.fn();
        const { container } = render(
            <PipBoy onPowerChange={onPowerChange}>SCREEN</PipBoy>,
        );
        const knob = screen.getByRole('button', { name: 'Power' });
        expect(knob).toHaveAttribute('aria-pressed', 'true');

        await user.click(knob);
        expect(onPowerChange).toHaveBeenCalledWith(false);
        expect(knob).toHaveAttribute('aria-pressed', 'false');
        expect(container.querySelector('.picture')).toHaveClass('off');
        expect(container.querySelector('.device')).toHaveClass('unpowered');
    });

    it('can start switched off', () => {
        const { container } = render(<PipBoy defaultPower={false} />);
        expect(container.querySelector('.picture')).toHaveClass('off');
    });
});

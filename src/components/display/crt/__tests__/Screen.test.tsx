import React from 'react';

import { render, screen } from '@testing-library/react';
import { userEvent } from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Screen } from '../Screen';

const EFFECT_LAYERS = [
    'bloom',
    'scanlines',
    'noise',
    'scanband',
    'flicker',
    'curvature',
    'reflection',
];

describe('Screen', () => {
    it('renders children with the default phosphor and all effects', () => {
        const { container } = render(<Screen>Hello</Screen>);
        const root = container.firstElementChild;
        expect(screen.getByText('Hello')).toHaveClass('content', 'jitter');
        expect(root).toHaveAttribute('data-robco-phosphor', 'green');
        expect(root).toHaveClass('root');
        expect(container.querySelector('.glass')).toHaveClass('glow');
        for (const layer of EFFECT_LAYERS) {
            expect(container.querySelector(`.${layer}`)).toHaveAttribute(
                'aria-hidden',
                'true',
            );
        }
    });

    it('applies a preset phosphor', () => {
        const { container } = render(<Screen phosphor="amber" />);
        expect(container.firstElementChild).toHaveAttribute(
            'data-robco-phosphor',
            'amber',
        );
    });

    it('accepts any CSS colour as a custom phosphor', () => {
        const { container } = render(
            <Screen phosphor="#ff00ff" style={{ width: 10 }} />,
        );
        const root = container.firstElementChild as HTMLElement;
        expect(root).toHaveAttribute('data-robco-phosphor', 'custom');
        expect(root.style.getPropertyValue('--robco-fg')).toBe('#ff00ff');
        expect(root.style.width).toBe('10px');
    });

    it('disables effects individually or entirely', () => {
        const { container, rerender } = render(
            <Screen effects={{ scanlines: false, glow: false, jitter: false }}>
                Text
            </Screen>,
        );
        expect(container.querySelector('.scanlines')).toBeNull();
        expect(container.querySelector('.glass')).not.toHaveClass('glow');
        expect(screen.getByText('Text')).not.toHaveClass('jitter');
        expect(container.querySelector('.curvature')).toBeInTheDocument();

        rerender(<Screen effects={false} />);
        expect(container.querySelectorAll('[aria-hidden]')).toHaveLength(0);
    });

    it('supports fullscreen, a bezel and the power-on animation', () => {
        const { container } = render(
            <Screen fullscreen bezel powerOn contentClassName="mine" />,
        );
        expect(container.firstElementChild).toHaveClass('fullscreen', 'bezel');
        expect(container.querySelector('.picture')).toHaveClass('powerOn');
        expect(container.querySelector('.content')).toHaveClass('mine');
    });

    it('only has a housing and controls with a bezel', () => {
        const { container, rerender } = render(<Screen />);
        expect(screen.queryByRole('button', { name: 'Power' })).toBeNull();
        expect(container.querySelector('.housing')).toBeNull();

        rerender(<Screen bezel />);
        expect(container.querySelector('.recess > .glass')).toBeInTheDocument();
        expect(container.querySelector('.panel')).toContainElement(
            screen.getByRole('button', { name: 'Power' }),
        );
    });

    it('switches off and back on with the power button', async () => {
        const user = userEvent.setup();
        const onPowerChange = vi.fn();
        const { container } = render(
            <Screen bezel onPowerChange={onPowerChange}>
                Text
            </Screen>,
        );
        const button = screen.getByRole('button', { name: 'Power' });
        const picture = container.querySelector('.picture');
        expect(button).toHaveAttribute('aria-pressed', 'true');
        expect(picture).not.toHaveClass('powerOn', 'off');
        expect(picture).not.toHaveAttribute('inert');

        await user.click(button);
        expect(onPowerChange).toHaveBeenLastCalledWith(false);
        expect(button).toHaveAttribute('aria-pressed', 'false');
        expect(picture).toHaveClass('off');
        expect(picture).toHaveAttribute('inert');

        await user.click(button);
        expect(onPowerChange).toHaveBeenLastCalledWith(true);
        expect(picture).toHaveClass('powerOn');
        expect(picture).not.toHaveClass('off');
    });

    it('offers a widescreen tube with a bezel', () => {
        const { container, rerender } = render(<Screen aspect="wide" />);
        expect(container.firstElementChild).not.toHaveClass('wide');
        rerender(<Screen bezel aspect="wide" />);
        expect(container.firstElementChild).toHaveClass('bezel', 'wide');
        rerender(<Screen bezel />);
        expect(container.firstElementChild).not.toHaveClass('wide');
    });

    it('can start switched off', () => {
        const { container } = render(<Screen bezel defaultPower={false} />);
        expect(container.querySelector('.picture')).toHaveClass('off');
    });

    it('follows a controlled power state', async () => {
        const user = userEvent.setup();
        const onPowerChange = vi.fn();
        const { container, rerender } = render(
            <Screen bezel power onPowerChange={onPowerChange} />,
        );
        await user.click(screen.getByRole('button', { name: 'Power' }));
        expect(onPowerChange).toHaveBeenCalledWith(false);
        expect(container.querySelector('.picture')).not.toHaveClass('off');

        rerender(<Screen bezel power={false} />);
        expect(container.querySelector('.picture')).toHaveClass('off');
        rerender(<Screen bezel power />);
        expect(container.querySelector('.picture')).toHaveClass('powerOn');
    });
});

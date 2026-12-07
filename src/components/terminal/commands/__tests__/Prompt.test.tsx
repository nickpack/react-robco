import React, { useState } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Prompt } from '../Prompt';

const mirror = (container: HTMLElement) =>
    container.querySelector('.mirror') as HTMLElement;

describe('Prompt', () => {
    it('submits and clears the value', async () => {
        const user = userEvent.setup();
        const onSubmit = vi.fn();
        render(<Prompt label="Command" onSubmit={onSubmit} />);
        const input = screen.getByRole('textbox', { name: 'Command' });

        await user.type(input, 'help{Enter}');
        expect(onSubmit).toHaveBeenCalledWith('help');
        expect(input).toHaveValue('');
    });

    it('can keep the value after submitting', async () => {
        const user = userEvent.setup();
        render(<Prompt label="Command" clearOnSubmit={false} />);
        const input = screen.getByRole('textbox');
        await user.type(input, 'dir{Enter}');
        expect(input).toHaveValue('dir');
    });

    it('mirrors the value with the cursor at the caret', () => {
        const { container } = render(
            <Prompt label="Command" defaultValue="abc" />,
        );
        const input = screen.getByRole('textbox');
        expect(mirror(container).textContent).toBe('abc ');

        (input as HTMLInputElement).setSelectionRange(1, 1);
        fireEvent.select(input);
        expect(container.querySelector('.cursor')?.textContent).toBe('b');
    });

    it('keeps the mirror scrolled in step with the input', () => {
        const onScroll = vi.fn();
        const { container } = render(
            <Prompt
                label="Command"
                defaultValue="a long command line"
                onScroll={onScroll}
            />,
        );
        const input = screen.getByRole('textbox') as HTMLInputElement;
        input.scrollLeft = 24;
        fireEvent.scroll(input);
        expect(onScroll).toHaveBeenCalled();
        expect(mirror(container).scrollLeft).toBe(24);
    });

    it('works as a controlled input', async () => {
        const user = userEvent.setup();
        const Controlled = () => {
            const [value, setValue] = useState('');
            return (
                <>
                    <Prompt
                        label="Command"
                        value={value}
                        onValueChange={(next) => {
                            setValue(next.toUpperCase());
                        }}
                    />
                    <output>{value}</output>
                </>
            );
        };
        render(<Controlled />);
        await user.type(screen.getByRole('textbox'), 'abc');
        expect(screen.getByRole('textbox')).toHaveValue('ABC');
    });

    it('does not submit or show a cursor when disabled', () => {
        const onSubmit = vi.fn();
        const { container } = render(
            <Prompt label="Command" disabled onSubmit={onSubmit} prefix="$" />,
        );
        fireEvent.submit(container.querySelector('form') as HTMLFormElement);
        expect(onSubmit).not.toHaveBeenCalled();
        expect(container.querySelector('.cursor')).toBeNull();
        expect(screen.getByText('$')).toBeInTheDocument();
    });
});

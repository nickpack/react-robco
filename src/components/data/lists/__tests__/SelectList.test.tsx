import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { SelectList } from '../SelectList';

const ITEMS = [
    { value: 'pistol', label: '10mm Pistol', marked: true },
    { value: 'bat', label: 'Baseball Bat', disabled: true },
    { value: 'stim', label: 'Stimpak', meta: '(4)' },
    { value: 'cap', label: 'Bottle Cap', meta: '(512)' },
];

describe('SelectList', () => {
    it('renders a listbox with the first enabled item selected', () => {
        render(<SelectList label="Weapons" items={ITEMS} />);
        const list = screen.getByRole('listbox', { name: 'Weapons' });
        const pistol = screen.getByRole('option', { name: /10mm Pistol/ });
        expect(list).toHaveAttribute('aria-activedescendant', pistol.id);
        expect(pistol).toHaveAttribute('aria-selected', 'true');
        expect(pistol).toHaveTextContent('■');
        expect(screen.getByText('(4)')).toHaveClass('meta');
    });

    it('moves the selection with the keyboard, skipping disabled items', async () => {
        const user = userEvent.setup();
        const onValueChange = vi.fn();
        const onActivate = vi.fn();
        render(
            <SelectList
                label="Items"
                items={ITEMS}
                onValueChange={onValueChange}
                onActivate={onActivate}
            />,
        );
        screen.getByRole('listbox').focus();

        await user.keyboard('{ArrowDown}');
        expect(onValueChange).toHaveBeenLastCalledWith('stim');
        await user.keyboard('{End}');
        expect(onValueChange).toHaveBeenLastCalledWith('cap');
        await user.keyboard('{ArrowDown}');
        expect(onValueChange).toHaveBeenLastCalledWith('cap');
        await user.keyboard('{Home}{ArrowUp}');
        expect(onValueChange).toHaveBeenLastCalledWith('pistol');
        await user.keyboard('{Enter}');
        expect(onActivate).toHaveBeenCalledWith('pistol');
        expect(Element.prototype.scrollIntoView).toHaveBeenCalled();
    });

    it('selects on hover and activates on click', async () => {
        const user = userEvent.setup();
        const onActivate = vi.fn();
        render(
            <SelectList
                label="Items"
                items={ITEMS}
                defaultValue="stim"
                onActivate={onActivate}
            />,
        );
        const cap = screen.getByRole('option', { name: /Bottle Cap/ });
        fireEvent.mouseEnter(cap);
        expect(cap).toHaveAttribute('aria-selected', 'true');

        const bat = screen.getByRole('option', { name: /Baseball Bat/ });
        fireEvent.mouseEnter(bat);
        await user.click(bat);
        expect(bat).toHaveAttribute('aria-selected', 'false');
        expect(onActivate).not.toHaveBeenCalled();

        await user.click(cap);
        expect(onActivate).toHaveBeenCalledWith('cap');
    });

    it('does not re-highlight the selected item on hover', () => {
        const onValueChange = vi.fn();
        render(
            <SelectList
                label="Items"
                items={ITEMS}
                defaultValue="cap"
                onValueChange={onValueChange}
            />,
        );
        fireEvent.mouseEnter(
            screen.getByRole('option', { name: /Bottle Cap/ }),
        );
        expect(onValueChange).not.toHaveBeenCalled();
    });

    it('handles an empty list', () => {
        render(<SelectList label="Empty" items={[]} />);
        const list = screen.getByRole('listbox');
        fireEvent.keyDown(list, { key: 'ArrowDown' });
        expect(list).not.toHaveAttribute('aria-activedescendant');
    });

    it('moves up one item at a time and ignores unrelated keys', async () => {
        const user = userEvent.setup();
        const onValueChange = vi.fn();
        render(
            <SelectList
                label="Items"
                items={ITEMS}
                defaultValue="cap"
                onValueChange={onValueChange}
            />,
        );
        screen.getByRole('listbox').focus();

        await user.keyboard('x');
        expect(onValueChange).not.toHaveBeenCalled();
        await user.keyboard('{ArrowUp}');
        expect(onValueChange).toHaveBeenLastCalledWith('stim');
    });

    it('does not activate when nothing valid is selected', async () => {
        const user = userEvent.setup();
        const onActivate = vi.fn();
        render(
            <SelectList
                label="Items"
                items={ITEMS}
                value="missing"
                onActivate={onActivate}
            />,
        );
        screen.getByRole('listbox').focus();
        await user.keyboard('{Enter}');
        expect(onActivate).not.toHaveBeenCalled();
    });

    it('respects a consumer key handler that prevents default', () => {
        const onValueChange = vi.fn();
        render(
            <SelectList
                label="Items"
                items={ITEMS}
                onValueChange={onValueChange}
                onKeyDown={(event) => {
                    event.preventDefault();
                }}
            />,
        );
        fireEvent.keyDown(screen.getByRole('listbox'), { key: 'ArrowDown' });
        expect(onValueChange).not.toHaveBeenCalled();
    });
});

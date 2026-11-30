import React from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Menu, MenuItem } from '../Menu';

const renderMenu = (props: React.ComponentProps<typeof Menu> = {}) => {
    const onSelect = vi.fn();
    render(
        <Menu aria-label="Main" {...props}>
            <MenuItem onSelect={onSelect}>About</MenuItem>
            <MenuItem disabled>Locked</MenuItem>
            <MenuItem href="#work">Work</MenuItem>
            <MenuItem asChild>
                <a href="#contact">Contact</a>
            </MenuItem>
        </Menu>,
    );
    return { onSelect };
};

describe('Menu', () => {
    it('renders buttons, links and slotted children as items', () => {
        renderMenu();
        expect(screen.getByRole('list', { name: 'Main' })).toHaveClass(
            'bracketed',
        );
        expect(screen.getByRole('button', { name: 'About' })).toHaveClass(
            'action',
        );
        expect(screen.getByRole('link', { name: 'Work' })).toHaveAttribute(
            'href',
            '#work',
        );
        expect(screen.getByRole('link', { name: 'Contact' })).toHaveClass(
            'action',
        );
    });

    it('calls onSelect when an item is activated', async () => {
        const user = userEvent.setup();
        const { onSelect } = renderMenu();
        await user.click(screen.getByRole('button', { name: 'About' }));
        expect(onSelect).toHaveBeenCalledTimes(1);

        screen.getByRole('button', { name: 'About' }).focus();
        await user.keyboard('{Enter}');
        expect(onSelect).toHaveBeenCalledTimes(2);
    });

    it('navigates with arrow keys, skipping disabled items and looping', async () => {
        const user = userEvent.setup();
        renderMenu({ autoFocus: true });
        const about = screen.getByRole('button', { name: 'About' });
        const work = screen.getByRole('link', { name: 'Work' });
        const contact = screen.getByRole('link', { name: 'Contact' });

        expect(about).toHaveFocus();
        await user.keyboard('{ArrowDown}');
        expect(work).toHaveFocus();
        await user.keyboard('{ArrowDown}');
        expect(contact).toHaveFocus();
        await user.keyboard('{ArrowDown}');
        expect(about).toHaveFocus();
        await user.keyboard('{ArrowUp}');
        expect(contact).toHaveFocus();
        await user.keyboard('{Home}');
        expect(about).toHaveFocus();
        await user.keyboard('{End}');
        expect(contact).toHaveFocus();
    });

    it('stops at the ends when loop is disabled', async () => {
        const user = userEvent.setup();
        renderMenu({ autoFocus: true, loop: false });
        await user.keyboard('{ArrowUp}');
        expect(screen.getByRole('button', { name: 'About' })).toHaveFocus();
        await user.keyboard('{End}{ArrowDown}');
        expect(screen.getByRole('link', { name: 'Contact' })).toHaveFocus();
    });

    it('moves focus to hovered items', () => {
        renderMenu();
        const work = screen.getByRole('link', { name: 'Work' });
        fireEvent.mouseOver(work);
        expect(work).toHaveFocus();
    });

    it('can leave focus alone on hover', () => {
        renderMenu({ focusOnHover: false, bracketed: false });
        const work = screen.getByRole('link', { name: 'Work' });
        fireEvent.mouseOver(work);
        expect(work).not.toHaveFocus();
        expect(screen.getByRole('list')).not.toHaveClass('bracketed');
    });

    it('respects a consumer key handler that prevents default', () => {
        renderMenu({
            autoFocus: true,
            onKeyDown: (event) => {
                event.preventDefault();
            },
        });
        fireEvent.keyDown(screen.getByRole('list'), { key: 'ArrowDown' });
        expect(screen.getByRole('button', { name: 'About' })).toHaveFocus();
    });

    it('does not activate disabled items', async () => {
        const user = userEvent.setup();
        const onSelect = vi.fn();
        render(
            <Menu>
                <MenuItem disabled onSelect={onSelect}>
                    Locked
                </MenuItem>
                <MenuItem disabled href="#nope">
                    Nope
                </MenuItem>
            </Menu>,
        );
        const locked = screen.getByRole('button', { name: 'Locked' });
        expect(locked).toHaveAttribute('aria-disabled', 'true');
        await user.click(locked);
        expect(onSelect).not.toHaveBeenCalled();
        expect(screen.getByText('Nope')).not.toHaveAttribute('href');
    });

    it('moves up one item at a time', async () => {
        const user = userEvent.setup();
        renderMenu({ autoFocus: true });
        await user.keyboard('{End}{ArrowUp}');
        expect(screen.getByRole('link', { name: 'Work' })).toHaveFocus();
    });

    it('does not scroll to an auto-focused menu', () => {
        const focus = vi.spyOn(HTMLElement.prototype, 'focus');
        renderMenu({ autoFocus: true });
        expect(focus).toHaveBeenCalledWith({ preventScroll: true });
        focus.mockRestore();
    });

    it('focuses nothing when an auto-focused menu is empty', () => {
        render(<Menu autoFocus aria-label="Empty" />);
        expect(document.body).toHaveFocus();
    });
});

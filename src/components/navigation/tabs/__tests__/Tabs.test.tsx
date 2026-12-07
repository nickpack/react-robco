import React, { useState } from 'react';

import { fireEvent, render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Tab, TabList, TabPanel, Tabs } from '../Tabs';

const renderTabs = (props: React.ComponentProps<typeof Tabs> = {}) =>
    render(
        <Tabs defaultValue="stat" {...props}>
            <TabList aria-label="Sections">
                <Tab value="stat">Stat</Tab>
                <Tab value="inv">Inv</Tab>
                <Tab value="data" disabled>
                    Data
                </Tab>
                <Tab value="radio">Radio</Tab>
            </TabList>
            <TabPanel value="stat">Status panel</TabPanel>
            <TabPanel value="inv">Inventory panel</TabPanel>
            <TabPanel value="radio" keepMounted>
                Radio panel
            </TabPanel>
        </Tabs>,
    );

describe('Tabs', () => {
    it('links tabs and panels with ARIA attributes', () => {
        renderTabs();
        const tab = screen.getByRole('tab', { name: 'Stat' });
        const panel = screen.getByRole('tabpanel', { name: 'Stat' });

        expect(screen.getByRole('tablist')).toHaveClass('list', 'primary');
        expect(tab).toHaveAttribute('aria-selected', 'true');
        expect(tab).toHaveAttribute('tabindex', '0');
        expect(tab).toHaveAttribute('aria-controls', panel.id);
        expect(panel).toHaveTextContent('Status panel');
        expect(screen.getByRole('tab', { name: 'Inv' })).toHaveAttribute(
            'tabindex',
            '-1',
        );
    });

    it('only mounts the active panel unless asked to keep others', () => {
        renderTabs();
        expect(screen.queryByText('Inventory panel')).toBeNull();
        expect(screen.getByText('Radio panel')).not.toBeVisible();
    });

    it('switches tabs on click', async () => {
        const user = userEvent.setup();
        const onValueChange = vi.fn();
        renderTabs({ onValueChange });
        await user.click(screen.getByRole('tab', { name: 'Inv' }));
        expect(onValueChange).toHaveBeenCalledWith('inv');
        expect(screen.getByRole('tabpanel')).toHaveTextContent(
            'Inventory panel',
        );
    });

    it('moves between tabs with the arrow keys, skipping disabled tabs', async () => {
        const user = userEvent.setup();
        renderTabs();
        await user.click(screen.getByRole('tab', { name: 'Stat' }));
        await user.keyboard('{ArrowRight}');
        expect(screen.getByRole('tab', { name: 'Inv' })).toHaveFocus();
        await user.keyboard('{ArrowRight}');
        expect(screen.getByRole('tab', { name: 'Radio' })).toHaveFocus();
        expect(screen.getByText('Radio panel')).toBeVisible();
        await user.keyboard('{ArrowRight}');
        expect(screen.getByRole('tab', { name: 'Stat' })).toHaveFocus();
        await user.keyboard('{ArrowLeft}');
        expect(screen.getByRole('tab', { name: 'Radio' })).toHaveFocus();
        await user.keyboard('{Home}');
        expect(screen.getByRole('tab', { name: 'Stat' })).toHaveFocus();
        await user.keyboard('{End}');
        expect(screen.getByRole('tab', { name: 'Radio' })).toHaveFocus();
    });

    it('can be controlled', async () => {
        const user = userEvent.setup();
        const Controlled = () => {
            const [value, setValue] = useState('inv');
            return (
                <Tabs value={value} onValueChange={setValue}>
                    <TabList variant="secondary">
                        <Tab value="stat">Stat</Tab>
                        <Tab value="inv">Inv</Tab>
                    </TabList>
                </Tabs>
            );
        };
        render(<Controlled />);
        expect(screen.getByRole('tablist')).toHaveClass('secondary');
        expect(screen.getByRole('tab', { name: 'Inv' })).toHaveAttribute(
            'aria-selected',
            'true',
        );
        await user.click(screen.getByRole('tab', { name: 'Stat' }));
        expect(screen.getByRole('tab', { name: 'Stat' })).toHaveAttribute(
            'aria-selected',
            'true',
        );
    });

    it('throws a helpful error outside of Tabs', () => {
        vi.spyOn(console, 'error').mockImplementation(() => undefined);
        expect(() => render(<Tab value="x">X</Tab>)).toThrow(
            '<Tab> must be rendered inside <Tabs>',
        );
        vi.mocked(console.error).mockRestore();
    });

    it('moves left one tab at a time and ignores unrelated keys', async () => {
        const user = userEvent.setup();
        renderTabs({ defaultValue: 'inv' });
        await user.click(screen.getByRole('tab', { name: 'Inv' }));
        await user.keyboard('x');
        expect(screen.getByRole('tab', { name: 'Inv' })).toHaveFocus();
        await user.keyboard('{ArrowLeft}');
        expect(screen.getByRole('tab', { name: 'Stat' })).toHaveFocus();
    });

    it('respects consumer handlers that prevent default', async () => {
        const user = userEvent.setup();
        render(
            <Tabs defaultValue="stat">
                <TabList
                    onKeyDown={(event) => {
                        event.preventDefault();
                    }}
                >
                    <Tab value="stat">Stat</Tab>
                    <Tab
                        value="inv"
                        onClick={(event) => {
                            event.preventDefault();
                        }}
                    >
                        Inv
                    </Tab>
                </TabList>
            </Tabs>,
        );
        await user.click(screen.getByRole('tab', { name: 'Stat' }));
        await user.keyboard('{ArrowRight}');
        expect(screen.getByRole('tab', { name: 'Stat' })).toHaveFocus();

        await user.click(screen.getByRole('tab', { name: 'Inv' }));
        expect(screen.getByRole('tab', { name: 'Inv' })).toHaveAttribute(
            'aria-selected',
            'false',
        );
    });

    it('does not fire consumer click handlers when arrowing', async () => {
        const user = userEvent.setup();
        const onClick = vi.fn();
        render(
            <Tabs defaultValue="stat">
                <TabList aria-label="Sections">
                    <Tab value="stat" onClick={onClick}>
                        Stat
                    </Tab>
                    <Tab value="inv" onClick={onClick}>
                        Inv
                    </Tab>
                </TabList>
            </Tabs>,
        );

        await user.click(screen.getByRole('tab', { name: 'Stat' }));
        onClick.mockClear();
        await user.keyboard('{ArrowRight}');

        expect(onClick).not.toHaveBeenCalled();
        expect(screen.getByRole('tab', { name: 'Inv' })).toHaveAttribute(
            'aria-selected',
            'true',
        );
    });

    it('handles an empty or custom tab list', () => {
        const { rerender } = render(
            <Tabs defaultValue="stat">
                <TabList aria-label="Empty" />
            </Tabs>,
        );
        fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
        expect(screen.getByRole('tablist')).toBeInTheDocument();

        rerender(
            <Tabs defaultValue="stat">
                <TabList aria-label="Custom">
                    <button type="button" role="tab">
                        Custom
                    </button>
                </TabList>
            </Tabs>,
        );
        screen.getByRole('tab').focus();
        fireEvent.keyDown(screen.getByRole('tablist'), { key: 'ArrowRight' });
        expect(screen.getByRole('tab')).toHaveTextContent('Custom');
    });

    it('gives tabs with similar values distinct ids', () => {
        render(
            <Tabs defaultValue="a b">
                <TabList aria-label="Sections">
                    <Tab value="a b">Spaced</Tab>
                    <Tab value="a-b">Dashed</Tab>
                </TabList>
                <TabPanel value="a b">Spaced panel</TabPanel>
            </Tabs>,
        );
        const [spaced, dashed] = screen.getAllByRole('tab');
        expect(spaced?.id).not.toBe(dashed?.id);
    });
});

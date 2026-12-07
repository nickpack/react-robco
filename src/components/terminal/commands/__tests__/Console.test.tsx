import React from 'react';

import { act, render, screen, waitFor } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { describe, expect, it, vi } from 'vitest';

import { Console } from '../Console';

const setup = (props: Partial<React.ComponentProps<typeof Console>> = {}) => {
    const user = userEvent.setup();
    render(
        <Console
            animateOutput={false}
            welcome="WELCOME, OVERSEER"
            commands={{
                echo: {
                    description: 'Repeat the arguments',
                    run: (args) => args.join(' '),
                },
                secret: { hidden: true, run: () => 'HIDDEN' },
                status: () => <strong>ALL SYSTEMS NOMINAL</strong>,
                fail: () => {
                    throw new Error('MEMORY FAULT');
                },
            }}
            {...props}
        />,
    );
    const input = screen.getByRole('textbox', { name: 'Command' });
    const run = (line: string) => user.type(input, `${line}{Enter}`);
    return { user, input, run };
};

describe('Console', () => {
    it('shows the welcome message', () => {
        setup();
        expect(screen.getByText('WELCOME, OVERSEER')).toBeInTheDocument();
    });

    it('runs commands and echoes the input', async () => {
        const { run } = setup();
        await run('ECHO hello world');
        expect(screen.getByText('> ECHO hello world')).toBeInTheDocument();
        expect(screen.getAllByText('hello world')).not.toHaveLength(0);
    });

    it('renders React node output', async () => {
        const { run } = setup();
        await run('status');
        expect(screen.getByText('ALL SYSTEMS NOMINAL').tagName).toBe('STRONG');
    });

    it('lists visible commands with help', async () => {
        const { run } = setup();
        await run('help');
        const log = screen.getByRole('log');
        expect(log).toHaveTextContent('ECHO');
        expect(log).toHaveTextContent('Repeat the arguments');
        expect(log).toHaveTextContent('CLEAR');
        expect(log).not.toHaveTextContent('SECRET');
    });

    it('clears the log', async () => {
        const { run } = setup();
        await run('echo one');
        await run('clear');
        expect(screen.getByRole('log')).toBeEmptyDOMElement();
    });

    it('reports unknown commands', async () => {
        const { run } = setup();
        await run('hack');
        expect(screen.getByRole('log')).toHaveTextContent(
            "ERROR: UNKNOWN COMMAND 'HACK'",
        );
    });

    it('does not treat inherited object properties as commands', async () => {
        const { run } = setup();
        await run('constructor');
        expect(screen.getByRole('log')).toHaveTextContent(
            "ERROR: UNKNOWN COMMAND 'CONSTRUCTOR'",
        );
    });

    it('caps the log at maxEntries', async () => {
        const { run } = setup({ maxEntries: 2 });
        await run('echo one');
        await run('echo two');
        await run('echo three');
        const log = screen.getByRole('log');
        expect(log.children).toHaveLength(2);
        expect(log).not.toHaveTextContent('one');
        expect(log).toHaveTextContent('three');
    });

    it('supports a custom not found renderer and no built-ins', async () => {
        const { run } = setup({
            builtIns: false,
            renderNotFound: (name) => `NO ${name}`,
        });
        await run('help');
        expect(screen.getByRole('log')).toHaveTextContent('NO help');
    });

    it('follows typed output as the log grows', () => {
        const callbacks: ResizeObserverCallback[] = [];
        const observe = vi.fn();
        const disconnect = vi.fn();
        class MockResizeObserver {
            constructor(callback: ResizeObserverCallback) {
                callbacks.push(callback);
            }
            observe = observe;
            disconnect = disconnect;
            unobserve = vi.fn();
        }
        vi.stubGlobal('ResizeObserver', MockResizeObserver);

        try {
            const { unmount } = render(
                <Console commands={{}} animateOutput={false} />,
            );
            expect(observe).toHaveBeenCalledWith(screen.getByRole('log'));

            const scrollIntoView = vi.mocked(Element.prototype.scrollIntoView);
            scrollIntoView.mockClear();
            act(() => {
                callbacks[0]?.([], {} as ResizeObserver);
            });
            expect(scrollIntoView).toHaveBeenCalled();

            unmount();
            expect(disconnect).toHaveBeenCalled();
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it('keeps the prompt above the scroll container padding', () => {
        const callbacks: ResizeObserverCallback[] = [];
        class MockResizeObserver {
            constructor(callback: ResizeObserverCallback) {
                callbacks.push(callback);
            }
            observe() {
                return undefined;
            }
            disconnect() {
                return undefined;
            }
            unobserve() {
                return undefined;
            }
        }
        vi.stubGlobal('ResizeObserver', MockResizeObserver);

        try {
            render(
                <div
                    data-testid="scroll"
                    style={{ overflowY: 'auto', paddingBottom: '10px' }}
                >
                    <Console commands={{}} animateOutput={false} />
                </div>,
            );
            const box = screen.getByTestId('scroll');
            const input = screen.getByRole('textbox');
            box.scrollTop = 0;
            vi.spyOn(box, 'getBoundingClientRect').mockReturnValue({
                bottom: 500,
            } as DOMRect);
            vi.spyOn(input, 'getBoundingClientRect').mockReturnValue({
                bottom: 540,
            } as DOMRect);

            act(() => {
                callbacks[0]?.([], {} as ResizeObserver);
            });
            expect(box.scrollTop).toBe(50);

            // Nothing to do when the prompt already sits inside the padding.
            vi.spyOn(input, 'getBoundingClientRect').mockReturnValue({
                bottom: 480,
            } as DOMRect);
            act(() => {
                callbacks[0]?.([], {} as ResizeObserver);
            });
            expect(box.scrollTop).toBe(50);
        } finally {
            vi.unstubAllGlobals();
        }
    });

    it('reports errors thrown by commands', async () => {
        const { run } = setup();
        await run('fail');
        expect(screen.getByRole('log')).toHaveTextContent(
            'ERROR: MEMORY FAULT',
        );
    });

    it('echoes blank lines without running anything', async () => {
        const { run } = setup();
        await run(' ');
        expect(screen.getByRole('log').children).toHaveLength(1);
    });

    it('waits for asynchronous commands', async () => {
        let resolve: (value: string) => void = () => undefined;
        const user = userEvent.setup();
        render(
            <Console
                animateOutput={false}
                commands={{
                    load: () =>
                        new Promise<string>((done) => {
                            resolve = done;
                        }),
                }}
            />,
        );
        const input = screen.getByRole('textbox');
        await user.type(input, 'load{Enter}');
        expect(input).toHaveAttribute('readonly');

        resolve('LOADED');
        await waitFor(() => {
            expect(screen.getByRole('log')).toHaveTextContent('LOADED');
        });
        expect(input).not.toHaveAttribute('readonly');
    });

    it('recalls history with the arrow keys', async () => {
        const { user, input, run } = setup();
        await run('echo one');
        await run('echo two');

        await user.keyboard('{ArrowUp}');
        expect(input).toHaveValue('echo two');
        await user.keyboard('{ArrowUp}{ArrowUp}');
        expect(input).toHaveValue('echo one');
        await user.keyboard('{ArrowDown}');
        expect(input).toHaveValue('echo two');
        await user.keyboard('{ArrowDown}');
        expect(input).toHaveValue('');
    });

    it('focuses the prompt when the console is clicked', async () => {
        const onClick = vi.fn();
        const { user, input } = setup({ onClick });
        await user.click(screen.getByText('WELCOME, OVERSEER'));
        expect(input).toHaveFocus();
        expect(onClick).toHaveBeenCalled();
    });

    it('types out string output when animated', async () => {
        const user = userEvent.setup();
        render(<Console commands={{ ping: () => 'PONG' }} />);
        await user.type(screen.getByRole('textbox'), 'ping{Enter}');
        await waitFor(() => {
            expect(
                screen.getByRole('log').querySelector('[aria-hidden="true"]'),
            ).toHaveTextContent('PONG');
        });
    });

    it('reports non-Error values thrown by commands', async () => {
        const user = userEvent.setup();
        render(
            <Console
                animateOutput={false}
                commands={{
                    panic: () => {
                        // eslint-disable-next-line @typescript-eslint/only-throw-error
                        throw 'REACTOR BREACH';
                    },
                }}
            />,
        );
        await user.type(screen.getByRole('textbox'), 'panic{Enter}');
        expect(screen.getByRole('log')).toHaveTextContent(
            'ERROR: REACTOR BREACH',
        );
    });

    it('does nothing when recalling with no history', async () => {
        const { user, input } = setup();
        await user.click(input);
        await user.keyboard('{ArrowUp}{ArrowDown}');
        expect(input).toHaveValue('');
    });

    it('leaves focus alone while text is selected', async () => {
        const { user, input } = setup();
        const selection = vi
            .spyOn(window, 'getSelection')
            .mockReturnValue({ toString: () => 'OVERSEER' } as Selection);
        await user.click(screen.getByText('WELCOME, OVERSEER'));
        expect(input).not.toHaveFocus();
        selection.mockRestore();
    });

    it('ignores submissions while a command is running', async () => {
        let resolve: (value: string) => void = () => undefined;
        const load = vi.fn(
            () =>
                new Promise<string>((done) => {
                    resolve = done;
                }),
        );
        const user = userEvent.setup();
        render(<Console animateOutput={false} commands={{ load }} />);
        const input = screen.getByRole('textbox');

        await user.type(input, 'load{Enter}');
        await user.keyboard('{Enter}');
        expect(load).toHaveBeenCalledTimes(1);

        resolve('DONE');
        await waitFor(() => {
            expect(input).not.toHaveAttribute('readonly');
        });
    });
});

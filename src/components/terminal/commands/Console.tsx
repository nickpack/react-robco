import React, { useEffect, useRef, useState } from 'react';

import type {
    CommandHandler,
    ConsoleCommand,
    ConsoleContext,
} from '../../../types/terminal/ConsoleCommand';
import { cx } from '../../../utils/cx';
import { TypedText } from '../../typography/animated/TypedText';
import styles from './Console.module.scss';
import { Prompt } from './Prompt';

interface Entry {
    id: number;
    input?: string;
    output: React.ReactNode;
}

export interface ConsoleProps
    extends Omit<React.ComponentPropsWithRef<'div'>, 'prefix'> {
    /**
     * Commands keyed by name. A value may be a handler function or a
     * {@link ConsoleCommand} with a description. Strings returned from a
     * handler are typed out; any other React node is rendered as-is.
     */
    commands: Record<string, ConsoleCommand | CommandHandler>;
    /** Output shown before the first prompt. */
    welcome?: React.ReactNode;
    /** Prompt prefix. Defaults to `>`. */
    prefix?: string;
    /** Accessible label for the input. Defaults to `Command`. */
    label?: string;
    /** Register `help` and `clear` commands. Defaults to true. */
    builtIns?: boolean;
    /** Type out string output. Defaults to true. */
    animateOutput?: boolean;
    /** Output for an unrecognised command. */
    renderNotFound?: (name: string) => React.ReactNode;
    /** Focus the prompt on mount. Defaults to false. */
    autoFocus?: boolean;
}

const normalise = (
    commands: ConsoleProps['commands'],
): Record<string, ConsoleCommand> =>
    Object.fromEntries(
        Object.entries(commands).map(([name, command]) => [
            name.toLowerCase(),
            typeof command === 'function' ? { run: command } : command,
        ]),
    );

const BUILT_INS: Record<string, ConsoleCommand> = {
    help: {
        description: 'List available commands',
        run: (_args, { commands }) =>
            Object.entries(commands)
                .filter(([, command]) => !command.hidden)
                .map(([name, command]) =>
                    command.description
                        ? `${name.toUpperCase().padEnd(12)}${command.description}`
                        : name.toUpperCase(),
                )
                .join('\n'),
    },
    clear: {
        description: 'Clear the screen',
        run: (_args, { clear }) => {
            clear();
            return null;
        },
    },
};

const defaultNotFound = (name: string) =>
    `ERROR: UNKNOWN COMMAND '${name.toUpperCase()}'. TYPE HELP FOR A LIST OF COMMANDS.`;

/**
 * An interactive command line. Supports command history with the up and
 * down arrow keys, asynchronous commands, and typed output.
 */
export const Console: React.FC<ConsoleProps> = ({
    commands,
    welcome,
    prefix = '>',
    label = 'Command',
    builtIns = true,
    animateOutput = true,
    renderNotFound = defaultNotFound,
    autoFocus = false,
    className,
    onClick,
    ref,
    ...rest
}) => {
    const [entries, setEntries] = useState<Entry[]>([]);
    const [input, setInput] = useState('');
    const [busy, setBusy] = useState(false);
    const nextId = useRef(0);
    const history = useRef<string[]>([]);
    const historyIndex = useRef<number | null>(null);
    const inputRef = useRef<HTMLInputElement>(null);

    const registry = {
        ...(builtIns ? BUILT_INS : {}),
        ...normalise(commands),
    };

    useEffect(() => {
        if (!busy) {
            inputRef.current?.scrollIntoView({ block: 'nearest' });
        }
    }, [entries.length, busy]);

    const append = (entry: Omit<Entry, 'id'>) => {
        const id = nextId.current++;
        setEntries((previous) => [...previous, { ...entry, id }]);
    };

    const run = async (raw: string) => {
        const line = raw.trim();
        historyIndex.current = null;

        if (!line) {
            append({ input: raw, output: null });
            return;
        }

        history.current = [...history.current, line];
        const [name, ...args] = line.split(/\s+/) as [string, ...string[]];
        const command = registry[name.toLowerCase()];

        if (!command) {
            append({ input: raw, output: renderNotFound(name) });
            return;
        }

        const state = { cleared: false };
        const context: ConsoleContext = {
            clear: () => {
                state.cleared = true;
                setEntries([]);
            },
            commands: registry,
        };

        setBusy(true);
        try {
            const output = await command.run(args, context);
            if (!state.cleared) {
                append({ input: raw, output });
            }
        } catch (error) {
            append({
                input: raw,
                output: `ERROR: ${error instanceof Error ? error.message : String(error)}`,
            });
        } finally {
            setBusy(false);
        }
    };

    const recall = (direction: -1 | 1) => {
        const items = history.current;
        if (items.length === 0) {
            return;
        }
        const current = historyIndex.current ?? items.length;
        const next = Math.max(0, Math.min(items.length, current + direction));
        historyIndex.current = next === items.length ? null : next;
        setInput(items[next] ?? '');
    };

    const renderOutput = (output: React.ReactNode, latest: boolean) => {
        if (typeof output === 'string') {
            return (
                <TypedText
                    as="div"
                    className={styles.output}
                    text={output}
                    speed={8}
                    animate={animateOutput && latest}
                />
            );
        }
        if (output === null || output === undefined || output === false) {
            return null;
        }
        return <div className={styles.output}>{output}</div>;
    };

    return (
        <div
            {...rest}
            ref={ref}
            className={cx(styles.root, className)}
            onClick={(event) => {
                onClick?.(event);
                if (!window.getSelection()?.toString()) {
                    inputRef.current?.focus({ preventScroll: true });
                }
            }}
        >
            {welcome !== undefined && (
                <div className={styles.welcome}>{welcome}</div>
            )}
            <div role="log" aria-live="polite" className={styles.log}>
                {entries.map((entry, index) => (
                    <div key={entry.id} className={styles.entry}>
                        {entry.input !== undefined && (
                            <div className={styles.echo}>
                                {prefix} {entry.input}
                            </div>
                        )}
                        {renderOutput(
                            entry.output,
                            index === entries.length - 1,
                        )}
                    </div>
                ))}
            </div>
            <Prompt
                ref={inputRef}
                label={label}
                prefix={prefix}
                value={input}
                readOnly={busy}
                aria-busy={busy}
                autoFocus={autoFocus}
                onValueChange={setInput}
                onSubmit={(value) => {
                    if (!busy) {
                        void run(value);
                    }
                }}
                onKeyDown={(event) => {
                    if (event.key === 'ArrowUp') {
                        event.preventDefault();
                        recall(-1);
                    } else if (event.key === 'ArrowDown') {
                        event.preventDefault();
                        recall(1);
                    }
                }}
            />
        </div>
    );
};

import type { ReactNode } from 'react';

export interface ConsoleContext {
    /** Remove all previous output from the console. */
    clear: () => void;
    /** The registered commands, including built-ins. */
    commands: Readonly<Record<string, ConsoleCommand>>;
}

export type CommandHandler = (
    args: string[],
    context: ConsoleContext,
) => ReactNode | Promise<ReactNode>;

export interface ConsoleCommand {
    /** Shown alongside the command name by the `help` built-in. */
    description?: string;
    /** Exclude the command from `help` output. */
    hidden?: boolean;
    run: CommandHandler;
}

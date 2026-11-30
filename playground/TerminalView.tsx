import React, { useState } from 'react';

import {
    Console,
    Divider,
    Heading,
    Menu,
    MenuItem,
    Notice,
    PHOSPHORS,
    Panel,
    PhosphorImage,
    ProgressBar,
    ScreenEffects,
    TerminalHeader,
    Text,
    TypedText,
} from '../src';
import type { DisplaySettings, Mode } from './App';

type Page = 'home' | 'about' | 'console' | 'settings';

interface TerminalViewProps {
    settings: DisplaySettings;
    onSettingsChange: (settings: DisplaySettings) => void;
    onModeChange: (mode: Mode) => void;
}

// A small generated image to demonstrate phosphor tinting without shipping
// any assets with the playground.
const SAMPLE_IMAGE = `data:image/svg+xml;utf8,${encodeURIComponent(
    `<svg xmlns="http://www.w3.org/2000/svg" width="240" height="160">
        <defs><radialGradient id="g"><stop offset="0" stop-color="#fff"/><stop offset="1" stop-color="#000"/></radialGradient></defs>
        <rect width="240" height="160" fill="url(#g)"/>
        <circle cx="120" cy="80" r="44" fill="none" stroke="#000" stroke-width="10"/>
        <path d="M120 36v88M76 80h88" stroke="#000" stroke-width="6"/>
    </svg>`,
)}`;

const EFFECT_NAMES = Object.keys({
    scanlines: true,
    flicker: true,
    glow: true,
    bloom: true,
    noise: true,
    curvature: true,
    scanband: true,
    jitter: true,
    glass: true,
} satisfies Required<ScreenEffects>) as (keyof ScreenEffects)[];

// The playground is published beside the API reference.
const DOCS_URL = import.meta.env.DEV
    ? 'https://nickpack.github.io/react-robco/'
    : '../';

const BackItem: React.FC<{ onSelect: () => void }> = ({ onSelect }) => (
    <MenuItem onSelect={onSelect}>Back</MenuItem>
);

export const TerminalView: React.FC<TerminalViewProps> = ({
    settings,
    onSettingsChange,
    onModeChange,
}) => {
    const [page, setPage] = useState<Page>('home');
    const [headerDone, setHeaderDone] = useState(false);
    const home = () => {
        setPage('home');
    };

    return (
        <>
            <TerminalHeader
                server="-Server 1-"
                onComplete={() => {
                    setHeaderDone(true);
                }}
            />

            {headerDone && page === 'home' && (
                <>
                    <TypedText
                        as="p"
                        text="Welcome, Overseer. Please select an option."
                    />
                    <nav aria-label="Main">
                        <Menu autoFocus>
                            <MenuItem
                                onSelect={() => {
                                    setPage('about');
                                }}
                            >
                                About this terminal
                            </MenuItem>
                            <MenuItem
                                onSelect={() => {
                                    setPage('console');
                                }}
                            >
                                Open command line
                            </MenuItem>
                            <MenuItem
                                onSelect={() => {
                                    onModeChange('pipboy');
                                }}
                            >
                                Switch to Pip-Boy mode
                            </MenuItem>
                            <MenuItem
                                onSelect={() => {
                                    setPage('settings');
                                }}
                            >
                                Display settings
                            </MenuItem>
                            <MenuItem disabled>Overseer archives</MenuItem>
                            <MenuItem
                                onSelect={() => {
                                    onModeChange('boot');
                                }}
                            >
                                Reboot
                            </MenuItem>
                            <MenuItem href={DOCS_URL}>Exit</MenuItem>
                        </Menu>
                    </nav>
                </>
            )}

            {page === 'about' && (
                <>
                    <Heading level={2} variant="inverted">
                        About
                    </Heading>
                    <div className="columns">
                        <div>
                            <Text>
                                This playground exercises every component in
                                react-robco. Use the arrow keys or your mouse to
                                navigate, and Enter to select.
                            </Text>
                            <Text tone="dim">
                                All animations are skipped when your system
                                prefers reduced motion.
                            </Text>
                            <Notice variant="warning">
                                Unauthorised access is prohibited
                            </Notice>
                            <Notice variant="error">Access denied</Notice>
                        </div>
                        <Panel title="Diagnostics">
                            <div className="stack">
                                <PhosphorImage
                                    src={SAMPLE_IMAGE}
                                    alt="Sample tinted image"
                                    framed
                                />
                                <ProgressBar label="Memory check" value={64} />
                                <ProgressBar label="Contacting server" />
                            </div>
                        </Panel>
                    </div>
                    <Divider />
                    <Menu autoFocus>
                        <BackItem onSelect={home} />
                    </Menu>
                </>
            )}

            {page === 'console' && (
                <>
                    <Heading level={2} variant="underline">
                        Command line
                    </Heading>
                    <Console
                        autoFocus
                        welcome={
                            <Text tone="dim">
                                Type HELP for a list of commands, EXIT to
                                return.
                            </Text>
                        }
                        commands={{
                            whoami: {
                                description: 'Identify the current user',
                                run: () => 'OVERSEER',
                            },
                            echo: {
                                description: 'Print the given text',
                                run: (args) => args.join(' '),
                            },
                            date: {
                                description: 'Show the system date',
                                run: () =>
                                    new Date()
                                        .toDateString()
                                        .replace(/\d{4}$/, '2287'),
                            },
                            scan: {
                                description: 'Run a slow diagnostic',
                                run: () =>
                                    new Promise((resolve) => {
                                        setTimeout(() => {
                                            resolve('NO ANOMALIES DETECTED');
                                        }, 1500);
                                    }),
                            },
                            exit: {
                                description: 'Return to the main menu',
                                run: () => {
                                    home();
                                    return null;
                                },
                            },
                        }}
                    />
                </>
            )}

            {page === 'settings' && (
                <>
                    <Heading level={2} variant="inverted">
                        Display settings
                    </Heading>
                    <div className="columns">
                        <Panel title="Phosphor">
                            <Menu autoFocus>
                                {PHOSPHORS.map((phosphor) => (
                                    <MenuItem
                                        key={phosphor}
                                        aria-current={
                                            settings.phosphor === phosphor
                                                ? 'page'
                                                : undefined
                                        }
                                        onSelect={() => {
                                            onSettingsChange({
                                                ...settings,
                                                phosphor,
                                            });
                                        }}
                                    >
                                        {phosphor}
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Panel>
                        <Panel title="Effects">
                            <Menu>
                                {EFFECT_NAMES.map((name) => (
                                    <MenuItem
                                        key={name}
                                        onSelect={() => {
                                            onSettingsChange({
                                                ...settings,
                                                effects: {
                                                    ...settings.effects,
                                                    [name]: !settings.effects[
                                                        name
                                                    ],
                                                },
                                            });
                                        }}
                                    >
                                        {name}:{' '}
                                        {settings.effects[name] ? 'ON' : 'OFF'}
                                    </MenuItem>
                                ))}
                            </Menu>
                        </Panel>
                    </div>
                    <Menu>
                        <MenuItem
                            onSelect={() => {
                                onSettingsChange({
                                    ...settings,
                                    aspect:
                                        settings.aspect === 'wide'
                                            ? 'standard'
                                            : 'wide',
                                });
                            }}
                        >
                            Tube: {settings.aspect}
                        </MenuItem>
                        <BackItem onSelect={home} />
                    </Menu>
                </>
            )}
        </>
    );
};

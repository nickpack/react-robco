import React, { useState } from 'react';

import { BootSequence, Phosphor, Screen, ScreenEffects } from '../src';
import { PipBoyView } from './PipBoyView';
import { TerminalView } from './TerminalView';

export type Mode = 'boot' | 'terminal' | 'pipboy';

export interface DisplaySettings {
    phosphor: Phosphor;
    effects: Required<ScreenEffects>;
    aspect: 'standard' | 'wide';
}

export const App: React.FC = () => {
    const [mode, setMode] = useState<Mode>('boot');
    const [settings, setSettings] = useState<DisplaySettings>({
        phosphor: 'green',
        effects: {
            scanlines: true,
            flicker: true,
            glow: true,
            bloom: true,
            noise: true,
            curvature: true,
            scanband: true,
            jitter: true,
            glass: true,
        },
        aspect: 'standard',
    });

    if (mode === 'pipboy') {
        return <PipBoyView settings={settings} onModeChange={setMode} />;
    }

    return (
        <Screen
            fullscreen
            bezel
            aspect={settings.aspect}
            powerOn
            phosphor={settings.phosphor}
            effects={settings.effects}
        >
            <div className="page">
                {mode === 'boot' && (
                    <BootSequence
                        onComplete={() => {
                            setTimeout(() => {
                                setMode('terminal');
                            }, 600);
                        }}
                    />
                )}
                {mode === 'terminal' && (
                    <TerminalView
                        settings={settings}
                        onSettingsChange={setSettings}
                        onModeChange={setMode}
                    />
                )}
            </div>
        </Screen>
    );
};

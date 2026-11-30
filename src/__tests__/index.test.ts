import { describe, expect, it } from 'vitest';

import * as robco from '../index';

describe('index', () => {
    it('exposes the public API', () => {
        expect(Object.keys(robco).sort()).toEqual([
            'BootSequence',
            'Console',
            'Cursor',
            'DEFAULT_BOOT_LINES',
            'DIAGRAM_POSITIONS',
            'Divider',
            'Heading',
            'ItemDetail',
            'Menu',
            'MenuItem',
            'Meter',
            'NavTab',
            'NavTabs',
            'Notice',
            'ObjectiveList',
            'PHOSPHORS',
            'Panel',
            'PhosphorImage',
            'PipBoy',
            'ProgressBar',
            'Prompt',
            'Rank',
            'Screen',
            'ScreenLayout',
            'SelectList',
            'SplitView',
            'StatGrid',
            'StatTable',
            'StatusBar',
            'StatusBarItem',
            'StatusDiagram',
            'Tab',
            'TabList',
            'TabPanel',
            'Tabs',
            'TerminalHeader',
            'Text',
            'TypedLines',
            'TypedText',
            'VisuallyHidden',
            'Waveform',
            'usePrefersReducedMotion',
            'useTypewriter',
        ]);
    });

    it('lists the phosphor presets', () => {
        expect(robco.PHOSPHORS).toEqual(['green', 'amber', 'white', 'blue']);
    });
});

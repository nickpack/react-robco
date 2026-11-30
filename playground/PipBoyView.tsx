import React, { useState } from 'react';

import {
    ItemDetail,
    Meter,
    ObjectiveList,
    PhosphorImage,
    PipBoy,
    Rank,
    ScreenLayout,
    SelectList,
    SplitView,
    StatGrid,
    StatTable,
    StatusBar,
    StatusBarItem,
    StatusDiagram,
    Tab,
    TabList,
    TabPanel,
    Tabs,
    Text,
    Waveform,
} from '../src';
import type { DisplaySettings, Mode } from './App';
import { BULB, CASSETTE, GEAR, LAPTOP, MUG } from './artwork';
import avatar from './assets/pip-boy-avatar.webp';
import emblem from './assets/pip-boy-emblem.webp';

const ITEMS = [
    {
        value: 'laptop',
        label: 'Field laptop',
        marked: true,
        image: LAPTOP,
        stats: [
            { label: 'Weight', value: 4 },
            { label: 'Value', value: 120 },
            { label: 'Condition', value: 'Good' },
        ],
        summary: 'Pre-war hardware, still booting.',
    },
    {
        value: 'mug',
        label: 'Coffee mug',
        meta: '(2)',
        image: MUG,
        stats: [
            { label: 'Weight', value: 1 },
            { label: 'Value', value: 2 },
        ],
        summary: 'Chipped, but holds coffee.',
    },
    {
        value: 'locked',
        label: 'Classified',
        disabled: true,
        image: MUG,
        stats: [],
        summary: '',
    },
];

const SKILLS = [
    {
        value: 'science',
        label: 'Science',
        rank: 5,
        image: BULB,
        summary: 'Understanding of the pre-war world.',
    },
    {
        value: 'repair',
        label: 'Repair',
        rank: 4,
        image: GEAR,
        summary: 'Keeps the machines of the wasteland running.',
    },
    {
        value: 'hacking',
        label: 'Terminal hacking',
        rank: 3,
        image: GEAR,
        summary: 'Password guessing is mostly about likeness.',
    },
];

const QUESTS = [
    {
        value: 'power',
        label: 'Restore the power',
        objectives: [
            { label: 'Find a fusion core', done: true },
            { label: 'Repair the generator', done: true },
            { label: 'Reboot the mainframe' },
            { label: 'Light the beacon', optional: true },
        ],
    },
    {
        value: 'salvage',
        label: 'Sort the salvage',
        objectives: [{ label: 'Find space for it all' }],
    },
];

const STATIONS = [
    { value: 'settlement', label: 'Settlement Radio', marked: true },
    { value: 'classical', label: 'Classical Radio' },
    { value: 'silence', label: 'Static' },
];

const LIMB = (label: string, value: number) => (
    <Meter aria-label={label} value={value} />
);

const SECTIONS = [
    { value: 'stat', label: 'Stat' },
    { value: 'inv', label: 'Inv' },
    { value: 'data', label: 'Data' },
];

export const PipBoyView: React.FC<{
    settings: DisplaySettings;
    onModeChange: (mode: Mode) => void;
}> = ({ settings, onModeChange }) => {
    const [section, setSection] = useState('stat');
    const [item, setItem] = useState('laptop');
    const [skill, setSkill] = useState('typescript');
    const [quest, setQuest] = useState('power');
    const [station, setStation] = useState('settlement');
    const [playing, setPlaying] = useState('settlement');

    const selectedItem = ITEMS.find((entry) => entry.value === item);
    const selectedSkill = SKILLS.find((item) => item.value === skill);
    const selectedQuest = QUESTS.find((item) => item.value === quest);

    return (
        <PipBoy
            fullscreen
            powerOn
            phosphor={settings.phosphor}
            effects={settings.effects}
            buttons={SECTIONS}
            value={section}
            onValueChange={setSection}
            gauge={0.62}
            nameplate={<img src={emblem} alt="Pip Boy" />}
        >
            <Tabs
                value={section}
                className="pipboy"
                onValueChange={(value) => {
                    if (value === 'exit') {
                        onModeChange('terminal');
                    } else {
                        setSection(value);
                    }
                }}
            >
                <ScreenLayout
                    header={
                        <TabList aria-label="Pip-Boy sections">
                            <Tab value="stat">Stat</Tab>
                            <Tab value="inv">Inv</Tab>
                            <Tab value="data">Data</Tab>
                            <Tab value="radio">Radio</Tab>
                            <Tab value="exit">Exit</Tab>
                        </TabList>
                    }
                    footer={
                        <StatusBar>
                            <StatusBarItem>HP 215/260</StatusBarItem>
                            <StatusBarItem grow>
                                <Meter label="Level 42" value={64} />
                            </StatusBarItem>
                            <StatusBarItem align="end">AP 70/90</StatusBarItem>
                        </StatusBar>
                    }
                >
                    <TabPanel value="stat">
                        <Tabs defaultValue="status">
                            <TabList variant="secondary" aria-label="Stat">
                                <Tab value="status">Status</Tab>
                                <Tab value="skills">Skills</Tab>
                            </TabList>
                            <TabPanel value="status">
                                <StatusDiagram
                                    figure={
                                        <PhosphorImage
                                            mode="lineart"
                                            src={avatar}
                                            alt="Bearded portrait"
                                            width={180}
                                        />
                                    }
                                    slots={{
                                        top: LIMB('Head', 100),
                                        upperStart: LIMB('Left arm', 80),
                                        upperEnd: LIMB('Right arm', 90),
                                        lowerStart: LIMB('Left leg', 60),
                                        lowerEnd: LIMB('Right leg', 100),
                                    }}
                                />
                                <StatGrid
                                    items={[
                                        { label: 'Dmg', value: 18 },
                                        { label: 'DR', value: 25 },
                                        { label: 'ER', value: 10 },
                                        { label: 'Rad', value: 5 },
                                    ]}
                                />
                            </TabPanel>
                            <TabPanel value="skills">
                                <SplitView
                                    list={
                                        <SelectList
                                            label="Skills"
                                            items={SKILLS.map((item) => ({
                                                value: item.value,
                                                label: item.label,
                                                meta: (
                                                    <Rank
                                                        value={item.rank}
                                                        label={item.label}
                                                    />
                                                ),
                                            }))}
                                            value={skill}
                                            onValueChange={setSkill}
                                        />
                                    }
                                    detail={
                                        selectedSkill && (
                                            <ItemDetail
                                                image={
                                                    <PhosphorImage
                                                        mode="lineart"
                                                        src={
                                                            selectedSkill.image
                                                        }
                                                        alt=""
                                                        width={150}
                                                    />
                                                }
                                            >
                                                {selectedSkill.summary}
                                            </ItemDetail>
                                        )
                                    }
                                />
                            </TabPanel>
                        </Tabs>
                    </TabPanel>

                    <TabPanel value="inv">
                        <SplitView
                            list={
                                <SelectList
                                    label="Items"
                                    items={ITEMS}
                                    value={item}
                                    onValueChange={setItem}
                                />
                            }
                            detail={
                                selectedItem && (
                                    <ItemDetail
                                        image={
                                            <PhosphorImage
                                                mode="lineart"
                                                src={selectedItem.image}
                                                alt=""
                                                width={150}
                                            />
                                        }
                                        stats={selectedItem.stats}
                                    >
                                        {selectedItem.summary}
                                    </ItemDetail>
                                )
                            }
                        />
                    </TabPanel>

                    <TabPanel value="data">
                        <Tabs defaultValue="quests">
                            <TabList variant="secondary" aria-label="Data">
                                <Tab value="quests">Quests</Tab>
                                <Tab value="stats">Stats</Tab>
                            </TabList>
                            <TabPanel value="quests">
                                <SplitView
                                    list={
                                        <SelectList
                                            label="Quests"
                                            items={QUESTS}
                                            value={quest}
                                            onValueChange={setQuest}
                                        />
                                    }
                                    detail={
                                        selectedQuest && (
                                            <ObjectiveList
                                                aria-label="Objectives"
                                                items={selectedQuest.objectives}
                                            />
                                        )
                                    }
                                />
                            </TabPanel>
                            <TabPanel value="stats">
                                <SplitView
                                    list={
                                        <StatTable
                                            variant="plain"
                                            rows={[
                                                {
                                                    label: 'Locations found',
                                                    value: 47,
                                                },
                                                {
                                                    label: 'Terminals hacked',
                                                    value: 23,
                                                },
                                                {
                                                    label: 'Caps collected',
                                                    value: 1287,
                                                },
                                                {
                                                    label: 'Vaults visited',
                                                    value: 9,
                                                },
                                            ]}
                                        />
                                    }
                                    detail={
                                        <PhosphorImage
                                            mode="lineart"
                                            src={CASSETTE}
                                            alt=""
                                            width={150}
                                        />
                                    }
                                />
                            </TabPanel>
                        </Tabs>
                    </TabPanel>

                    <TabPanel value="radio">
                        <SplitView
                            list={
                                <SelectList
                                    label="Stations"
                                    items={STATIONS.map((item) => ({
                                        ...item,
                                        marked: item.value === playing,
                                    }))}
                                    value={station}
                                    onValueChange={setStation}
                                    onActivate={setPlaying}
                                />
                            }
                            detail={
                                <Waveform
                                    label={`Signal for ${playing}`}
                                    active={playing !== 'silence'}
                                />
                            }
                        />
                        <Text tone="dim">Select a station to tune in.</Text>
                    </TabPanel>

                    <TabPanel value="exit" />
                </ScreenLayout>
            </Tabs>
        </PipBoy>
    );
};

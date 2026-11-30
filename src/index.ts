import './styles/index.scss';

export { Cursor } from './components/display/crt/Cursor';
export type { CursorProps } from './components/display/crt/Cursor';
export { PhosphorImage } from './components/display/crt/PhosphorImage';
export type { PhosphorImageProps } from './components/display/crt/PhosphorImage';
export { Screen } from './components/display/crt/Screen';
export { PHOSPHORS } from './types/display/Screen';
export type { ScreenProps } from './components/display/crt/Screen';
export type { Phosphor, ScreenEffects } from './types/display/Screen';
export { VisuallyHidden } from './components/display/accessibility/VisuallyHidden';

export { ItemDetail } from './components/data/details/ItemDetail';
export type { ItemDetailProps } from './components/data/details/ItemDetail';
export { Meter } from './components/data/readouts/Meter';
export type { MeterProps } from './components/data/readouts/Meter';
export { ObjectiveList } from './components/data/lists/ObjectiveList';
export type { ObjectiveListProps } from './components/data/lists/ObjectiveList';
export type { Objective } from './types/data/Objective';
export { Rank } from './components/data/readouts/Rank';
export type { RankProps } from './components/data/readouts/Rank';
export { SelectList } from './components/data/lists/SelectList';
export type { SelectListProps } from './components/data/lists/SelectList';
export type { SelectListItem } from './types/data/SelectListItem';
export { StatGrid } from './components/data/stats/StatGrid';
export type { StatGridProps } from './components/data/stats/StatGrid';
export { StatTable } from './components/data/stats/StatTable';
export type { StatTableProps } from './components/data/stats/StatTable';
export type { StatRow } from './types/data/StatRow';
export { StatusDiagram } from './components/data/readouts/StatusDiagram';
export { DIAGRAM_POSITIONS } from './types/data/DiagramPosition';
export type { StatusDiagramProps } from './components/data/readouts/StatusDiagram';
export type { DiagramPosition } from './types/data/DiagramPosition';
export { Waveform } from './components/data/readouts/Waveform';
export type { WaveformProps } from './components/data/readouts/Waveform';

export { Notice } from './components/feedback/Notice';
export type { NoticeProps } from './components/feedback/Notice';
export { ProgressBar } from './components/feedback/ProgressBar';
export type { ProgressBarProps } from './components/feedback/ProgressBar';

export { Panel } from './components/layout/containers/Panel';
export type { PanelProps } from './components/layout/containers/Panel';
export { ScreenLayout } from './components/layout/containers/ScreenLayout';
export type { ScreenLayoutProps } from './components/layout/containers/ScreenLayout';
export { SplitView } from './components/layout/containers/SplitView';
export type { SplitViewProps } from './components/layout/containers/SplitView';
export { StatusBar, StatusBarItem } from './components/layout/status/StatusBar';
export type { StatusBarItemProps } from './components/layout/status/StatusBar';

export { NavTab, NavTabs } from './components/navigation/links/NavTabs';
export type {
    NavTabProps,
    NavTabsProps,
} from './components/navigation/links/NavTabs';
export {
    Tab,
    TabList,
    TabPanel,
    Tabs,
} from './components/navigation/tabs/Tabs';
export type {
    TabListProps,
    TabPanelProps,
    TabProps,
    TabsProps,
} from './components/navigation/tabs/Tabs';

export { PipBoy } from './components/pipboy/PipBoy';
export type { PipBoyProps } from './components/pipboy/PipBoy';
export type { PipBoyButton } from './types/pipboy/PipBoyButton';

export {
    BootSequence,
    DEFAULT_BOOT_LINES,
} from './components/terminal/chrome/BootSequence';
export type { BootSequenceProps } from './components/terminal/chrome/BootSequence';
export { Console } from './components/terminal/commands/Console';
export type { ConsoleProps } from './components/terminal/commands/Console';
export type {
    CommandHandler,
    ConsoleCommand,
    ConsoleContext,
} from './types/terminal/ConsoleCommand';
export { Menu, MenuItem } from './components/terminal/menu/Menu';
export type { MenuItemProps, MenuProps } from './components/terminal/menu/Menu';
export { Prompt } from './components/terminal/commands/Prompt';
export type { PromptProps } from './components/terminal/commands/Prompt';
export { TerminalHeader } from './components/terminal/chrome/TerminalHeader';
export type { TerminalHeaderProps } from './components/terminal/chrome/TerminalHeader';

export { Divider } from './components/typography/static/Divider';
export type { DividerProps } from './components/typography/static/Divider';
export { Heading } from './components/typography/static/Heading';
export type {
    HeadingLevel,
    HeadingProps,
} from './components/typography/static/Heading';
export { Text } from './components/typography/static/Text';
export type {
    TextElement,
    TextProps,
} from './components/typography/static/Text';
export { TypedLines } from './components/typography/animated/TypedLines';
export type { TypedLinesProps } from './components/typography/animated/TypedLines';
export { TypedText } from './components/typography/animated/TypedText';
export type {
    TypedTextElement,
    TypedTextProps,
} from './components/typography/animated/TypedText';

export { usePrefersReducedMotion } from './hooks/usePrefersReducedMotion';
export { useTypewriter } from './hooks/useTypewriter';
export type {
    TypewriterOptions,
    TypewriterState,
} from './types/typography/Typewriter';

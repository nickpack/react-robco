![RobCo](./.github/assets/robco-logo.webp)

# RobCo Industries React Components

As a bit of fun I am recreating a bunch of the user interface components from the [RobCo Industries](https://fallout.fandom.com/wiki/RobCo_Industries) [Unified Operating System](https://fallout.fandom.com/wiki/Unified_Operating_System) used on Pip-Boys and Terminals from Fallout 3 onwards as reusable react components - I am primarily doing this to suit my own needs when building my personal site so there is likely to be lots of room for improvement :)

[API reference](https://nickpack.github.io/react-robco/) · [Live playground](https://nickpack.github.io/react-robco/playground/)

## Installation

Use npm to install the library.

```bash
npm install @nickpack/react-robco
```

Requires React 19.

## Usage

I am going to assume that you are familiar with react.

Import the stylesheet once (in Next.js, in your root `layout.tsx`), then wrap
your UI in a `Screen`:

```tsx
import '@nickpack/react-robco/styles.css';

import { Menu, MenuItem, Screen, TerminalHeader } from '@nickpack/react-robco';

export const Home = () => (
    <Screen phosphor="green" fullscreen bezel powerOn>
        <TerminalHeader server="-Portfolio 1-" />
        <nav aria-label="Main">
            <Menu autoFocus>
                <MenuItem href="/about">About</MenuItem>
                <MenuItem href="/projects">Projects</MenuItem>
            </Menu>
        </nav>
    </Screen>
);
```

The stylesheet embeds the terminal font. Artwork for the terminal monitor and
the Pip-Boy ships as separate images in `dist/assets`, which bundlers such as
Next.js and Vite pick up from the stylesheet automatically; browsers only
fetch them for the hardware that is actually shown. If you serve
`styles.css` by hand, keep the `assets` folder alongside it.

To see every component in action, try the
[live playground](https://nickpack.github.io/react-robco/playground/) or run
it locally:

```bash
npm run dev
```

The full [API reference](https://nickpack.github.io/react-robco/) is
published from `main`; generate it locally with `npm run docs`.

### Use in Next.js

The bundle is marked `'use client'`, so the components can be rendered
directly from server components. To use framework links, pass them through
`asChild` rather than as a prop (component props can't cross the
server/client boundary):

```tsx
import Link from 'next/link';

<MenuItem asChild>
    <Link href="/projects">Projects</Link>
</MenuItem>

<NavTabs aria-label="Sections">
    <NavTab asChild active={pathname === '/stat'}>
        <Link href="/stat">Stat</Link>
    </NavTab>
</NavTabs>
```

### Components

| Group      | Components                                                                                                         |
| ---------- | ------------------------------------------------------------------------------------------------------------------ |
| Display    | `Screen`, `Cursor`, `PhosphorImage`, `VisuallyHidden`                                                              |
| Typography | `Heading`, `Text`, `Divider`, `TypedText`, `TypedLines`                                                            |
| Terminal   | `TerminalHeader`, `BootSequence`, `Menu`, `MenuItem`, `Prompt`, `Console`                                          |
| Navigation | `Tabs`, `TabList`, `Tab`, `TabPanel`, `NavTabs`, `NavTab`                                                          |
| Data       | `SelectList`, `ItemDetail`, `StatTable`, `StatGrid`, `StatusDiagram`, `Meter`, `Rank`, `ObjectiveList`, `Waveform` |
| Feedback   | `ProgressBar`, `Notice`                                                                                            |
| Layout     | `Panel`, `ScreenLayout`, `SplitView`, `StatusBar`, `StatusBarItem`                                                 |
| Pip-Boy    | `PipBoy`                                                                                                           |
| Hooks      | `useTypewriter`, `usePrefersReducedMotion`                                                                         |

### Pip-Boy screens

The navigation, data and layout components compose into the in-game Pip-Boy
screens, though none of them depend on the device and they work just as well
on a terminal or anywhere else. `ScreenLayout` pins
the tabs and status bar, and `SplitView` gives the list-and-detail
arrangement used by the inventory, perks, quests and radio:

```tsx
<ScreenLayout header={<TabList>…</TabList>} footer={<StatusBar>…</StatusBar>}>
    <SplitView
        list={<SelectList label="Items" items={items} value={id} onValueChange={setId} />}
        detail={
            <ItemDetail
                image={<PhosphorImage mode="lineart" src="/pistol.png" alt="" />}
                stats={[{ label: 'Damage', value: 18 }]}
            >
                A reliable sidearm.
            </ItemDetail>
        }
    />
</ScreenLayout>
```

`PhosphorImage` redraws any image in the phosphor colour: `photo` lets light
areas glow, `lineart` turns dark-on-light drawings into glowing lines, and
`silhouette` fills the shape of a transparent PNG or SVG.

### The Pip-Boy device

`PipBoy` wraps a `Screen` in a wrist-mounted Pip-Boy: a screen with lit
selector buttons beneath it, and a radiation gauge, a nameplate and a rotary
power knob beside it. Like the bezel, it keeps its proportions and scales to
fit its container. The selector buttons pair naturally with `Tabs`:

```tsx
const [section, setSection] = useState('stat');

<PipBoy
    fullscreen
    buttons={[
        { value: 'stat', label: 'Stat' },
        { value: 'inv', label: 'Inv' },
        { value: 'data', label: 'Data' },
    ]}
    value={section}
    onValueChange={setSection}
    gauge={0.4}
    nameplate="Model A1"
>
    <Tabs value={section} onValueChange={setSection}>
        …
    </Tabs>
</PipBoy>;
```

`gauge` runs from 0 to 1 across the dial's printed 0 to 10 scale. A text
`nameplate` is engraved on a metal plate; pass an element instead, such as
`<img src={emblem} alt="" />`, to show your own badge as it is.

### Theming

`Screen` takes a `phosphor` preset (`green`, `amber`, `white`, `blue`) or any
CSS colour. Every colour in the library is derived from that one value.

Any element with a `data-robco-phosphor` attribute becomes a themed root, so
you can also theme a whole site without `Screen`, e.g.
`<body data-robco-phosphor="amber">`.

These custom properties can be overridden on any themed root:

| Property              | Default                                     |
| --------------------- | ------------------------------------------- |
| `--robco-fg`          | from the phosphor                           |
| `--robco-bg`          | derived from `--robco-fg`                   |
| `--robco-text`        | the phosphor, slightly hotter               |
| `--robco-font-family` | `'Monofonto', 'Share Tech Mono', monospace` |
| `--robco-font-size`   | scales with the viewport, 18–28px           |
| `--robco-line-height` | `1.3`                                       |
| `--robco-line`        | `2px` (border thickness)                    |
| `--robco-glow`        | layered text-shadow                         |
| `--robco-glow-dim`    | tighter text-shadow for secondary text      |

Every element has a stable class name of the form `robco-<component>` or
`robco-<component>__<part>` (e.g. `robco-menu__action`) for targeted
overrides. All components also accept `className`.

### Fonts

The in-game terminals use Monofonto, which can't be redistributed. The
library instead bundles **Share Tech Mono** by Carrois Type Design (SIL Open
Font License, see `src/styles/fonts/`), the closest open match.

If you own Monofonto, load it with `@font-face` under the name `Monofonto` and
it will be used automatically.

### CRT effects

`Screen` layers several effects over the glass:

| Effect      | What it does                                                |
| ----------- | ----------------------------------------------------------- |
| `glow`      | Phosphor halo around text                                   |
| `bloom`     | Bright areas (e.g. highlighted options) spill light outward |
| `scanlines` | Fine horizontal raster lines                                |
| `noise`     | Animated analogue grain                                     |
| `curvature` | Darkened corners where the tube curves away                 |
| `scanband`  | A soft refresh band rolling down the screen                 |
| `flicker`   | Subtle constant brightness flicker                          |
| `jitter`    | An occasional one-pixel horizontal wobble                   |
| `glass`     | Glare and a rim highlight on the glass, even when off       |

All are on by default. Toggle them individually with
`effects={{ jitter: false }}` or turn them all off with `effects={false}`.

`bezel` sets the glass into a terminal monitor, with a control panel
beneath it carrying a working power button. The monitor scales to
fit its container, which needs a height (`fullscreen` provides one), and text
inside it scales with the monitor. Switching off
collapses the picture to a line and a dot; the content stays mounted but is
made inert. Power can be uncontrolled (`defaultPower`) or controlled
(`power` with `onPowerChange`). `powerOn` plays the CRT warm-up animation on
mount; it also plays whenever the screen is switched back on.

The tube is a true-to-form 4:3 by default; pass `aspect="wide"` for a 16:9
widescreen monitor.

### Accessibility

- Every animation is skipped when the user prefers reduced motion.
- Typed text is announced to screen readers in full instead of character by
  character.
- `Menu`, `Tabs` and `SelectList` support full keyboard navigation and use the
  matching ARIA patterns.

## Contributing

Pull requests are very welcome. For major changes, please open an issue first
to discuss what you would like to change.

Please make sure to update tests as appropriate. Every source file has its own
suite in a sibling `__tests__` directory (e.g. `Menu.tsx` is tested by
`__tests__/Menu.test.tsx`), and the coverage gate is set at 100%.

```bash
npm test           # vitest in watch mode
npm run coverage   # fails below 100% statements/branches/functions/lines
npm run lint
npm run build      # library to dist/
```

## License

[MIT](./LICENSE)

## Author

Nick Pack <https://github.com/nickpack>

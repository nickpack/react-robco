/** The built-in phosphor colour presets. */
export const PHOSPHORS = ['green', 'amber', 'white', 'blue'] as const;

export type Phosphor = (typeof PHOSPHORS)[number];

export interface ScreenEffects {
    /** Fine horizontal raster lines. */
    scanlines?: boolean;
    /** A subtle, constant brightness flicker. */
    flicker?: boolean;
    /** Phosphor glow around text. */
    glow?: boolean;
    /** Light bleeding from bright areas into their surroundings. */
    bloom?: boolean;
    /** Analogue signal grain. */
    noise?: boolean;
    /** Darkened corners where the tube curves away. */
    curvature?: boolean;
    /** A bright refresh band rolling slowly down the screen. */
    scanband?: boolean;
    /** An occasional, slight horizontal wobble of the picture. */
    jitter?: boolean;
    /** Glare and edge highlights on the glass itself, visible even when off. */
    glass?: boolean;
}

/** The positions around the figure where readouts can be placed. */
export const DIAGRAM_POSITIONS = [
    'top',
    'upperStart',
    'upperEnd',
    'lowerStart',
    'lowerEnd',
    'bottom',
] as const;

export type DiagramPosition = (typeof DIAGRAM_POSITIONS)[number];
